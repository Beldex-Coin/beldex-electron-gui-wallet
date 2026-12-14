import child_process from "child_process";
import axios from "axios";
import { app, BrowserWindow, Notification } from "electron";
const queue = require("promise-queue");
const http = require("http");
const os = require("os");
const fs = require("fs-extra");
const path = require("upath");
const crypto = require("crypto");
const portscanner = require("portscanner");
const { Swap } = require("./swap");
const { DaemonRelay } = require("./daemon-relay");
import {
  SHOULD_LOG_PROCESS_OUTPUT,
  START_POLL_INTERVAL_MS,
  appendProcessOutput,
  formatRPCError,
  getProcessFailureDetails,
  clearStartTimers,
  terminateProcess,
  localizedError,
  rpcErrorI18n
} from "./process-supervisor";
import { t } from "../i18n";

// Status-payload text fields for a failed wallet RPC call: the translation
// key when the error carries one (wallet-rpc unreachable), otherwise the
// RPC's own message with its first letter capitalised.
function rpcErrorFields(error) {
  if (error && error.i18n) {
    return { i18n: error.i18n };
  }
  const message = (error && error.message) || "";
  return { message: message.charAt(0).toUpperCase() + message.slice(1) };
}

const PASSWORD_HASH_PBKDF2_ITERATIONS = 600000;
const PASSWORD_HASH_KEY_LENGTH = 64;
const PASSWORD_HASH_DIGEST = "sha512";
const WALLET_RPC_START_TIMEOUT_MS =
  process.platform === "win32" ? 90000 : 45000;
const WALLET_RPC_CLOSE_TIMEOUT_MS =
  process.platform === "win32" ? 15000 : 10000;
const WALLET_RPC_FORCE_KILL_TIMEOUT_MS = 20000;
const HEARTBEAT_EXTENDED_MAX_RETRIES = 3;
const HEARTBEAT_EXTENDED_RETRY_DELAY_MS = 1000;

export class WalletRPC {
  constructor(backend) {
    this.backend = backend;
    this.swap = null;
    this.data_dir = null;
    this.wallet_dir = null;
    this.auth = [];
    this.id = 0;
    this.net_type = "mainnet";
    this.heartbeat = null;
    this.lnsHeartbeat = null;
    this.heartbeatRetryTimeout = null;
    this.wallet_state = {
      open: false,
      name: "",
      password_hash: null,
      balance: null,
      unlocked_balance: null,
      bnsRecords: [],
      view_only: false
    };
    this.isRPCSyncing = false;
    this.daemonRelay = null;
    // Set by finalizeNewWallet; cleared when the created page is left, so a
    // post-scan update can't put the new wallet's secrets back in the store.
    this.newWalletSecretsToken = null;
    this.dirs = null;
    // Incoming-payment desktop notifications: txids we've already seen/
    // notified for, and whether the set has been seeded yet for the
    // currently open wallet (avoids notifying for the wallet's entire
    // existing history the moment it's opened).
    this.seenIncomingTxids = new Set();
    this.seenIncomingTxidsInitialized = false;
    // Dock/taskbar badge count of payment notifications the user hasn't
    // seen yet (cleared when the wallet window regains focus).
    this.unreadPaymentNotificationCount = 0;
    this.last_height_send_time = Date.now();
    this.heightEpoch = 0;

    // save a pending tx here, so we don't have to send the
    // whole thing to the renderer
    this.pending_tx = null;

    // A mapping of name => type
    this.purchasedNames = {};

    this.height_regexes = [
      {
        string: /Processed block: <([a-f0-9]+)>, height (\d+)/,
        height: match => match[2]
      },
      {
        string: /Skipped block by height: (\d+)/,
        height: match => match[1]
      },
      {
        string: /Skipped block by timestamp, height: (\d+)/,
        height: match => match[1]
      },
      {
        string: /Blockchain sync progress: <([a-f0-9]+)>, height (\d+)/,
        height: match => match[2]
      }
    ];

    this.agent = new http.Agent({ keepAlive: true, maxSockets: 10 });
    this.queue = new queue(1, Infinity);
    this.swap = new Swap(this);
    this.stdoutTail = [];
    this.stderrTail = [];
    this.startupPoll = null;
    this.startupTimeout = null;
  }

  // this function will take an options object for testnet, data-dir, etc
  start(options) {
    const daemon = options.daemons[options.app.net_type];
    this.closeDaemonRelay();
    if (daemon.type != "remote") {
      return this.spawnWalletRPC(
        options,
        `${daemon.rpc_bind_ip}:${daemon.rpc_bind_port}`
      );
    }
    // See daemon-relay.js: lets quit() stop a scan so the wallet can be saved.
    this.daemonRelay = new DaemonRelay(daemon.remote_host, daemon.remote_port);
    return this.daemonRelay
      .listen()
      .then(port => this.spawnWalletRPC(options, `127.0.0.1:${port}`));
  }

  closeDaemonRelay() {
    if (this.daemonRelay) {
      this.daemonRelay.close();
      this.daemonRelay = null;
    }
  }

  spawnWalletRPC(options, daemon_address) {
    return new Promise((resolve, reject) => {
      this.stdoutTail = [];
      this.stderrTail = [];

      crypto.randomBytes(64 + 64 + 32, (err, buffer) => {
        if (err) throw err;

        let auth = buffer.toString("hex");

        this.auth = [
          auth.substr(0, 64), // rpc username
          auth.substr(64, 64), // rpc password
          auth.substr(128, 32) // password salt
        ];

        const args = [
          "--rpc-login",
          this.auth[0] + ":" + this.auth[1],
          "--rpc-bind-port",
          options.wallet.rpc_bind_port,
          "--daemon-address",
          daemon_address,
          "--rpc-bind-ip",
          "127.0.0.1",
          "--log-level",
          options.wallet.log_level,
          "--trusted-daemon"
        ];

        const { net_type, wallet_data_dir, data_dir } = options.app;
        this.net_type = net_type;
        this.data_dir = data_dir;
        this.wallet_data_dir = wallet_data_dir;

        this.dirs = {
          mainnet: this.wallet_data_dir,
          stagenet: path.join(this.wallet_data_dir, "stagenet"),
          testnet: path.join(this.wallet_data_dir, "testnet")
        };

        this.wallet_dir = path.join(this.dirs[net_type], "wallets");
        args.push("--wallet-dir", this.wallet_dir);

        const log_file = path.join(
          this.dirs[net_type],
          "logs",
          "wallet-rpc.log"
        );
        args.push("--log-file", log_file);

        if (net_type === "testnet") {
          args.push("--testnet");
        } else if (net_type === "stagenet") {
          args.push("--stagenet");
        }

        if (fs.existsSync(log_file)) {
          fs.truncateSync(log_file, 0);
        }

        if (!fs.existsSync(this.wallet_dir)) {
          fs.mkdirpSync(this.wallet_dir);
        }

        // save this info for later RPC calls
        this.protocol = "http://";
        this.hostname = "127.0.0.1";
        this.port = options.wallet.rpc_bind_port;

        const rpcExecutable =
          process.platform === "win32"
            ? "beldex-wallet-rpc.exe"
            : "beldex-wallet-rpc";
        // eslint-disable-next-line no-undef
        const rpcPath = path.join(__ryo_bin, rpcExecutable);

        // Check if the rpc exists
        if (!fs.existsSync(rpcPath)) {
          reject(
            localizedError(
              "Failed to find Beldex Wallet RPC. Please make sure your anti-virus has not removed it.",
              "notification.errors.walletRpcNotFound"
            )
          );
          return;
        }

        portscanner
          .checkPortStatus(this.port, this.hostname)
          .catch(() => "closed")
          .then(status => {
            if (status === "closed") {
              let didSettle = false;
              const finishStart = error => {
                if (didSettle) {
                  return;
                }

                didSettle = true;
                clearStartTimers(this);

                if (error) {
                  reject(error);
                  return;
                }

                resolve();
              };
              const options =
                process.platform === "win32" ? {} : { detached: true };
              this.walletRPCProcess = child_process.spawn(
                rpcPath,
                args,
                options
              );

              this.walletRPCProcess.stdout.on("data", data => {
                appendProcessOutput(this.stdoutTail, data);
                if (SHOULD_LOG_PROCESS_OUTPUT) {
                  process.stdout.write(`Wallet: ${data}`);
                }

                let lines = data.toString().split("\n");
                let match,
                  height = null;
                let isRPCSyncing = false;
                for (const line of lines) {
                  for (const regex of this.height_regexes) {
                    match = line.match(regex.string);
                    if (match) {
                      height = regex.height(match);
                      isRPCSyncing = true;
                      break;
                    }
                  }
                }

                // Keep track on wether a wallet is syncing or not
                if (this.isRPCSyncing !== isRPCSyncing) {
                  this.sendGateway("set_wallet_data", {
                    isRPCSyncing
                  });
                  this.isRPCSyncing = isRPCSyncing;
                }
                if (height && Date.now() - this.last_height_send_time > 1000) {
                  this.last_height_send_time = Date.now();
                  // The log gives the index of the block just added; getheight
                  // returns the block count
                  this.sendWalletHeight(Number(height) + 1);
                }
              });
              this.walletRPCProcess.stderr.on("data", data => {
                appendProcessOutput(this.stderrTail, data);
                if (SHOULD_LOG_PROCESS_OUTPUT) {
                  process.stderr.write(`Wallet: ${data}`);
                }
              });
              this.walletRPCProcess.on("error", err => {
                appendProcessOutput(
                  this.stderrTail,
                  Buffer.from(String(err && err.message ? err.message : err))
                );
                if (SHOULD_LOG_PROCESS_OUTPUT) {
                  process.stderr.write(`Wallet: ${err}`);
                }
                finishStart(
                  localizedError(
                    getProcessFailureDetails(
                      "Failed to start wallet RPC",
                      this.stderrTail,
                      this.stdoutTail
                    ),
                    "notification.errors.walletRpcStartFailed"
                  )
                );
              });
              this.walletRPCProcess.on("close", code => {
                if (SHOULD_LOG_PROCESS_OUTPUT) {
                  process.stderr.write(`Wallet: exited with code ${code} \n`);
                }
                this.walletRPCProcess = null;
                this.agent.destroy();
                if (!didSettle) {
                  finishStart(
                    localizedError(
                      getProcessFailureDetails(
                        `Wallet RPC exited with code ${code}`,
                        this.stderrTail,
                        this.stdoutTail
                      ),
                      ["notification.errors.walletRpcExited", { code }]
                    )
                  );
                }
              });

              // To let caller know when the wallet is ready

              this.startupTimeout = setTimeout(() => {
                if (this.walletRPCProcess) {
                  this.walletRPCProcess.kill();
                }
                this.walletRPCProcess = null;
                finishStart(
                  localizedError(
                    getProcessFailureDetails(
                      "Timed out while starting wallet RPC",
                      this.stderrTail,
                      this.stdoutTail
                    ),
                    "notification.errors.walletRpcStartTimeout"
                  )
                );
              }, WALLET_RPC_START_TIMEOUT_MS);
              this.startupPoll = setInterval(() => {
                this.sendRPC("get_languages", {}, 5000).then(data => {
                  if (!data.hasOwnProperty("error")) {
                    finishStart();
                  } else {
                    if (
                      this.walletRPCProcess &&
                      data.error.cause &&
                      data.error.cause.code === "ECONNREFUSED"
                    ) {
                      // Ignore
                    } else {
                      clearInterval(this.startupPoll);
                      if (this.walletRPCProcess) this.walletRPCProcess.kill();
                      this.walletRPCProcess = null;
                      finishStart(
                        localizedError(
                          getProcessFailureDetails(
                            formatRPCError(
                              data.error,
                              "Could not connect to wallet RPC"
                            ),
                            this.stderrTail,
                            this.stdoutTail
                          ),
                          rpcErrorI18n(
                            data.error,
                            "notification.errors.walletRpcConnectFailed"
                          )
                        )
                      );
                    }
                  }
                });
              }, START_POLL_INTERVAL_MS);
            } else {
              reject(
                localizedError(`Wallet RPC port ${this.port} is in use`, [
                  "notification.errors.walletRpcPortInUse",
                  { port: this.port }
                ])
              );
            }
          });
      });
    });
  }

  async handle(data) {
    let params = data.data;
    switch (data.method) {
      case "has_password":
        this.hasPassword();
        break;

      case "verify_password":
        this.verifyPassword(params.password, params.request_id);
        break;

      case "validate_address":
        this.validateAddress(params.address);
        break;

      case "decrypt_record": {
        const record = await this.decryptBNSRecord(params.type, params.name);
        this.startBnsHeartBeat();
        this.sendGateway("set_decrypt_record_result", {
          record,
          decrypted: !!record
        });
        break;
      }

      case "copy_old_gui_wallets":
        this.copyOldGuiWallets(params.wallets || []);
        break;

      case "list_wallets":
        this.listWallets();
        break;

      case "create_wallet":
        this.createWallet(params.name, params.password, params.language);
        break;

      case "restore_wallet":
        this.restoreWallet(
          params.name,
          params.password,
          params.seed,
          params.refresh_type,
          params.refresh_type == "date"
            ? params.refresh_start_date
            : params.refresh_start_height
        );
        break;

      case "restore_view_wallet":
        // TODO: Decide if we want this for Beldex
        this.restoreViewWallet(
          params.name,
          params.password,
          params.address,
          params.viewkey,
          params.refresh_type,
          params.refresh_type == "date"
            ? params.refresh_start_date
            : params.refresh_start_height
        );
        break;

      case "restore_wallet_with_keys":
        // TODO: Decide if we want this for Beldex
        this.restoreWalletWithKeys(
          params.name,
          params.password,
          params.address,
          params.viewkey,
          params.spendkey,
          params.refresh_type,
          params.refresh_type == "date"
            ? params.refresh_start_date
            : params.refresh_start_height
        );
        break;

      case "import_wallet":
        this.importWallet(params.name, params.password, params.path);
        break;

      case "open_wallet":
        this.openWallet(params.name, params.password);
        break;

      case "close_wallet":
        this.closeWallet();
        break;

      case "forget_new_wallet_secrets":
        this.newWalletSecretsToken = null;
        break;

      case "stake":
        this.stake(
          params.password,
          params.amount,
          params.key,
          params.destination
        );
        break;

      case "register_master_node":
        this.registerMnode(params.password, params.string);
        break;

      case "update_master_node_list":
        this.updateMasterNodeList();
        break;

      case "unlock_stake":
        this.unlockStake(
          params.password,
          params.master_node_key,
          params.confirmed || false
        );
        break;

      case "transfer":
        this.transfer(
          params.password,
          params.amount,
          params.address,
          params.priority,
          !!params.isSweepAll
        );
        break;
      case "relay_tx":
        this.relayTransaction(
          params.isflash,
          params.addressSave,
          params.note,
          !!params.isSweepAll
        );
        break;
      case "purchase_bns":
        this.purchaseBNS(
          params.years,
          params.password,
          params.name,
          params.value,
          params.owner || "",
          params.backup_owner || "",
          params.value_bchat || "",
          params.value_belnet || "",
          params.value_wallet || "",
          params.value_eth_addr || ""
        );
        break;
      case "bns_renew_mapping":
        this.bnsRenewMapping(params.password, params.years, params.name);
        break;
      case "update_bns_mapping":
        this.updateBNSMapping(
          params.password,
          // // params.type,
          params.name,
          params.owner || "",
          params.backup_owner || "",
          params.value_bchat || "",
          params.value_belnet || "",
          params.value_wallet || "",
          params.value_eth_addr || "",
          params.backup_owner || ""
        );
        break;

      case "prove_transaction":
        this.proveTransaction(params.txid, params.address, params.message);
        break;

      case "check_transaction":
        this.checkTransactionProof(
          params.signature,
          params.txid,
          params.address,
          params.message
        );
        break;

      case "sign":
        this.sign(params.data);
        break;

      case "verify":
        this.verify(params.data, params.address, params.signature);
        break;

      case "add_address_book":
        this.addAddressBook(
          params.address,
          params.description,
          params.name,
          params.starred,
          params.hasOwnProperty("index") ? params.index : false
        );
        break;

      case "delete_address_book":
        this.deleteAddressBook(
          params.hasOwnProperty("index") ? params.index : false
        );
        break;

      case "save_tx_notes":
        this.saveTxNotes(params.txid, params.note);
        break;

      case "rescan_blockchain":
        this.rescanBlockchain();
        break;
      case "rescan_spent":
        this.rescanSpent();
        break;
      case "get_private_keys":
        this.getPrivateKeys(params.password);
        break;
      case "export_key_images":
        this.exportKeyImages(params.password, params.path);
        break;
      case "import_key_images":
        this.importKeyImages(params.password, params.path);
        break;

      case "change_wallet_password":
        this.changeWalletPassword(params.old_password, params.new_password);
        break;

      case "delete_wallet":
        this.deleteWallet(params.password);
        break;

      case "get_balance":
        this.getBalance("getbalance");
        break;

      case "set_router_path_rightpane":
        this.set_rightPane_value(params.data);
        break;

      case "set_sender_address":
        this.set_sender_address(params.data);
        break;

      case "deregister_images":
        this.deregisterImages(params.password);
        break;
      case "create_subaddress":
        this.createSubaddress();
        break;
      case "set_stepperPosition":
        this.set_stepperPosition(params.data);
        break;

      default:
    }
  }

  async createSubaddress() {
    const response = await this.sendRPC("create_address", {
      account_index: 0
    });
    if (response.error || !response.result) {
      this.sendGateway("show_notification", {
        type: "negative",
        i18n: "notification.errors.subaddressCreateFailed",
        timeout: 2000
      });
      return;
    }
    const wallet = await this.getAddressList();
    if (wallet.address_list) {
      this.sendGateway("set_wallet_data", wallet);
    }
    this.sendGateway("show_notification", {
      type: "positive",
      i18n: "notification.positive.subaddressCreated",
      timeout: 1500
    });
  }

  async getBalance(method) {
    this.getTransactions().then(wallet => {
      this.sendGateway("set_wallet_data", wallet);
    });
    const response = await this.sendRPC(method);
    if (response.error || method !== "getbalance") {
      return response;
    }

    let walletData = {
      info: {
        address: response.result.per_subaddress[0].address,
        balance: response.result.balance,
        unlocked_balance: response.result.unlocked_balance,
        view_only: this.wallet_state.view_only,
        load_balance: false
      }
    };
    this.sendGateway("set_wallet_data", walletData);
    return response;
  }

  derivePasswordHash(password, callback) {
    crypto.pbkdf2(
      password,
      this.auth[2],
      PASSWORD_HASH_PBKDF2_ITERATIONS,
      PASSWORD_HASH_KEY_LENGTH,
      PASSWORD_HASH_DIGEST,
      callback
    );
  }

  derivePasswordHashSync(password) {
    return crypto.pbkdf2Sync(
      password,
      this.auth[2],
      PASSWORD_HASH_PBKDF2_ITERATIONS,
      PASSWORD_HASH_KEY_LENGTH,
      PASSWORD_HASH_DIGEST
    );
  }

  isValidPasswordHash(password_hash) {
    if (this.wallet_state.password_hash === null) return true;
    const hash =
      typeof password_hash === "string"
        ? password_hash
        : password_hash.toString("hex");
    return this.wallet_state.password_hash === hash;
  }

  hasPassword() {
    if (this.wallet_state.password_hash === null) {
      this.sendGateway("set_has_password", false);
      return;
    }

    // We need to check if the hash generated with an empty string is the same as the password_hash we are storing
    this.derivePasswordHash("", (err, password_hash) => {
      if (err) {
        this.sendGateway("set_has_password", false);
        return;
      }

      // If the pass hash doesn't match empty string then we don't have a password
      this.sendGateway(
        "set_has_password",
        this.wallet_state.password_hash !== password_hash.toString("hex")
      );
    });
  }

  validateAddress(address) {
    this.sendRPC("validate_address", {
      address
    }).then(data => {
      if (data.hasOwnProperty("error")) {
        this.sendGateway("set_valid_address", {
          address,
          valid: false
        });
        return;
      }

      const { valid, nettype } = data.result;

      const netMatches = this.net_type === nettype;
      const isValid = valid && netMatches;

      this.sendGateway("set_valid_address", {
        address,
        valid: isValid,
        nettype
      });
    });
  }

  // Returns true (and notifies the UI) if a wallet with this name already exists
  walletNameTaken(filename) {
    if (!this.wallet_dir || !filename) return false;
    const destination = path.join(this.wallet_dir, String(filename));
    if (fs.existsSync(destination) || fs.existsSync(destination + ".keys")) {
      this.sendGateway("set_wallet_error", {
        status: {
          code: -1,
          i18n: "notification.errors.walletAlreadyExists"
        }
      });
      return true;
    }
    return false;
  }

  createWallet(filename, password, language) {
    // Reset the status error
    this.sendGateway("reset_wallet_error");
    if (this.walletNameTaken(filename)) return;
    this.sendRPC("create_wallet", {
      filename,
      password,
      language
    }).then(data => {
      if (data.hasOwnProperty("error")) {
        this.sendGateway("set_wallet_error", {
          status: {
            code: -1,
            i18n: "notification.errors.failedWalletCreation"
          }
        });
        return;
      }

      // store hash of the password so we can check against it later when requesting private keys, or for sending txs
      this.wallet_state.password_hash = this.derivePasswordHashSync(
        password
      ).toString("hex");
      this.wallet_state.name = filename;
      this.wallet_state.open = true;

      this.finalizeNewWallet(filename);
    });
  }

  // the date should be in ms from epoch (Jan 1 1970)
  restoreWallet(
    filename,
    password,
    seed,
    refresh_type,
    refresh_start_timestamp_or_height
  ) {
    if (refresh_type == "date") {
      // Convert timestamp to 00:00 and move back a day
      // Core code also moved back some amount of blocks
      let timestamp = refresh_start_timestamp_or_height;
      timestamp = timestamp - (timestamp % 86400000) - 86400000;

      this.sendGateway("reset_wallet_error");
      this.backend.daemon.timestampToHeight(timestamp).then(height => {
        if (height === false) {
          this.sendGateway("set_wallet_error", {
            status: {
              code: -1,
              i18n: "notification.errors.invalidRestoreDate"
            }
          });
        } else {
          this.restoreWallet(filename, password, seed, "height", height);
        }
      });
      return;
    }
    this.sendGateway("reset_wallet_error");
    if (this.walletNameTaken(filename)) return;
    let restore_height = Number.parseInt(refresh_start_timestamp_or_height);

    // if the height can't be parsed just start from block 0
    if (!restore_height) {
      restore_height = 0;
    }
    seed = seed.trim().replace(/\s{2,}/g, " ");

    this.sendGateway("reset_wallet_error");
    this.sendRPC("restore_deterministic_wallet", {
      filename,
      password,
      seed,
      restore_height
    }).then(data => {
      if (data.hasOwnProperty("error")) {
        this.sendGateway("set_wallet_error", {
          status: {
            code: -1,
            i18n: "notification.errors.failedWalletRestore"
          }
        });
        return;
      }

      // store hash of the password so we can check against it later when requesting private keys, or for sending txs
      this.wallet_state.password_hash = this.derivePasswordHashSync(
        password
      ).toString("hex");
      this.wallet_state.name = filename;
      this.wallet_state.open = true;

      this.finalizeNewWallet(filename, {
        address: data.result.address,
        mnemonic: data.result.seed || seed
      });
    });
  }

  restoreViewWallet(
    filename,
    password,
    address,
    viewkey,
    refresh_type,
    refresh_start_timestamp_or_height
  ) {
    if (refresh_type == "date") {
      // Convert timestamp to 00:00 and move back a day
      // Core code also moved back some amount of blocks
      let timestamp = refresh_start_timestamp_or_height;
      timestamp = timestamp - (timestamp % 86400000) - 86400000;

      this.backend.daemon.timestampToHeight(timestamp).then(height => {
        if (height === false) {
          this.sendGateway("set_wallet_error", {
            status: {
              code: -1,
              i18n: "notification.errors.invalidRestoreDate"
            }
          });
        } else {
          this.restoreViewWallet(
            filename,
            password,
            address,
            viewkey,
            "height",
            height
          );
        }
      });
      return;
    }

    if (this.walletNameTaken(filename)) return;
    let refresh_start_height = Number.parseInt(
      refresh_start_timestamp_or_height
    );

    // if the height can't be parsed just start from block 0
    if (!refresh_start_height) {
      refresh_start_height = 0;
    }

    this.sendRPC("restore_view_wallet", {
      filename,
      password,
      address,
      viewkey,
      refresh_start_height
    }).then(data => {
      if (data.hasOwnProperty("error")) {
        this.sendGateway("set_wallet_error", {
          status: {
            code: -1,
            i18n: "notification.errors.failedWalletRestore"
          }
        });
        return;
      }

      // store hash of the password so we can check against it later when requesting private keys, or for sending txs
      this.wallet_state.password_hash = this.derivePasswordHashSync(
        password
      ).toString("hex");
      this.wallet_state.name = filename;
      this.wallet_state.open = true;

      this.finalizeNewWallet(filename, {
        address: (data.result && data.result.address) || address,
        view_key: viewkey,
        view_only: true
      });
    });
  }

  restoreWalletWithKeys(
    filename,
    password,
    address,
    viewkey,
    spendkey,
    refresh_type,
    refresh_start_timestamp_or_height
  ) {
    if (refresh_type == "date") {
      // Convert timestamp to 00:00 and move back a day
      // Core code also moved back some amount of blocks
      let timestamp = refresh_start_timestamp_or_height;
      timestamp = timestamp - (timestamp % 86400000) - 86400000;

      this.backend.daemon.timestampToHeight(timestamp).then(height => {
        if (height === false) {
          this.sendGateway("set_wallet_error", {
            status: {
              code: -1,
              i18n: "notification.errors.invalidRestoreDate"
            }
          });
        } else {
          this.restoreWalletWithKeys(
            filename,
            password,
            address,
            viewkey,
            spendkey,
            "height",
            height
          );
        }
      });
      return;
    }

    if (this.walletNameTaken(filename)) return;
    let restore_height = Number.parseInt(refresh_start_timestamp_or_height);

    // if the height can't be parsed just start from block 0
    if (!restore_height) {
      restore_height = 0;
    }
    this.sendRPC("generate_from_keys", {
      filename,
      password,
      address,
      viewkey,
      spendkey,
      restore_height
    }).then(data => {
      if (data.hasOwnProperty("error")) {
        this.sendGateway("set_wallet_error", {
          status: {
            code: -1,
            i18n: "notification.errors.failedWalletRestore"
          }
        });
        return;
      }

      // store hash of the password so we can check against it later when requesting private keys, or for sending txs
      this.wallet_state.password_hash = this.derivePasswordHashSync(
        password
      ).toString("hex");
      this.wallet_state.name = filename;
      this.wallet_state.open = true;

      this.finalizeNewWallet(filename, {
        address: (data.result && data.result.address) || address,
        view_key: viewkey,
        spend_key: spendkey,
        view_only: !spendkey
      });
    });
  }

  importWallet(wallet_name, password, import_path) {
    // Reset the status error
    this.sendGateway("reset_wallet_error");

    // trim off suffix if exists
    if (import_path.endsWith(".keys")) {
      import_path = import_path.substring(
        0,
        import_path.length - ".keys".length
      );
    } else if (import_path.endsWith(".address.txt")) {
      import_path = import_path.substring(
        0,
        import_path.length - ".address.txt".length
      );
    }

    // A wallet can be imported from just its .keys file; wallet-rpc
    // rebuilds the cache on open.
    const has_cache = fs.existsSync(import_path);
    if (!has_cache && !fs.existsSync(import_path + ".keys")) {
      this.sendGateway("set_wallet_error", {
        status: {
          code: -1,
          i18n: "notification.errors.invalidWalletPath"
        }
      });
      return;
    } else {
      let destination = path.join(this.wallet_dir, wallet_name);
      if (fs.existsSync(destination) || fs.existsSync(destination + ".keys")) {
        this.sendGateway("set_wallet_error", {
          status: {
            code: -1,
            i18n: "notification.errors.walletAlreadyExists"
          }
        });
        return;
      }

      try {
        if (has_cache) {
          fs.copySync(import_path, destination, { errorOnExist: true });
        }
        if (fs.existsSync(import_path + ".keys")) {
          fs.copySync(import_path + ".keys", destination + ".keys", {
            errorOnExist: true
          });
        }
      } catch (e) {
        this.sendGateway("set_wallet_error", {
          status: {
            code: -1,
            i18n: "notification.errors.copyWalletFail"
          }
        });
        return;
      }
      this.sendRPC("open_wallet", {
        filename: wallet_name,
        password
      })
        .then(async data => {
          if (data.hasOwnProperty("error")) {
            if (fs.existsSync(destination)) fs.unlinkSync(destination);
            if (fs.existsSync(destination + ".keys"))
              fs.unlinkSync(destination + ".keys");
            this.sendGateway("set_wallet_error", {
              status: {
                code: -1,
                i18n: "notification.errors.failedWalletImport"
              }
            });
            return;
          }
          // An imported wallet is usually behind the chain, and wallet-rpc's
          // background refresh can start its catch-up scan within a few
          // hundred ms of open_wallet, after which it answers nothing until
          // the scan is done. Ask for the address and seed first, before the
          // blocking password hash below, so the wallet can be shown right
          // away; on timeout finalizeNewWallet fetches them after the scan.
          const [address, mnemonic] = await Promise.all([
            this.sendRPC("get_address", { account_index: 0 }, 3000),
            this.sendRPC("query_key", { key_type: "mnemonic" }, 3000)
          ]);
          const known = {
            address: address.result ? address.result.address : "",
            mnemonic: mnemonic.result ? mnemonic.result.key : "",
            // wallet-rpc refuses the seed of a watch-only wallet with -29
            view_only: mnemonic.error?.code == -29
          };
          // store hash of the password so we can check against it later when requesting private keys, or for sending txs
          this.wallet_state.password_hash = this.derivePasswordHashSync(
            password
          ).toString("hex");
          this.wallet_state.name = wallet_name;
          this.wallet_state.open = true;
          this.finalizeNewWallet(wallet_name, known.address ? known : null);
        })
        .catch(() => {
          this.sendGateway("set_wallet_error", {
            status: {
              code: -1,
              i18n: "notification.errors.unknownError"
            }
          });
        });
    }
  }

  finalizeNewWallet(filename, known = null) {
    const heightEpoch = this.heightEpoch;
    const secretsToken = {};
    this.newWalletSecretsToken = secretsToken;
    const address_txt_path = path.join(
      this.wallet_dir,
      filename + ".address.txt"
    );
    // Right after a restore, beldex-wallet-rpc scans from the restore height
    // on its single RPC thread (auto_refresh can't prevent it) and answers
    // nothing until that finishes, which can take hours for an old restore
    // height. When the restore response already gave us the address, show
    // the wallet now; the RPCs below still fill in the remaining keys and
    // the balance once the scan is done, and isReady keeps sending disabled
    // until then.
    if (known && known.address) {
      if (!fs.existsSync(address_txt_path)) {
        fs.writeFile(address_txt_path, known.address, "utf8", () => {
          this.listWallets();
        });
      }
      this.sendGateway("set_wallet_data", {
        status: {
          code: 0,
          message: "OK"
        },
        info: {
          name: filename,
          address: known.address,
          view_only: !!known.view_only
        },
        secret: {
          mnemonic: known.mnemonic || "",
          spend_key: known.spend_key || "",
          view_key: known.view_key || ""
        }
      });
    }
    Promise.all([
      this.sendRPC("get_address"),
      this.sendHeightWhenReceived(this.sendRPC("getheight"), heightEpoch),
      this.sendRPC("getbalance", { account_index: 0 }),
      this.sendRPC("query_key", { key_type: "mnemonic" }),
      this.sendRPC("query_key", { key_type: "spend_key" }),
      this.sendRPC("query_key", { key_type: "view_key" })
    ]).then(data => {
      let wallet = {
        status: {
          code: 0,
          message: "OK"
        },
        info: {
          name: filename,
          address: "",
          balance: 0,
          unlocked_balance: 0,
          view_only: false,
          load_balance: false
        },
        secret: {
          mnemonic: "",
          spend_key: "",
          view_key: ""
        }
      };
      for (let n of data) {
        if (n.hasOwnProperty("error") || !n.hasOwnProperty("result")) {
          if (n.params.key_type == "spend_key") {
            if (n.error?.code == -29) {
              wallet.info.view_only = true;
              this.wallet_state.view_only = true;
            }
          }
          continue;
        }
        if (n.method == "get_address") {
          wallet.info.address = n.result.address;
        } else if (n.method == "getbalance") {
          wallet.info.balance = n.result.balance;
          wallet.info.unlocked_balance = n.result.unlocked_balance;
        } else if (n.method == "query_key") {
          wallet.secret[n.params.key_type] = n.result.key;
          if (n.params.key_type == "spend_key") {
            if (/^0*$/.test(n.result.key)) {
              wallet.info.view_only = true;
              this.wallet_state.view_only = true;
            }
          }
        }
      }

      // Don't let a failed RPC blank out what was already shown above.
      if (known && known.address) {
        wallet.info.address = wallet.info.address || known.address;
        for (const key of ["mnemonic", "spend_key", "view_key"]) {
          wallet.secret[key] = wallet.secret[key] || known[key] || "";
        }
      }

      // After a long restore scan the user has usually left the created
      // page already; only the created page should receive the secrets.
      if (this.newWalletSecretsToken !== secretsToken) {
        delete wallet.secret;
      }

      this.saveWallet().then(() => {
        if (!fs.existsSync(address_txt_path)) {
          fs.writeFile(address_txt_path, wallet.info.address, "utf8", () => {
            this.listWallets();
          });
        } else {
          this.listWallets();
        }
      });

      this.sendGateway("set_wallet_data", wallet);

      this.startHeartbeat();
    });
  }

  openWallet(filename, password) {
    this.newWalletSecretsToken = null;
    this.sendGateway("reset_wallet_error");
    this.sendRPC("open_wallet", {
      filename,
      password
    }).then(data => {
      if (data.hasOwnProperty("error")) {
        const invalidPassword = data.error.code === -22;
        this.sendGateway("set_wallet_error", {
          status: {
            code: invalidPassword ? -22 : -1,
            i18n: invalidPassword
              ? "notification.errors.invalidPassword"
              : "notification.errors.failedWalletOpen"
          }
        });
        return;
      }

      let address_txt_path = path.join(
        this.wallet_dir,
        filename + ".address.txt"
      );
      const cachedAddress = this.readCachedAddress(address_txt_path);
      if (!cachedAddress) {
        this.sendRPC("get_address", { account_index: 0 }).then(data => {
          if (data.hasOwnProperty("error") || !data.hasOwnProperty("result")) {
            return;
          }
          fs.writeFile(address_txt_path, data.result.address, "utf8", () => {
            this.listWallets();
          });
        });
      }

      // store hash of the password so we can check against it later when requesting private keys, or for sending txs
      this.wallet_state.password_hash = this.derivePasswordHashSync(
        password
      ).toString("hex");
      this.wallet_state.name = filename;
      this.wallet_state.open = true;

      // Right after open_wallet, beldex-wallet-rpc catches up on the blocks
      // missed since the wallet was last saved, on its single RPC thread,
      // and answers nothing (get_address included) until that finishes. When
      // the address is already known locally, show the wallet now; the
      // heartbeat fills in balance/height/history once the scan is done, and
      // isReady keeps sending disabled until then.
      if (cachedAddress) {
        this.sendGateway("set_wallet_data", {
          status: {
            code: 0,
            message: "OK"
          },
          info: {
            name: filename,
            address: cachedAddress
          }
        });
      }

      this.startHeartbeat();

      this.purchasedNames = {};

      // Check if we have a view only wallet by querying the spend key
      this.sendRPC("query_key", { key_type: "spend_key" }).then(data => {
        if (data.hasOwnProperty("error") || !data.hasOwnProperty("result")) {
          if (data.params.key_type == "spend_key") {
            if (data.error?.code == -29) {
              // wallet.info.view_only = true;
              this.wallet_state.view_only = true;
              this.sendGateway("set_wallet_data", {
                info: {
                  view_only: true
                }
              });
            }
          }
          return;
        }
        if (/^0*$/.test(data.result.key)) {
          this.sendGateway("set_wallet_data", {
            info: {
              view_only: true
            }
          });
        }
      });
    });
  }

  readCachedAddress(address_txt_path) {
    try {
      const address = fs.readFileSync(address_txt_path, "utf8").trim();
      return /^[1-9A-HJ-NP-Za-km-z]{90,110}$/.test(address) ? address : null;
    } catch (e) {
      return null;
    }
  }

  startHeartbeat() {
    clearInterval(this.heartbeat);
    // Invalidate any extended-heartbeat retry still pending from a
    // previous wallet session. closeWallet() and rescanBlockchain() also
    // clear this, but this is the one place a *new* heartbeat session
    // begins, so without this a stale retry scheduled against the wallet
    // that was open before could otherwise still fire after a new wallet
    // has been opened.
    clearTimeout(this.heartbeatRetryTimeout);
    this.heightEpoch++;
    this.lastHeartbeatHeight = null;
    this.heightCatchingUp = true;
    this.heartbeat = setInterval(() => {
      this.heartbeatAction();
    }, 8000);
    this.heartbeatAction(true);
    this.startBnsHeartBeat();
  }
  startBnsHeartBeat() {
    clearInterval(this.bnsHeartbeat);
    this.bnsHeartbeat = setInterval(() => {
      this.updateLocalBNSRecords();
    }, 80000); // change from 30*1000 to 80000

    this.updateLocalBNSRecords();
  }
  sendHeightWhenReceived(request, heightEpoch) {
    return request.then(data => {
      if (data.hasOwnProperty("result")) {
        this.sendWalletHeight(data.result.height, heightEpoch);
      }
      return data;
    });
  }

  sendWalletHeight(height, heightEpoch = this.heightEpoch) {
    if (heightEpoch !== this.heightEpoch) {
      return;
    }
    this.sendGateway("set_wallet_data", {
      info: {
        height
      }
    });
  }

  heartbeatAction(extended = false, attempt = 0) {
    const heightEpoch = this.heightEpoch;
    Promise.all([
      this.sendRPC("get_address", { account_index: 0 }, 5000),
      this.sendHeightWhenReceived(
        this.sendRPC("getheight", {}, 5000),
        heightEpoch
      ),
      this.sendRPC("getbalance", { account_index: 0 }, 5000)
    ]).then(data => {
      let didError = false;
      let wallet = {
        status: {
          code: 0,
          message: "OK"
        },
        info: {
          name: this.wallet_state.name
        }
      };
      // Transactions and address lists are only ever sent once they have
      // actually been fetched (see refreshWalletLists). The store replaces
      // arrays on merge, so sending empty placeholders here would wipe the
      // lists a previous fetch already delivered.
      let refreshLists = false;
      let currentHeight = null;

      for (let n of data) {
        if (n.hasOwnProperty("error") || !n.hasOwnProperty("result")) {
          // Maybe we also need to look into the other error codes it could give us
          // Error -13: No wallet file - This occurs when you call open wallet while another wallet is still syncing
          if (extended && n.error && n.error.code === -13) {
            didError = true;
          }
          continue;
        }

        if (n.method == "get_address") {
          wallet.info.address = n.result.address;
          this.sendGateway("set_wallet_data", {
            info: {
              address: n.result.address
            }
          });
        } else if (n.method == "getbalance") {
          if (
            this.wallet_state.balance == n.result.balance &&
            this.wallet_state.unlocked_balance == n.result.unlocked_balance
          ) {
            continue;
          }

          this.wallet_state.balance = wallet.info.balance = n.result.balance;
          this.wallet_state.unlocked_balance = wallet.info.unlocked_balance =
            n.result.unlocked_balance;
          this.sendGateway("set_wallet_data", {
            info: wallet.info
          });

          // if balance has recently changed, get updated list of transactions and used addresses
          refreshLists = true;
        } else if (n.method == "getheight") {
          currentHeight = n.result.height;
        }
      }

      // Balance alone can miss new history (e.g. an incoming and outgoing tx
      // that cancel out while scanning), so also refresh once after the
      // wallet finishes catching up: the height jumped by more than one
      // block since the last heartbeat, then held steady. Normal one-block
      // growth once synced doesn't trigger this, to keep get_transfers off
      // the single wallet-rpc thread.
      if (currentHeight !== null) {
        if (currentHeight - this.lastHeartbeatHeight > 1) {
          this.heightCatchingUp = true;
        } else if (
          currentHeight === this.lastHeartbeatHeight &&
          this.heightCatchingUp
        ) {
          this.heightCatchingUp = false;
          refreshLists = true;
        }
        this.lastHeartbeatHeight = currentHeight;
      }

      if (refreshLists) {
        this.refreshWalletLists(wallet.info, heightEpoch);
      }

      // Set the wallet state on initial heartbeat
      if (extended) {
        if (!didError) {
          if (
            !wallet.info.address &&
            this.wallet_state.open &&
            attempt < HEARTBEAT_EXTENDED_MAX_RETRIES
          ) {
            // get_address didn't resolve in time this round — retry the
            // extended heartbeat instead of telling the UI the wallet is
            // ready with a blank address.
            this.heartbeatRetryTimeout = setTimeout(() => {
              this.heartbeatAction(true, attempt + 1);
            }, HEARTBEAT_EXTENDED_RETRY_DELAY_MS);
          } else {
            this.sendGateway("set_wallet_data", wallet);
          }
        } else {
          this.closeWallet().then(() => {
            this.sendGateway("set_wallet_error", {
              status: {
                code: -1,
                i18n: "notification.errors.failedWalletOpen"
              }
            });
          });
        }
      }
    });
  }

  refreshWalletLists(info, heightEpoch) {
    Promise.all([
      this.getTransactions(),
      this.getAddressList(),
      this.getAddressBook()
    ]).then(data => {
      // A rescan or newly opened wallet started a new heartbeat session
      // while this was in flight; its lists would be stale.
      if (heightEpoch !== this.heightEpoch) {
        return;
      }
      let wallet = { info: { ...info } };
      for (let n of data) {
        Object.keys(n).map(key => {
          wallet[key] = Object.assign(wallet[key] || {}, n[key]);
        });
      }
      if (!wallet.transactions) {
        // get_transfers failed; forget the cached balance so the next
        // heartbeat sees a "change" and fetches the list again.
        this.wallet_state.balance = null;
        this.wallet_state.unlocked_balance = null;
      }
      this.sendGateway("set_wallet_data", wallet);
    });
  }

  async updateLocalBNSRecords() {
    try {
      const addressData = await this.sendRPC(
        "get_address",
        { account_index: 0 },
        5000
      );
      if (
        addressData.hasOwnProperty("error") ||
        !addressData.hasOwnProperty("result")
      ) {
        return;
      }

      // Pull out all our addresses from the data and make sure they're valid
      const results = addressData.result.addresses || [];
      const addresses = results.map(a => a.address).filter(a => !!a);
      if (addresses.length === 0) return;
      const records = await this.backend.daemon.getBNSRecordsForOwners(
        addresses
      );
      // We need to ensure that we decrypt any incoming records that we already have
      const currentRecords = this.wallet_state.bnsRecords;
      const recordsToUpdate = { ...this.purchasedNames };
      const newRecords = records.map(record => {
        // If we have a new record or we haven't decrypted our current record then we should return the new record
        const current = currentRecords.find(
          c => c.name_hash === record.name_hash
        );
        if (!current || !current.name) return record;

        // We need to check if we need to re-decrypt the record.
        // This is only necessary if the encrypted_value changed.
        const needsToUpdate =
          current.encrypted_value !== record.encrypted_value;
        if (needsToUpdate) {
          const { name, type } = current;
          recordsToUpdate[name] = type;
          return {
            name,
            ...record
          };
        }
        // Otherwise just update our current record with new information (in the case that owner or backup_owner was updated)
        return {
          ...current,
          ...record
        };
      });
      this.wallet_state.bnsRecords = newRecords;
      // fetch the known (cached) records from the wallet and add the data
      // to the records being set in state
      let known_names = await this.bnsKnownNames();
      for (let r of newRecords) {
        for (let k of known_names) {
          if (k.hashed === r.name_hash) {
            r["name"] = k.name;
            r["expiration_height"] = k.expiration_height;
            k["name_hash"] = k.hashed;
            r["name_hash"] = k.hashed;
            r["value_wallet"] = k.value_wallet ? k.value_wallet : "";
            r["value_bchat"] = k.value_bchat ? k.value_bchat : "";
            r["value_belnet"] = k.value_belnet ? k.value_belnet : "";
            r["value_eth_addr"] = k.value_eth_addr ? k.value_eth_addr : "";
          }
        }
      }
      this.sendGateway("set_wallet_data", { bnsRecords: newRecords });
    } catch (e) {
      console.debug("Something went wrong when updating bns records: ", e);
    }
  }

  /*
  Get the BNS records cached in this wallet. 
  */
  async bnsKnownNames() {
    try {
      let params = {
        decrypt: true,
        include_expired: false
      };
      let data = await this.sendRPC("bns_known_names", params);
      if (data.result && data.result.known_names) {
        return data.result.known_names;
      } else {
        return [];
      }
    } catch (e) {
      console.debug("There was an error getting known records: " + e);
      return [];
    }
  }

  /*
  Renews an BNS (Belnet) mapping, since they can expire
  type can be:
  belnet_1y, belnet_2y, belnet_5y, belnet_10y
  */
  bnsRenewMapping(password, years, name) {
    let _name = name.trim().toLowerCase();

    // the RPC accepts names with the .bdx already appeneded only
    // can be belnet_1y, belnet_2y, belnet_5y, belnet_10y
    // if (type.startsWith("belnet")) {
    //   _name = _name + ".bdx";
    // }

    this.derivePasswordHash(password, (err, password_hash) => {
      if (err) {
        this.sendGateway("set_bns_status", {
          code: -1,
          i18n: "notification.errors.internalError",
          sending: false
        });
        return;
      }
      if (!this.isValidPasswordHash(password_hash)) {
        this.sendGateway("set_bns_status", {
          code: -1,
          i18n: "notification.errors.invalidPassword",
          sending: false
        });
        return;
      }
      const params = {
        years,
        name: _name
      };
      this.sendRPC("bns_renew_mapping", params).then(data => {
        if (data.hasOwnProperty("error")) {
          this.sendGateway("set_bns_status", {
            code: -1,
            ...rpcErrorFields(data.error),
            sending: false
          });
          return;
        }

        // this.purchasedNames[name.trim()] = type;

        setTimeout(() => this.updateLocalBNSRecords(), 5000);

        this.sendGateway("set_bns_status", {
          code: 0,
          i18n: "notification.positive.nameRenewed",
          message: "notification.positive.nameRenewed",
          sending: false
        });
      });
    });
  }

  /*
  Get our BNS record and update our wallet state with decrypted values.
  This will return `null` if the record is not in our currently stored records.
  */
  async decryptBNSRecord(type, name) {
    let _type = type;
    try {
      const record = await this.getBNSRecord(_type, name);
      if (!record) return null;

      // Update our current records with the new decrypted record
      const currentRecords = this.wallet_state.bnsRecords;
      const isOurRecord = currentRecords.find(
        c => c.name_hash === record.name_hash
      );
      if (!isOurRecord) {
        return null;
      } else {
        // if it's our record, we can cache it
        const _record = {
          name: record.name
        };
        const params = {
          names: [_record]
        };
        this.sendRPC("bns_add_known_names", params);
      }

      const newRecords = currentRecords.map(current => {
        if (current.name_hash === record.name_hash) {
          return record;
        }
        return current;
      });
      this.wallet_state.bnsRecords = newRecords;
      this.sendGateway("set_wallet_data", { bnsRecords: newRecords });
      return record;
    } catch (e) {
      console.debug("Something went wrong decrypting bns record: ", e);
      return null;
    }
  }

  /*
  Get a BNS record associated with the given name
  */
  async getBNSRecord(type, name) {
    if (!name || name.trim().length === 0) return null;

    const lowerCaseName = name.toLowerCase();

    let fullName = lowerCaseName;
    if (!name.endsWith(".bdx")) {
      fullName = fullName + ".bdx";
    }
    const nameHash = await this.hashBNSName(fullName);
    if (!nameHash) return null;

    const record = await this.backend.daemon.getBNSRecord(nameHash);
    if (!record) return null;
    return {
      name: fullName,
      // [key]: value,
      ...record
    };
    // Decrypt the value if possible
    // let encryptedValue;
    // let key;
    // if (record.encrypted_bchat_value) {
    //   encryptedValue = record.encrypted_bchat_value;
    //   key = "value_bchat";
    //   type = "bchat";
    // } else if (record.encrypted_belnet_value) {
    //   encryptedValue = record.encrypted_belnet_value;
    //   key = "value_belnet";
    //   type = "belnet";
    // } else {
    //   encryptedValue = record.encrypted_wallet_value;
    //   key = "value_wallet";
    //   type = "wallet";
    // }
    // const value = await this.decryptBNSValue(type, fullName, encryptedValue);
    // return {
    //   name: fullName,
    //   [key]: value,
    //   ...record
    // };
  }

  async hashBNSName(fullName) {
    if (!fullName) return null;
    if (!fullName.endsWith(".bdx")) {
      fullName = fullName + ".bdx";
    }

    try {
      const data = await this.sendRPC("bns_hash_name", {
        name: fullName
      });
      if (data.hasOwnProperty("error")) {
        let error =
          data.error.message.charAt(0).toUpperCase() +
          data.error.message.slice(1);
        throw new Error(error);
      }

      return (data.result && data.result.name) || null;
    } catch (e) {
      console.debug("Failed to hash bns name: ", e);
      return null;
    }
  }

  async decryptBNSValue(type, name, encrypted_value) {
    if (!type || !name || !encrypted_value) return null;

    let fullName = name;
    if (type === "belnet" && !name.endsWith(".bdx")) {
      fullName = fullName + ".bdx";
    }

    try {
      const data = await this.sendRPC("bns_decrypt_value", {
        type,
        name: fullName,
        encrypted_value
      });
      if (data.hasOwnProperty("error")) {
        let error =
          data.error.message.charAt(0).toUpperCase() +
          data.error.message.slice(1);
        throw new Error(error);
      }

      return (data.result && data.result.value) || null;
    } catch (e) {
      console.debug("Failed to decrypt bns value: ", e);
      return null;
    }
  }

  async sign(data) {
    // set to loading
    this.sendGateway("set_sign_status", {
      code: 0,
      sending: true
    });
    try {
      const rpcData = await this.sendRPC("sign", { data });
      if (
        !rpcData ||
        rpcData.hasOwnProperty("error") ||
        !rpcData.hasOwnProperty("result")
      ) {
        const error = rpcData?.error?.message || "Unknown error";
        this.sendGateway("set_sign_status", {
          code: -1,
          message: error,
          sending: false
        });

        return;
      }
      const signature = rpcData.result.signature;

      this.sendGateway("set_sign_status", {
        code: 1,
        sending: false,
        signature: signature
      });
      return;
    } catch (err) {
      console.debug(`Failed to sign data: ${data} with error: ${err}`);
      this.sendGateway("set_sign_status", {
        code: -1,
        message: err,
        sending: false
      });
    }
  }

  async verify(data, address, signature) {
    this.sendGateway("set_verify_status", {
      code: 0,
      sending: true
    });
    try {
      const rpcData = await this.sendRPC("verify", {
        data,
        address,
        signature
      });
      if (
        !rpcData ||
        rpcData.hasOwnProperty("error") ||
        !rpcData.hasOwnProperty("result")
      ) {
        let errorI18n = "";
        const error = rpcData.error.message || "Unknown error";
        if (error && error.includes("Invalid address")) {
          errorI18n = "notification.errors.invalidAddress";
        }
        this.sendGateway("set_verify_status", {
          code: -1,
          message: "",
          i18n: errorI18n || "Unknown error",
          sending: false
        });
        return;
      }
      const good = rpcData.result.good;
      if (good) {
        // success
        this.sendGateway("set_verify_status", {
          code: 1,
          sending: false,
          i18n: "notification.positive.signatureVerified",
          message: ""
        });
      } else {
        // error
        this.sendGateway("set_verify_status", {
          code: -1,
          sending: false,
          i18n: "notification.errors.invalidSignature",
          message: ""
        });
      }

      return;
    } catch (err) {
      this.sendGateway("set_verify_status", {
        code: -1,
        message: err.toString(),
        i18n: "",
        sending: false
      });
    }
  }

  stake(password, amount, master_node_key, destination) {
    this.derivePasswordHash(password, (err, password_hash) => {
      if (err) {
        this.sendGateway("set_mnode_status", {
          stake: {
            code: -1,
            i18n: "notification.errors.internalError",
            sending: false
          }
        });
        return;
      }
      if (!this.isValidPasswordHash(password_hash)) {
        this.sendGateway("set_mnode_status", {
          stake: {
            code: -1,
            i18n: "notification.errors.invalidPassword",
            sending: false
          }
        });
        return;
      }

      amount = (parseFloat(amount) * 1e9).toFixed(0);

      this.sendRPC("stake", {
        amount,
        destination,
        master_node_key
      }).then(data => {
        if (data.hasOwnProperty("error")) {
          this.sendGateway("set_mnode_status", {
            stake: {
              code: -1,
              ...rpcErrorFields(data.error),
              sending: false
            }
          });
          return;
        }

        // Update the new mnode list
        this.backend.daemon.updateMasterNodes();

        this.sendGateway("set_mnode_status", {
          stake: {
            code: 0,
            i18n: "notification.positive.stakeSuccess",
            sending: false
          }
        });
      });
    });
  }

  registerMnode(password, register_master_node_str) {
    this.derivePasswordHash(password, (err, password_hash) => {
      if (err) {
        this.sendGateway("set_mnode_status", {
          registration: {
            code: -1,
            i18n: "notification.errors.internalError",
            sending: false
          }
        });
        return;
      }

      if (!this.isValidPasswordHash(password_hash)) {
        this.sendGateway("set_mnode_status", {
          registration: {
            code: -1,
            i18n: "notification.errors.invalidPassword",
            sending: false
          }
        });
        return;
      }

      this.sendRPC("register_master_node", {
        register_master_node_str
      }).then(data => {
        if (data.hasOwnProperty("error")) {
          this.sendGateway("set_mnode_status", {
            registration: {
              code: -1,
              ...rpcErrorFields(data.error),
              sending: false
            }
          });
          return;
        }

        // Update the new mnode list
        this.backend.daemon.updateMasterNodes();

        this.sendGateway("set_mnode_status", {
          registration: {
            code: 0,
            i18n: "notification.positive.registerMasterNodeSuccess",
            sending: false
          }
        });
      });
    });
  }

  async updateMasterNodeList() {
    this.backend.daemon.updateMasterNodes();
  }

  unlockStake(password, master_node_key, confirmed = false) {
    const sendError = (message, i18n = true) => {
      const key = i18n ? "i18n" : "message";
      this.sendGateway("set_mnode_status", {
        unlock: {
          code: -1,
          [key]: message,
          sending: false
        }
      });
    };

    // Unlock code 0 means success, 1 means can unlock, -1 means error
    this.derivePasswordHash(password, (err, password_hash) => {
      if (err) {
        sendError("notification.errors.internalError");
        return;
      }

      if (!this.isValidPasswordHash(password_hash)) {
        sendError("notification.errors.invalidPassword");
        return;
      }

      const sendRPC = path => {
        return this.sendRPC(path, {
          master_node_key
        }).then(data => {
          if (data.hasOwnProperty("error")) {
            const errorFields = rpcErrorFields(data.error);
            if (errorFields.i18n) {
              sendError(errorFields.i18n);
            } else {
              sendError(errorFields.message, false);
            }
            return null;
          }

          if (!data.hasOwnProperty("result")) {
            sendError("notification.errors.failedMasterNodeUnlock");
            return null;
          }

          return data.result;
        });
      };

      if (confirmed) {
        sendRPC("request_stake_unlock").then(data => {
          if (!data) return;

          const unlock = {
            code: data.unlocked ? 0 : -1,
            message: data.msg,
            sending: false
          };

          // Update the new mnode list
          if (data.unlocked) {
            this.backend.daemon.updateMasterNodes();
          }

          this.sendGateway("set_mnode_status", { unlock });
        });
      } else {
        sendRPC("can_request_stake_unlock").then(data => {
          if (!data) return;

          const unlock = {
            code: data.can_unlock ? 1 : -1,
            message: data.msg,
            sending: false
          };

          this.sendGateway("set_mnode_status", { unlock });
        });
      }
    });
  }

  // submits the transaction to the blockchain, irreversible from here
  async relayTransaction(isflash, addressSave, note, isSweepAll) {
    // for a sweep these don't exist
    let address = "";
    let address_book = "";
    if (addressSave) {
      address = addressSave.address;
      address_book = addressSave.address_book;
    }

    let failed = false;
    // Text of the failure status: a translation key, or the RPC's own text.
    let errorFields = { i18n: "notification.errors.relayTransactionFailed" };

    // submit each transaction individually
    for (let hex of this.pending_tx.metadataList) {
      const params = {
        hex,
        flash: isflash
      };

      // don't try submit more txs if a prev one failed
      if (failed) break;
      try {
        let data = await this.sendRPC("relay_tx", params);
        if (data.hasOwnProperty("error")) {
          if (data.error.i18n) {
            errorFields = { i18n: data.error.i18n };
          } else if (data.error.message) {
            errorFields = { message: data.error.message };
          }
          failed = true;
          break;
        } else if (data.hasOwnProperty("result")) {
          const tx_hash = data.result.tx_hash;
          if (note && note !== "") {
            this.saveTxNotes(tx_hash, note);
          }
        } else {
          errorFields = { i18n: "notification.errors.invalidRelayResponse" };
          failed = true;
          break;
        }
      } catch (e) {
        failed = true;
        errorFields = { message: e.toString() };
      }
    }

    // for updating state on the correct page
    const gatewayEndpoint = isSweepAll
      ? "set_sweep_all_status"
      : "set_tx_status";

    if (!failed) {
      this.sendGateway(gatewayEndpoint, {
        code: 0,
        i18n: "notification.positive.sendSuccess",
        sending: false
      });

      if (address_book.hasOwnProperty("save") && address_book.save) {
        this.addAddressBook(
          address,
          address_book.description,
          address_book.name
        );
      }
      // no more pending txs, clear it out.
      this.pending_tx = null;
      return;
    }

    // no more pending txs, clear it out.
    this.pending_tx = null;
    this.sendGateway(gatewayEndpoint, {
      code: -1,
      ...errorFields,
      sending: false
    });
  }

  // prepares params and provides a "confirm" popup to allow the user to check
  // send address and tx fees before sending
  // isSweepAll refers to if it's the sweep from master nodes page
  transfer(password, amount, address, priority, isSweepAll) {
    const cryptoCallback = (err, password_hash) => {
      if (err) {
        this.sendGateway("set_tx_status", {
          code: -1,
          i18n: "notification.errors.internalError",
          sending: false
        });
        return;
      }
      if (!this.isValidPasswordHash(password_hash)) {
        this.sendGateway("set_tx_status", {
          code: -1,
          i18n: "notification.errors.invalidPassword",
          sending: false
        });
        return;
      }

      amount = (parseFloat(amount) * 1e9).toFixed(0);

      const isSweepAllRPC = amount == this.wallet_state.unlocked_balance;
      const rpc_endpoint = isSweepAllRPC ? "sweep_all" : "transfer_split";

      // the call coming from the SN page will have address = wallet primary address
      const rpcSpecificParams = isSweepAllRPC
        ? {
            address,
            // gui wallet only supports one account currently
            account_index: 0,
            // sweep *all* funds from all subaddresses to the address specified
            subaddr_indices_all: true
          }
        : {
            destinations: [{ amount: amount, address: address }]
          };
      const params = {
        ...rpcSpecificParams,
        priority,
        do_not_relay: true,
        get_tx_metadata: true
      };

      // for updating state on the correct page
      const gatewayEndpoint = isSweepAll
        ? "set_sweep_all_status"
        : "set_tx_status";

      this.sendRPC(rpc_endpoint, params)
        .then(data => {
          if (data.hasOwnProperty("error") || !data.hasOwnProperty("result")) {
            const errorFields =
              data.error && (data.error.i18n || data.error.message)
                ? rpcErrorFields(data.error)
                : {
                    i18n: [
                      "notification.errors.incorrectRpcResult",
                      { endpoint: rpc_endpoint }
                    ]
                  };
            this.sendGateway(gatewayEndpoint, {
              code: -1,
              ...errorFields,
              sending: false
            });
            return;
          }

          this.pending_tx = {
            metadataList: data.result.tx_metadata_list
          };

          // async relayTransaction(metadataList, isflash, addressSave, note, isSweepAll)
          // update state to show a confirm popup
          this.sendGateway(gatewayEndpoint, {
            code: 1,
            i18n: "strings.awaitingConfirmation",
            sending: false,
            txData: {
              // target address for a sweep all
              address: data.params.address,
              isSweepAll: isSweepAllRPC,
              amountList: data.result.amount_list,
              feeList: data.result.fee_list,
              priority: data.params.priority,
              // for a "send" tx
              destinations: data.params.destinations
            }
          });
        })
        .catch(err => {
          this.sendGateway(gatewayEndpoint, {
            code: -1,
            message: err.message,
            sending: false
          });
        });
    };

    this.derivePasswordHash(password, cryptoCallback);
  }

  purchaseBNS(
    years,
    password,
    name,
    value,
    owner,
    backupOwner,
    bchatId,
    belnetId,
    walletAddress,
    ethAddress
  ) {
    let _name = name.trim().toLowerCase();
    const _owner = owner.trim() === "" ? null : owner;
    const backup_owner = backupOwner.trim() === "" ? null : backupOwner;

    // the RPC accepts names with the .bdx already appeneded only
    // can be belnet_1y, belnet_2y, belnet_5y, belnet_10y
    // if (type.startsWith("belnet")) {
    //   _name = _name + ".bdx";

    //   value = value + ".bdx";
    // }

    this.derivePasswordHash(password, (err, password_hash) => {
      if (err) {
        this.sendGateway("set_bns_status", {
          code: -1,
          i18n: "notification.errors.internalError",
          sending: false
        });
        return;
      }
      if (!this.isValidPasswordHash(password_hash)) {
        this.sendGateway("set_bns_status", {
          code: -1,
          i18n: "notification.errors.invalidPassword",
          sending: false
        });
        return;
      }

      const params = {
        years: years,
        owner: _owner,
        backup_owner: backup_owner,
        name: _name,
        value_bchat: bchatId,

        value_belnet: belnetId,
        value_wallet: walletAddress,
        value_eth_addr: ethAddress
      };
      this.sendRPC("bns_buy_mapping", params).then(data => {
        if (data.hasOwnProperty("error")) {
          let errorFields = rpcErrorFields(data.error);
          const rpcMessage = errorFields.message || "";
          if (
            rpcMessage.includes(
              "Cannot buy an BNS name that is already registered"
            )
          ) {
            errorFields = {
              i18n: "notification.errors.bnsNameAlreadyRegistered"
            };
          }
          if (rpcMessage.includes("Transaction is too big")) {
            errorFields = {
              i18n: "notification.errors.transactionTooBigSweep"
            };
          }
          this.sendGateway("set_bns_status", {
            code: -1,
            ...errorFields,
            sending: false
          });
          return;
        }
        this.purchasedNames[name.trim()] = years;

        // Fetch new records and then get the decrypted record for the one we just inserted
        setTimeout(() => this.updateLocalBNSRecords(), 5000);

        this.sendGateway("set_bns_status", {
          code: 0,
          i18n: "notification.positive.namePurchased",
          sending: false
        });
      });
    });
  }

  updateBNSMapping(
    password,
    name,
    owner,
    backupOwner,
    value_bchat,
    value_belnet,
    value_wallet,
    value_eth_addr
  ) {
    // let _name = name.trim().toLowerCase();
    // const _owner = owner.trim() === "" ? null : owner;
    // const _owner = null

    // const backup_owner = backupOwner.trim() === "" ? null : backupOwner;

    // updated records have type "belnet" or "bchat"
    // UI passes the values without the extension
    // if (type === "belnet") {
    //   _name = _name + ".bdx";
    //   value = value + ".bdx";
    // }

    this.derivePasswordHash(password, (err, password_hash) => {
      if (err) {
        this.sendGateway("set_bns_status", {
          code: -1,
          i18n: "notification.errors.internalError",
          sending: false
        });
        return;
      }
      if (!this.isValidPasswordHash(password_hash)) {
        this.sendGateway("set_bns_status", {
          code: -1,
          i18n: "notification.errors.invalidPassword",
          sending: false
        });
        return;
      }

      let params = {
        name
      };
      if (owner) {
        params.owner = owner;
      }
      if (backupOwner) {
        params.backup_owner = backupOwner;
      }
      if (value_bchat) {
        params.value_bchat = value_bchat;
      }
      if (value_belnet) {
        params.value_belnet = value_belnet;
      }
      if (value_wallet) {
        params.value_wallet = value_wallet;
      }
      if (value_eth_addr) {
        params.value_eth_addr = value_eth_addr;
      }
      this.sendRPC("bns_update_mapping", params).then(data => {
        if (data.hasOwnProperty("error")) {
          let errorFields = rpcErrorFields(data.error);
          if (
            (errorFields.message || "").includes(
              "Cannot buy an BNS name that is already registered"
            )
          ) {
            errorFields = {
              i18n: "notification.errors.bnsNameAlreadyRegistered"
            };
          }
          this.sendGateway("set_bns_status", {
            code: -1,
            ...errorFields,
            sending: false
          });
          return;
        }

        // this.purchasedNames[name.trim()] = type;

        // Fetch new records and then get the decrypted record for the one we just inserted
        setTimeout(() => this.startBnsHeartBeat(), 5000);

        // Optimistically update our record
        const { bnsRecords } = this.wallet_state;
        const newRecords = bnsRecords.map(record => {
          if (
            // record.type === type &&
            record.name &&
            record.name.toLowerCase() === name
          ) {
            return {
              ...record,
              ...params
            };
          }

          return record;
        });
        this.wallet_state.bnsRecords = newRecords;
        this.sendGateway("set_wallet_data", { bnsRecords: newRecords });

        this.sendGateway("set_bns_status", {
          code: 0,
          i18n: "notification.positive.bnsRecordUpdated",
          sending: false,
          message: "notification.positive.bnsRecordUpdated"
        });
      });
    });
  }

  proveTransaction(txid, address, message) {
    const _address = address.trim() === "" ? null : address;
    const _message = message.trim() === "" ? null : message;

    const rpc_endpoint = _address ? "get_tx_proof" : "get_spend_proof";
    const params = {
      txid,
      address: _address,
      message: _message
    };

    this.sendGateway("set_prove_transaction_status", {
      code: 1,
      message: "",
      state: {}
    });

    this.sendRPC(rpc_endpoint, params).then(data => {
      if (data.hasOwnProperty("error")) {
        this.sendGateway("set_prove_transaction_status", {
          code: -1,
          ...rpcErrorFields(data.error),
          state: {}
        });
        return;
      }

      this.sendGateway("set_prove_transaction_status", {
        code: 0,
        message: "",
        state: {
          txid,
          ...(data.result || {})
        }
      });
    });
  }

  checkTransactionProof(signature, txid, address, message) {
    const _address = address.trim() === "" ? null : address;
    const _message = message.trim() === "" ? null : message;

    const rpc_endpoint = _address ? "check_tx_proof" : "check_spend_proof";
    const params = {
      txid,
      signature,
      address: _address,
      message: _message
    };

    this.sendGateway("set_check_transaction_status", {
      code: 1,
      message: "",
      state: {}
    });

    this.sendRPC(rpc_endpoint, params).then(data => {
      if (data.hasOwnProperty("error")) {
        this.sendGateway("set_check_transaction_status", {
          code: -1,
          ...rpcErrorFields(data.error),
          state: {}
        });
        return;
      }

      this.sendGateway("set_check_transaction_status", {
        code: 0,
        message: "",
        state: {
          txid,
          ...(data.result || {})
        }
      });
    });
  }

  rescanBlockchain() {
    clearInterval(this.heartbeat);
    clearInterval(this.lnsHeartbeat);
    clearTimeout(this.heartbeatRetryTimeout);
    this.wallet_state.balance = null;
    this.wallet_state.unlocked_balance = null;
    this.sendRPC("rescan_blockchain");
    this.sendWalletHeight(0);
    this.startHeartbeat();
  }

  rescanSpent() {
    this.sendRPC("rescan_spent");
  }

  // Read-only check behind the password popups: lets the renderer keep a
  // popup open on a wrong password. Every action still re-checks the
  // password itself, so this is not an authorization step. The reply echoes
  // the renderer's request_id so a late reply can't answer a newer check.
  verifyPassword(password, requestId) {
    this.derivePasswordHash(password || "", (hashError, passwordHash) => {
      if (hashError) {
        this.sendGateway("set_password_valid", {
          request_id: requestId,
          is_valid: null
        });
        return;
      }
      this.sendGateway("set_password_valid", {
        request_id: requestId,
        is_valid: this.isValidPasswordHash(passwordHash)
      });
    });
  }

  getPrivateKeys(password) {
    this.derivePasswordHash(password, (err, password_hash) => {
      if (err) {
        this.sendGateway("set_wallet_data", {
          secret: {
            mnemonic: "notification.errors.internalError",
            spend_key: -1,
            view_key: -1
          }
        });
        return;
      }
      if (!this.isValidPasswordHash(password_hash)) {
        this.sendGateway("set_wallet_data", {
          secret: {
            mnemonic: "notification.errors.invalidPassword",
            spend_key: -1,
            view_key: -1
          }
        });
        return;
      }
      Promise.all([
        this.sendRPC("query_key", { key_type: "mnemonic" }),
        this.sendRPC("query_key", { key_type: "spend_key" }),
        this.sendRPC("query_key", { key_type: "view_key" })
      ]).then(data => {
        let wallet = {
          secret: {
            mnemonic: "",
            spend_key: "",
            view_key: ""
          }
        };
        for (let n of data) {
          if (n.hasOwnProperty("error") || !n.hasOwnProperty("result")) {
            continue;
          }
          wallet.secret[n.params.key_type] = n.result.key;
        }

        this.sendGateway("set_wallet_data", wallet);
      });
    });
  }

  getAddressList() {
    return new Promise(resolve => {
      Promise.all([
        this.sendRPC("get_address", { account_index: 0 }),
        this.sendRPC("getbalance", { account_index: 0 })
      ]).then(data => {
        for (let n of data) {
          if (n.hasOwnProperty("error") || !n.hasOwnProperty("result")) {
            resolve({});
            return;
          }
        }

        let num_unused_addresses = 10;

        let wallet = {
          info: {
            address: data[0].result.address,
            balance: data[1].result.balance,
            unlocked_balance: data[1].result.unlocked_balance
            // num_unspent_outputs: data[1].result.num_unspent_outputs
          },
          address_list: {
            primary: [],
            used: [],
            unused: []
          }
        };

        for (let address of data[0].result.addresses) {
          address.balance = null;
          address.unlocked_balance = null;
          address.num_unspent_outputs = null;

          if (data[1].result.hasOwnProperty("per_subaddress")) {
            for (let address_balance of data[1].result.per_subaddress) {
              if (address_balance.address_index == address.address_index) {
                address.balance = address_balance.balance;
                address.unlocked_balance = address_balance.unlocked_balance;
                address.num_unspent_outputs =
                  address_balance.num_unspent_outputs;
                break;
              }
            }
          }

          if (address.address_index == 0) {
            wallet.address_list.primary.push(address);
          } else if (address.used) {
            wallet.address_list.used.push(address);
          } else {
            wallet.address_list.unused.push(address);
          }
        }

        if (wallet.address_list.unused.length < num_unused_addresses) {
          for (
            let n = wallet.address_list.unused.length;
            n < num_unused_addresses;
            n++
          ) {
            this.sendRPC("create_address", {
              account_index: 0
            }).then(data => {
              wallet.address_list.unused.push(data.result);
              if (wallet.address_list.unused.length == num_unused_addresses) {
                // should sort them here
                resolve(wallet);
              }
            });
          }
        } else {
          resolve(wallet);
        }
      });
    });
  }

  getTransactions() {
    return new Promise(resolve => {
      this.sendRPC("get_transfers", {
        in: true,
        out: true,
        pending: true,
        failed: true,
        pool: true
      }).then(data => {
        if (data.hasOwnProperty("error") || !data.hasOwnProperty("result")) {
          resolve({});
          return;
        }
        let wallet = {
          transactions: {
            tx_list: []
          }
        };

        const types = [
          "in",
          "out",
          "pending",
          "failed",
          "pool",
          "miner",
          "mnode",
          "gov",
          "stake",
          "bns"
        ];
        types.forEach(type => {
          if (data.result.hasOwnProperty(type)) {
            wallet.transactions.tx_list = wallet.transactions.tx_list.concat(
              data.result[type]
            );
          }
        });

        wallet.transactions.tx_list.sort(function(a, b) {
          if (a.timestamp < b.timestamp) return 1;
          if (a.timestamp > b.timestamp) return -1;
          return 0;
        });
        resolve(wallet);
      });
    });
  }

  // Fires an OS-level desktop notification for transactions that are new
  // since the last time we checked and represent money coming IN to this
  // wallet (matched against INCOMING_TYPES below) - never for our own
  // outgoing/pending sends. The first successful call after a wallet is
  // opened only seeds the seen-txid set (so opening a wallet with existing
  // history doesn't fire a notification for every past transaction); every
  // call after that notifies for genuinely new incoming txids only, once
  // each, ever.
  //
  // fetchSucceeded tells us whether this cycle's getTransactions() RPC call
  // actually came back with data, vs. erroring (wallet still syncing, RPC
  // busy, etc). Seeding must wait for a real success - if we seeded off an
  // errored/empty result, the next successful fetch would see the wallet's
  // entire real history as "new" and fire a notification for every past
  // transaction at once.
  notifyNewIncomingTransactions(tx_list, fetchSucceeded = true) {
    if (!Array.isArray(tx_list)) return;

    // Matches the same "incoming" definition tx_list.vue's filterTxList()
    // uses for its "all_in" view - "in" alone misses unconfirmed (pool)
    // incoming payments and mnode/gov/bns/miner earnings.
    const INCOMING_TYPES = ["in", "pool", "miner", "mnode", "gov", "bns"];
    const incoming = tx_list.filter(
      tx => tx && tx.txid && INCOMING_TYPES.includes(tx.type)
    );

    if (!this.seenIncomingTxidsInitialized) {
      if (!fetchSucceeded) return;
      incoming.forEach(tx => this.seenIncomingTxids.add(tx.txid));
      this.seenIncomingTxidsInitialized = true;
      return;
    }

    const newIncoming = incoming.filter(
      tx => !this.seenIncomingTxids.has(tx.txid)
    );
    if (newIncoming.length === 0) return;

    newIncoming.forEach(tx => this.seenIncomingTxids.add(tx.txid));

    if (!Notification.isSupported()) return;

    // Bump the dock/taskbar badge once for this whole batch of new
    // payments, cleared again when the wallet window regains focus.
    this.unreadPaymentNotificationCount += newIncoming.length;
    app.setBadgeCount(this.unreadPaymentNotificationCount);

    for (const tx of newIncoming) {
      const amount = (tx.amount || 0) / 1e9;
      const notification = new Notification({
        title: t("notification.positive.paymentReceived"),
        body: t("notification.positive.paymentReceivedAmount", { amount }),
        silent: false
      });

      notification.on("click", () => {
        const windows = BrowserWindow.getAllWindows();
        const win = windows[0];
        if (!win) return;
        if (win.isMinimized()) win.restore();
        win.show();
        win.focus();
        this.clearPaymentNotificationBadge();
      });

      notification.show();
    }
  }

  // Clears the dock/taskbar unread-payment badge - called when the wallet
  // window regains focus, or when a wallet is opened/closed.
  clearPaymentNotificationBadge() {
    this.unreadPaymentNotificationCount = 0;
    app.setBadgeCount(0);
  }

  getAddressBook() {
    return new Promise(resolve => {
      this.sendRPC("get_address_book").then(data => {
        if (data.hasOwnProperty("error") || !data.hasOwnProperty("result")) {
          resolve({});
          return;
        }
        let wallet = {
          address_list: {
            address_book: [],
            address_book_starred: []
          }
        };

        const entries = data.result.entries || [];
        const addresses = entries.map(e => {
          const entry = { ...e };
          const desc = entry.description.split("::");
          if (desc.length == 3) {
            entry.starred = desc[0] == "starred";
            entry.name = desc[1];
            entry.description = desc[2];
          } else if (desc.length == 2) {
            entry.starred = false;
            entry.name = desc[0];
            entry.description = desc[1];
          } else {
            entry.starred = false;
            entry.name = entry.description;
            entry.description = "";
          }

          return entry;
        });

        for (const entry of addresses) {
          const list = entry.starred
            ? wallet.address_list.address_book_starred
            : wallet.address_list.address_book;
          const hasAddress = list.find(a => {
            return a.address === entry.address && a.name === entry.name;
          });
          if (!hasAddress) {
            list.push(entry);
          }
        }

        resolve(wallet);
      });
    });
  }

  deleteAddressBook(index = false) {
    if (index !== false) {
      this.sendRPC("delete_address_book", { index: index }).then(() => {
        this.saveWallet().then(() => {
          this.getAddressBook().then(data => {
            this.sendGateway("set_wallet_data", data);
          });
        });
      });
    }
  }

  addAddressBook(
    address,
    description = "",
    name = "",
    starred = false,
    index = false
  ) {
    if (index !== false) {
      this.sendRPC("delete_address_book", { index: index }).then(() => {
        this.addAddressBook(address, description, name, starred);
      });
      return;
    }

    let params = {
      address
    };

    let desc = [];
    if (starred) {
      desc.push("starred");
    }
    desc.push(name, description);

    params.description = desc.join("::");

    this.sendRPC("add_address_book", params).then(() => {
      this.saveWallet().then(() => {
        this.getAddressBook().then(data => {
          this.sendGateway("set_wallet_data", data);
        });
      });
    });
  }

  saveTxNotes(txid, note) {
    this.sendRPC("set_tx_notes", { txids: [txid], notes: [note] }).then(() => {
      this.getTransactions().then(wallet => {
        this.sendGateway("set_wallet_data", wallet);
      });
    });
  }

  set_rightPane_value(val) {
    this.sendGateway("set_router_path_rightpane", val);
  }
  set_sender_address(val) {
    this.sendGateway("set_sender_address", val);
  }

  set_stepperPosition(val) {
    this.sendGateway("set_stepperPosition", val);
  }

  deregisterImages(password) {
    this.derivePasswordHash(password, (err, password_hash) => {
      // The master node password dialog shows these errors inline and stays
      // open (it shows the toast itself), so they are reported as a result.
      if (err) {
        this.sendGateway("set_master_node_unlock_result", {
          success: false,
          i18n: "notification.errors.internalError"
        });
        return;
      }
      if (!this.isValidPasswordHash(password_hash)) {
        this.sendGateway("set_master_node_unlock_result", {
          success: false,
          i18n: "notification.errors.invalidPassword"
        });
        return;
      }
      this.sendGateway("set_master_node_unlock_result", { success: true });
      this.sendRPC("export_key_images")
        .then(data => {
          if (data.hasOwnProperty("error") || !data.hasOwnProperty("result")) {
            // onError();
            return [];
          }
          if (data.result.signed_key_images) {
            const signed_key_images = data.result.signed_key_images;
            return this.sendGateway("set_daemon_data", { signed_key_images });
            // return data.result.signed_key_images;
          } else {
            return [];
          }
        })
        .catch();
    });
  }
  exportKeyImages(password, filename = null) {
    this.derivePasswordHash(password, (err, password_hash) => {
      if (err) {
        this.sendGateway("show_notification", {
          type: "negative",
          i18n: "notification.errors.internalError",
          timeout: 2000
        });
        return;
      }
      if (!this.isValidPasswordHash(password_hash)) {
        this.sendGateway("show_notification", {
          type: "negative",
          i18n: "notification.errors.invalidPassword",
          timeout: 2000
        });
        return;
      }

      if (filename == null) {
        filename = path.join(
          this.wallet_data_dir,
          "images",
          this.wallet_state.name,
          "key_image_export"
        );
      } else {
        filename = path.join(filename, "key_image_export");
      }

      const onError = () =>
        this.sendGateway("show_notification", {
          type: "negative",
          i18n: "notification.errors.keyImages.exporting",
          timeout: 2000
        });

      this.sendRPC("export_key_images")
        .then(data => {
          if (data.hasOwnProperty("error") || !data.hasOwnProperty("result")) {
            onError();
            return;
          }
          if (data.result.signed_key_images) {
            fs.outputJSONSync(filename, data.result.signed_key_images);
            this.sendGateway("show_notification", {
              i18n: ["notification.positive.keyImages.exported", { filename }],
              timeout: 2000
            });
          } else {
            this.sendGateway("show_notification", {
              type: "warning",
              textColor: "black",
              i18n: "notification.warnings.noKeyImageExport",
              timeout: 2000
            });
          }
        })
        .catch(onError);
    });
  }

  importKeyImages(password, filename = null) {
    this.derivePasswordHash(password, (err, password_hash) => {
      if (err) {
        this.sendGateway("show_notification", {
          type: "negative",
          i18n: "notification.errors.internalError",
          timeout: 2000
        });
        return;
      }
      if (!this.isValidPasswordHash(password_hash)) {
        this.sendGateway("show_notification", {
          type: "negative",
          i18n: "notification.errors.invalidPassword",
          timeout: 2000
        });
        return;
      }

      if (filename == null) {
        filename = path.join(
          this.wallet_data_dir,
          "images",
          this.wallet_state.name,
          "key_image_export"
        );
      }

      const onError = i18n =>
        this.sendGateway("show_notification", {
          type: "negative",
          i18n,
          timeout: 4000
        });

      fs.readJSON(filename)
        .then(signed_key_images => {
          this.sendRPC("import_key_images", {
            signed_key_images
          })
            .then(data => {
              if (
                data.hasOwnProperty("error") ||
                !data.hasOwnProperty("result")
              ) {
                const rpcMessage =
                  data.error && data.error.message ? data.error.message : "";
                const isCountMismatch = rpcMessage.includes(
                  "signed_key_images.size()"
                );

                onError(
                  isCountMismatch
                    ? "notification.errors.keyImages.notSyncedFarEnough"
                    : "notification.errors.keyImages.importing"
                );
                return;
              }

              this.sendGateway("show_notification", {
                i18n: "notification.positive.keyImages.imported",
                timeout: 2000
              });
            })
            .catch(() => onError("notification.errors.keyImages.importing"));
        })
        .catch(() => onError("notification.errors.keyImages.reading"));
    });
  }

  copyOldGuiWallets(wallets) {
    this.sendGateway("set_old_gui_import_status", {
      code: 1,
      failed_wallets: []
    });

    /*
        Old wallets were in the following format:
            wallets:
                <name>:
                    <name>
                    <name>.keys
                    <name>.address.txt

        We need to change it so it becomes:
            wallets:
                <name>
                <name>.keys
                <name>.address.txt
        */

    const failed_wallets = [];

    for (const wallet of wallets) {
      const { type, directory } = wallet;

      const old_gui_path = path.join(this.wallet_dir, "old-gui");
      const dir_path = path.join(this.wallet_dir, directory);
      const stat = fs.statSync(dir_path);
      if (!stat.isDirectory()) continue;

      // Make sure the directory has the keys file
      const wallet_file = path.join(dir_path, directory);
      const key_file = wallet_file + ".keys";

      // If we don't have them then don't bother copying
      if (!fs.existsSync(key_file)) {
        failed_wallets.push(directory);
        continue;
      }

      // Copy out the file into the relevant directory
      const destination = path.join(this.dirs[type], "wallets");
      if (!fs.existsSync(destination)) fs.mkdirpSync(destination);

      try {
        // Don't move file if we already have copied the keys file
        if (fs.existsSync(path.join(destination, directory) + ".keys")) {
          failed_wallets.push(directory);
          continue;
        }

        // Archive the folder
        if (!fs.existsSync(old_gui_path)) fs.mkdirpSync(old_gui_path);
        const archive_path = path.join(old_gui_path, directory);
        fs.moveSync(dir_path, archive_path, { overwrite: true });

        // Copy contents of archived folder into the wallet folder
        fs.copySync(archive_path, this.wallet_dir, { overwrite: true });
      } catch (e) {
        failed_wallets.push(directory);
        continue;
      }
    }

    this.sendGateway("set_old_gui_import_status", {
      code: 0,
      failed_wallets
    });
    this.listWallets();
  }

  async listWallets(legacy = false) {
    let wallets = {
      list: [],
      directories: []
    };
    let walletFiles = [];
    try {
      walletFiles = fs.readdirSync(this.wallet_dir);
    } catch (e) {
      this.sendGateway("show_notification", {
        type: "negative",
        i18n: "notification.errors.failedWalletRead",
        timeout: 2000
      });
      return;
    }

    walletFiles.forEach(filename => {
      try {
        switch (filename) {
          case ".DS_Store":
          case ".DS_Store?":
          case "._.DS_Store":
          case ".Spotlight-V100":
          case ".Trashes":
          case "ehthumbs.db":
          case "Thumbs.db":
          case "old-gui":
            return;
        }

        // If it's a directory then check if it's an old gui wallet
        const name = path.join(this.wallet_dir, filename);
        const stat = fs.statSync(name);
        if (stat.isDirectory()) {
          // Make sure the directory has keys file
          const wallet_file = path.join(name, filename);
          const key_file = wallet_file + ".keys";

          // If we have them then it is an old gui wallet
          if (fs.existsSync(key_file)) {
            wallets.directories.push(filename);
          }
          return;
        }

        // Exclude all files without a keys extension
        if (path.extname(filename) !== ".keys") return;

        const wallet_name = path.parse(filename).name;
        if (!wallet_name) return;

        // Last time the wallet was used: the wallet cache file is rewritten
        // whenever the wallet is saved/closed, so its mtime is a good proxy.
        let last_opened = null;
        try {
          const cache_stat = fs.statSync(
            path.join(this.wallet_dir, wallet_name)
          );
          last_opened = cache_stat.mtimeMs;
        } catch (e) {
          last_opened = fs.statSync(name).mtimeMs;
        }

        let wallet_data = {
          name: wallet_name,
          address: null,
          password_protected: null,
          last_opened
        };

        if (
          fs.existsSync(path.join(this.wallet_dir, wallet_name + ".meta.json"))
        ) {
          let meta = fs.readFileSync(
            path.join(this.wallet_dir, wallet_name + ".meta.json"),
            "utf8"
          );
          if (meta) {
            meta = JSON.parse(meta);
            wallet_data.address = meta.address;
            wallet_data.password_protected = meta.password_protected;
          }
        } else if (
          fs.existsSync(
            path.join(this.wallet_dir, wallet_name + ".address.txt")
          )
        ) {
          let address = fs.readFileSync(
            path.join(this.wallet_dir, wallet_name + ".address.txt"),
            "utf8"
          );
          if (address) {
            wallet_data.address = address;
          }
        }

        wallets.list.push(wallet_data);
      } catch (e) {
        // Something went wrong
      }
    });

    // Check for legacy wallet files
    if (legacy) {
      wallets.legacy = [];
      let legacy_paths = [];
      if (os.platform() == "win32") {
        legacy_paths = ["C:\\ProgramData\\Beldex"];
      } else {
        legacy_paths = [path.join(os.homedir(), "Beldex")];
      }
      for (var i = 0; i < legacy_paths.length; i++) {
        try {
          let legacy_config_path = path.join(
            legacy_paths[i],
            "config",
            "wallet_info.json"
          );
          if (this.net_type === "test") {
            legacy_config_path = path.join(
              legacy_paths[i],
              "testnet",
              "config",
              "wallet_info.json"
            );
          }
          if (!fs.existsSync(legacy_config_path)) {
            continue;
          }

          let legacy_config = JSON.parse(
            fs.readFileSync(legacy_config_path, "utf8")
          );
          let legacy_wallet_path = legacy_config.wallet_filepath;
          if (!fs.existsSync(legacy_wallet_path)) {
            continue;
          }

          let legacy_address = "";
          if (fs.existsSync(legacy_wallet_path + ".address.txt")) {
            legacy_address = fs.readFileSync(
              legacy_wallet_path + ".address.txt",
              "utf8"
            );
          }
          wallets.legacy.push({
            path: legacy_wallet_path,
            address: legacy_address
          });
        } catch (e) {
          // Something went wrong
        }
      }
    }

    this.sendGateway("wallet_list", wallets);
  }

  changeWalletPassword(old_password, new_password) {
    this.derivePasswordHash(old_password, (err, password_hash) => {
      if (err) {
        this.sendGateway("show_notification", {
          type: "negative",
          i18n: "notification.errors.internalError",
          timeout: 2000
        });
        return;
      }
      if (!this.isValidPasswordHash(password_hash)) {
        this.sendGateway("show_notification", {
          type: "negative",
          i18n: "notification.errors.invalidOldPassword",
          timeout: 2000
        });
        return;
      }

      this.sendRPC("change_wallet_password", {
        old_password,
        new_password
      }).then(data => {
        if (data.hasOwnProperty("error") || !data.hasOwnProperty("result")) {
          this.sendGateway("show_notification", {
            type: "negative",
            i18n: "notification.errors.changingPassword",
            timeout: 2000
          });
          return;
        }

        // store hash of the password so we can check against it later when requesting private keys, or for sending txs
        this.wallet_state.password_hash = this.derivePasswordHashSync(
          new_password
        ).toString("hex");

        this.sendGateway("show_notification", {
          i18n: "notification.positive.passwordUpdated",
          timeout: 2000
        });
      });
    });
  }

  deleteWallet(password) {
    this.derivePasswordHash(password, (err, password_hash) => {
      if (err) {
        this.sendGateway("show_notification", {
          type: "negative",
          i18n: "notification.errors.internalError",
          timeout: 2000
        });
        return;
      }
      if (!this.isValidPasswordHash(password_hash)) {
        this.sendGateway("show_notification", {
          type: "negative",
          i18n: "notification.errors.invalidPassword",
          timeout: 2000
        });
        return;
      }

      this.sendGateway("show_loading", {
        i18n: "dialog.deleteWallet.deleting"
      });

      let wallet_path = path.join(this.wallet_dir, this.wallet_state.name);
      this.closeWallet().then(() => {
        try {
          if (fs.existsSync(wallet_path + ".keys"))
            fs.unlinkSync(wallet_path + ".keys");
          if (fs.existsSync(wallet_path + ".address.txt"))
            fs.unlinkSync(wallet_path + ".address.txt");
          if (fs.existsSync(wallet_path)) fs.unlinkSync(wallet_path);
        } catch (e) {
          console.warn(`Failed to delete wallet files: ${e}`);
        }

        this.listWallets();
        this.sendGateway("hide_loading");
        this.sendGateway("return_to_wallet_select");
      });
    });
  }

  async saveWallet() {
    await this.sendRPC("store");
  }

  async closeWallet() {
    this.newWalletSecretsToken = null;
    clearInterval(this.heartbeat);
    clearInterval(this.lnsHeartbeat);
    clearTimeout(this.heartbeatRetryTimeout);
    this.wallet_state = {
      open: false,
      name: "",
      password_hash: null,
      balance: null,
      unlocked_balance: null,
      bnsRecords: []
    };
    this.seenIncomingTxids = new Set();
    this.seenIncomingTxidsInitialized = false;
    this.clearPaymentNotificationBadge();

    this.purchasedNames = {};

    await this.saveWallet();
    await this.sendRPC("close_wallet");
  }

  sendGateway(method, data) {
    // if wallet is closed, do not send any wallet data to gateway
    // this is for the case that we close the wallet at the same
    // after another action has started, but before it has finished
    if (!this.wallet_state.open && method == "set_wallet_data") {
      return;
    }
    this.backend.send(method, data);
  }

  sendRPC(method, params = {}, timeout = 0) {
    let id = this.id++;
    const url = `${this.protocol}${this.hostname}:${this.port}/json_rpc`;
    let payload = {
      jsonrpc: "2.0",
      id: `${id}`,
      method: method
    };
    if (Object.keys(params).length !== 0) {
      payload.params = params;
    }

    let options = {
      url,
      method: "POST",
      data: payload,
      auth: {
        username: this.auth[0],
        password: this.auth[1]
      },
      httpAgent: this.agent
    };
    if (timeout > 0) {
      options.timeout = timeout;
    }

    return this.queue.add(() => {
      return axios(options)
        .then(({ data: response }) => {
          if (response.hasOwnProperty("error")) {
            return {
              method: method,
              params: params,
              error: response.error
            };
          }
          return {
            method: method,
            params: params,
            result: response.result
          };
        })
        .catch(error => {
          return {
            method: method,
            params: params,
            error: {
              code: -1,
              message: "Cannot connect to wallet-rpc",
              i18n: "notification.errors.cannotConnectWalletRpc",
              cause: error.cause || error
            }
          };
        });
    });
  }

  getRPC(parameter, params = {}) {
    return this.sendRPC(`get_${parameter}`, params);
  }

  async quit() {
    clearStartTimers(this);
    // In remote mode this ends any running scan, so the store in
    // closeWallet() below is answered instead of timing out (see
    // daemon-relay.js). Local modes get the same effect from beldexd being
    // stopped in parallel by backend.quit().
    this.closeDaemonRelay();
    if (!this.walletRPCProcess) {
      return;
    }

    let terminated = false;
    const beginTermination = () => {
      if (terminated) {
        return Promise.resolve();
      }
      terminated = true;

      const signal = this.isRPCSyncing ? "SIGKILL" : "SIGTERM";
      return terminateProcess(
        this.walletRPCProcess,
        signal,
        WALLET_RPC_FORCE_KILL_TIMEOUT_MS
      ).then(() => {
        this.agent.destroy();
      });
    };

    // Try a graceful close first; force-terminate either once that
    // settles or after WALLET_RPC_CLOSE_TIMEOUT_MS, whichever comes
    // first - beginTermination() is single-fire so only one of the two
    // actually sends a signal.
    const closeTimeout = setTimeout(
      beginTermination,
      WALLET_RPC_CLOSE_TIMEOUT_MS
    );

    const closeRequest = this.wallet_state.open
      ? this.closeWallet()
      : Promise.resolve();

    return closeRequest
      .catch(() => {
        // If wallet-rpc is unresponsive we still terminate the process below.
      })
      .then(() => {
        clearTimeout(closeTimeout);
        return beginTermination();
      });
  }
}
