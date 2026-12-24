import { Daemon } from "./daemon";
import { WalletRPC } from "./wallet-rpc";
const { Swap } = require("./swap");
import { SCEE } from "./SCEE-Node";
import { errorTextFields } from "./process-supervisor";
import { t, setLocale } from "../i18n";
import { dialog } from "electron";
import semver from "semver";
import axios from "axios";
import { version } from "../../../package.json";
const bunyan = require("bunyan");

const WebSocket = require("ws");
const electron = require("electron");
const os = require("os");
const { execFileSync } = require("child_process");
const fs = require("fs-extra");
const upath = require("upath");
const path = require("path");
import objectAssignDeep from "object-assign-deep";

const { ipcMain: ipc, safeStorage } = electron;

const LOG_LEVELS = ["fatal", "error", "warn", "info", "debug", "trace"];
const CONFIG_ENVELOPE_VERSION = 1;
const CONFIG_ENCRYPTION_SCHEME = "electron-safe-storage";
const REMOTE_NODE_RETRY_ATTEMPTS = 3;
const REMOTE_NODE_RETRY_DELAY_MS = 2000;
const REDACTED_LOG_VALUE = "[REDACTED]";
const REDACT_LOG_KEY_PATTERN = /(password|seed|mnemonic|secret|spend[_-]?key|view[_-]?key|private[_-]?key|auth|token)/i;
const REDACT_LOG_STRING_PATTERNS = [
  /(["']?(?:password|seed|mnemonic|secret|spend[_-]?key|view[_-]?key|private[_-]?key|auth|token)["']?\s*:\s*["'])([^"']*)(["'])/gi,
  /((?:password|seed|mnemonic|secret|spend[_-]?key|view[_-]?key|private[_-]?key|auth|token)\s*[=:]\s*)(\S+)/gi
];

function redactLogString(value) {
  return REDACT_LOG_STRING_PATTERNS.reduce(
    (result, pattern) =>
      result.replace(pattern, (match, prefix, secret, suffix = "") => {
        return `${prefix}${REDACTED_LOG_VALUE}${suffix}`;
      }),
    value
  );
}

function redactLogValue(value, parentKey = "", seen = new WeakSet()) {
  if (REDACT_LOG_KEY_PATTERN.test(parentKey)) {
    return REDACTED_LOG_VALUE;
  }

  if (typeof value === "string") {
    return redactLogString(value);
  }

  if (value instanceof Error) {
    return {
      name: value.name,
      message: redactLogString(value.message || ""),
      stack: redactLogString(value.stack || "")
    };
  }

  if (Array.isArray(value)) {
    return value.map(item => redactLogValue(item, "", seen));
  }

  if (value && typeof value === "object") {
    if (seen.has(value)) {
      return "[Circular]";
    }

    seen.add(value);
    return Object.keys(value).reduce((result, key) => {
      result[key] = redactLogValue(value[key], key, seen);
      return result;
    }, {});
  }

  return value;
}

function redactLogArgs(args) {
  return args.map(arg => redactLogValue(arg));
}

export class Backend {
  constructor(mainWindow) {
    this.mainWindow = mainWindow;
    this.daemon = null;
    this.walletd = null;
    this.swap = null;
    this.wss = null;
    this.token = null;
    this.config_dir = null;
    this.wallet_dir = null;
    this.config_file = null;
    this.config_data = {};
    this.scee = new SCEE();
    this.log = null;
  }

  isConfigEncryptionAvailable() {
    return (
      safeStorage &&
      typeof safeStorage.isEncryptionAvailable === "function" &&
      safeStorage.isEncryptionAvailable()
    );
  }

  serializeConfig(configData) {
    const plaintext = JSON.stringify(configData, null, 4);
    if (!this.isConfigEncryptionAvailable()) {
      return plaintext;
    }

    const encrypted = safeStorage.encryptString(plaintext);
    return JSON.stringify(
      {
        version: CONFIG_ENVELOPE_VERSION,
        encryption: CONFIG_ENCRYPTION_SCHEME,
        payload: encrypted.toString("base64")
      },
      null,
      2
    );
  }

  deserializeConfig(rawConfig) {
    const parsed = JSON.parse(rawConfig);
    if (
      parsed &&
      parsed.version === CONFIG_ENVELOPE_VERSION &&
      parsed.encryption === CONFIG_ENCRYPTION_SCHEME &&
      typeof parsed.payload === "string"
    ) {
      if (!this.isConfigEncryptionAvailable()) {
        throw new Error("Encrypted config cannot be decrypted on this system");
      }

      const decrypted = safeStorage.decryptString(
        Buffer.from(parsed.payload, "base64")
      );
      return JSON.parse(decrypted);
    }

    return parsed;
  }

  writeConfig(callback = () => {}) {
    let serialized;
    try {
      serialized = this.serializeConfig(this.config_data);
    } catch (error) {
      callback(error);
      return;
    }

    fs.writeFile(this.config_file, serialized, "utf8", callback);
  }

  // Builds a shallow copy of config_data with one net_type's daemon.type
  // overridden. Used when a runtime fallback (remote unreachable, local
  // daemon failed to start, binary missing, etc.) needs to change how the
  // app behaves *this session* without mutating the user's saved
  // preference - so `pending_config` (what the Settings screen shows and
  // echoes back on save) never picks up a session-only downgrade.
  buildConfigWithDaemonType(net_type, type) {
    return {
      ...this.config_data,
      daemons: {
        ...this.config_data.daemons,
        [net_type]: {
          ...this.config_data.daemons[net_type],
          type
        }
      }
    };
  }

  // Starts the wallet RPC once the daemon (local or remote) is up, and
  // brings the app to "ready". The primary startup path and the
  // local_remote-failed-over-to-remote fallback both need this exact
  // sequence; they used to each hand-roll their own copy and had already
  // drifted apart (the fallback's copy was missing the killProcess() call
  // on a wallet-start failure). One shared implementation now backs both.
  finishDaemonStartup() {
    this.send("set_app_data", {
      status: {
        code: 6 // Starting wallet
      }
    });

    return this.walletd
      .start(this.config_data)
      .then(() => {
        this.send("set_app_data", {
          status: {
            code: 7 // Reading wallet list
          }
        });

        this.walletd.listWallets(true);

        this.send("set_app_data", {
          status: {
            code: 0 // Ready
          }
        });
      })
      .catch(error => {
        this.daemon.killProcess();
        this.send("show_notification", {
          type: "negative",
          ...errorTextFields(error),
          timeout: 3000
        });
        this.send("set_app_data", {
          status: {
            code: -1 // Return to config screen
          }
        });
      });
  }
  wait(ms) {
    return new Promise(resolve => {
      setTimeout(resolve, ms);
    });
  }
  async checkRemoteWithRetry(daemonConfig) {
    let lastResult = {};

    for (let attempt = 1; attempt <= REMOTE_NODE_RETRY_ATTEMPTS; attempt += 1) {
      lastResult = await this.daemon.checkRemote(daemonConfig);
      if (!lastResult.error) {
        return lastResult;
      }

      // checkRemote() resolves without an error for daemonConfig.type ===
      // "local" (it never hits the network for a local daemon), so that
      // case is already handled by the !lastResult.error return above -
      // this only needs to stop the retry loop on the final attempt.
      if (attempt === REMOTE_NODE_RETRY_ATTEMPTS) {
        return lastResult;
      }

      // Each attempt's RPC can take up to 20s, so a fully unreachable
      // remote node otherwise leaves the user on "Starting daemon" with
      // no feedback for ~64s before the first error appears. Let them
      // know we're still trying between attempts.
      this.send("show_notification", {
        type: "warning",
        timeout: REMOTE_NODE_RETRY_DELAY_MS,
        i18n: [
          "notification.warnings.retryingRemoteNode",
          { attempt, total: REMOTE_NODE_RETRY_ATTEMPTS }
        ]
      });

      await this.wait(REMOTE_NODE_RETRY_DELAY_MS);
    }

    return lastResult;
  }

  init(config) {
    let configDir;
    let legacyBeldexConfigDir;
    if (os.platform() === "win32") {
      configDir = "C:\\ProgramData\\beldex";
      legacyBeldexConfigDir = "C:\\ProgramData\\beldex\\";
      this.wallet_dir = `${os.homedir()}\\Documents\\Beldex`;
    } else {
      configDir = upath.join(os.homedir(), ".beldex");
      legacyBeldexConfigDir = upath.join(os.homedir(), ".beldex/");
      this.wallet_dir = upath.join(os.homedir(), "Beldex");
    }

    // if the user has used beldex before, just keep the same stuff
    if (fs.existsSync(legacyBeldexConfigDir)) {
      this.config_dir = legacyBeldexConfigDir;
    } else {
      // create the new, Beldex location
      this.config_dir = configDir;
      if (!fs.existsSync(configDir)) {
        fs.mkdirpSync(configDir);
      }
    }

    if (!fs.existsSync(upath.join(this.config_dir, "gui"))) {
      fs.mkdirpSync(upath.join(this.config_dir, "gui"));
    }

    this.config_file = upath.join(this.config_dir, "gui", "config.json");

    const daemon = {
      type: "remote",
      p2p_bind_ip: "0.0.0.0",
      p2p_bind_port: 19090,
      rpc_bind_ip: "127.0.0.1",
      rpc_bind_port: 19091,
      zmq_rpc_bind_ip: "127.0.0.1",
      out_peers: -1,
      in_peers: -1,
      limit_rate_up: -1,
      limit_rate_down: -1,
      log_level: 0
    };

    const daemons = {
      mainnet: {
        ...daemon,
        remote_host: "mainnet.beldex.io",
        remote_port: 29095
      },
      stagenet: {
        ...daemon,
        type: "local",
        p2p_bind_port: 29090,
        rpc_bind_port: 29091
      },
      testnet: {
        ...daemon,
        type: "local",
        p2p_bind_port: 39090,
        rpc_bind_port: 39091
      }
    };

    // Default values
    this.defaults = {
      daemons: objectAssignDeep({}, daemons),
      app: {
        data_dir: this.config_dir,
        wallet_data_dir: this.wallet_dir,
        ws_bind_port: 12313,
        net_type: "mainnet"
      },
      wallet: {
        rpc_bind_port: 29095,
        log_level: 0
      }
    };

    this.config_data = {
      // Copy all the properties of defaults
      ...objectAssignDeep({}, this.defaults),
      appearance: {
        theme: "dark"
      }
    };

    this.remotes = [
      {
        host: "mainnet.beldex.io",
        port: "29095"
      },
      {
        host: "publicnode1.rpcnode.stream",
        port: "29095"
      },
      {
        host: "publicnode2.rpcnode.stream",
        port: "29095"
      },
      {
        host: "publicnode3.rpcnode.stream",
        port: "29095"
      },
      {
        host: "publicnode4.rpcnode.stream",
        port: "29095"
      },
      {
        host: "publicnode5.rpcnode.stream",
        port: "29095"
      }
    ];

    this.token = config.token;

    this.wss = new WebSocket.Server({
      host: "127.0.0.1",
      port: config.port,
      // Local, token-authenticated loopback channel only - not reachable
      // over the network. 1MB was too tight for legitimate traffic: CSV
      // exports (txhistory.vue / swapTxnHistory.vue, up to ~100k rows) can
      // exceed 1MB of JSON+encrypted+base64 payload and would silently fail
      // to send. 50MB comfortably covers that while still being a bounded cap.
      maxPayload: 50 * 1024 * 1024,
      // Binding to 127.0.0.1 keeps LAN peers out, but any page open in a
      // normal browser on this same machine can still try
      // ws://127.0.0.1:<port> - WebSocket handshakes aren't subject to
      // CORS. Real cross-origin pages always send an Origin header
      // identifying themselves; this app's own renderer either sends none
      // (common for a file:// page) or one of the origins below. Reject
      // only when an Origin header IS present and doesn't match, so this
      // never has a chance of blocking the app's own connection.
      verifyClient: (info, callback) => {
        const origin = info.req.headers.origin;
        if (!origin) {
          callback(true);
          return;
        }
        const allowedOrigins = ["file://", "null"];
        try {
          if (process.env.APP_URL) {
            allowedOrigins.push(new URL(process.env.APP_URL).origin);
          }
        } catch (err) {
          // Malformed/unset APP_URL - fall back to the static allowlist.
        }
        const allowed = allowedOrigins.includes(origin);
        if (!allowed) {
          console.error(
            "[Backend] Rejected WebSocket connection from unexpected origin:",
            origin
          );
        }
        callback(allowed, 403, "Forbidden");
      }
    });

    this.wss.on("connection", ws => {
      ws.on("message", data => this.receive(data));
    });
  }

  send(event, data = {}) {
    let message = {
      event,
      data
    };
    let encrypted_data = this.scee.encryptString(
      JSON.stringify(message),
      this.token
    );
    this.wss.clients.forEach(function each(client) {
      if (client.readyState === WebSocket.OPEN) {
        client.send(encrypted_data);
      }
    });
  }

  receive(data) {
    let decrypted_data = JSON.parse(this.scee.decryptString(data, this.token));
    // route incoming request to either the daemon, wallet, or here
    switch (decrypted_data.module) {
      case "core":
        this.handle(decrypted_data);
        break;
      case "daemon":
        if (this.daemon) {
          this.daemon.handle(decrypted_data);
        }
        break;
      case "wallet":
        if (this.walletd) {
          this.walletd.handle(decrypted_data);
        }
        break;
      case "swap":
        if (this.swap) {
          this.swap.handle(decrypted_data);
        }
        break;
    }
  }

  handle(data) {
    // Guard against a token-holding caller sending {module:"core", method:...}
    // with no "data" at all - several cases below (open_explorer among them)
    // dereference params fields directly and would throw uncaught otherwise.
    let params = data.data || {};

    // check if config has changed
    let config_changed = false;

    switch (data.method) {
      case "set_language":
        setLocale(params.lang);
        this.send("set_language", { lang: params.lang });
        break;
      case "quick_save_config":
        // save only partial config settings
        Object.keys(params).map(key => {
          this.config_data[key] = Object.assign(
            this.config_data[key],
            params[key]
          );
        });
        this.writeConfig(() => {
          this.send("set_app_data", {
            config: params,
            pending_config: params
          });
        });
        break;
      case "save_config_init":
      case "save_config": {
        if (data.method === "save_config") {
          Object.keys(this.config_data).map(i => {
            if (i == "appearance") return;
            Object.keys(this.config_data[i]).map(j => {
              if (this.config_data[i][j] !== params[i][j]) {
                config_changed = true;
              }
            });
          });
        }

        Object.keys(params).map(key => {
          this.config_data[key] = Object.assign(
            this.config_data[key],
            params[key]
          );
        });

        const validated = Object.keys(this.defaults)
          .filter(k => k in this.config_data)
          .map(k => [
            k,
            this.validate_values(this.config_data[k], this.defaults[k])
          ])
          .reduce((map, obj) => {
            map[obj[0]] = obj[1];
            return map;
          }, {});

        // Validate daemon data
        this.config_data = {
          ...this.config_data,
          ...validated
        };

        this.writeConfig(() => {
          if (data.method == "save_config_init") {
            this.startup();
          } else {
            this.send("set_app_data", {
              config: this.config_data,
              pending_config: this.config_data
            });
            if (config_changed) {
              this.send("settings_changed_reboot");
            }
          }
        });
        break;
      }
      case "init":
        // The renderer passes its saved UI language so native dialogs and
        // notifications from this process use it too.
        setLocale(params.lang);
        this.startup();
        break;

      case "open_explorer": {
        const { net_type } = this.config_data.app;

        let path = null;
        if (params.type === "tx") {
          path = "tx";
        } else if (params.type === "master_node") {
          path = "master_node";
        }

        if (path && /^[0-9a-fA-F]{64}$/.test(params.id)) {
          const baseUrl =
            net_type === "testnet"
              ? "https://testnet.beldex.dev"
              : "https://explorer.beldex.io";
          const url = `${baseUrl}/${path}/`;
          require("electron").shell.openExternal(url + params.id);
        }
        break;
      }

      case "open_url":
        if (this.isSafeExternalUrl(params.url)) {
          require("electron").shell.openExternal(params.url);
        }
        break;

      case "save_csv": {
        if (!params || typeof params.csv !== "string" || !params.csv.trim()) {
          console.error("save_csv error: missing or invalid CSV data");
          this.send("show_notification", {
            type: "negative",
            i18n: [
              "notification.errors.errorSavingItem",
              { item: { i18n: "strings.csvReport" } }
            ],
            timeout: 2000
          });
          break;
        }
        const defaultFilename = upath.basename(
          params.defaultFilename || "beldex_wallet_report.csv"
        );
        dialog
          .showSaveDialog(this.mainWindow, {
            title: t("dialog.saveCsvReport.title"),
            defaultPath: path.join(os.homedir(), defaultFilename),
            filters: [
              {
                name: t("dialog.saveCsvReport.filterName"),
                extensions: ["csv"]
              }
            ]
          })
          .then(result => {
            if (!result.canceled && result.filePath) {
              fs.writeFile(result.filePath, params.csv, "utf8", err => {
                if (err) {
                  this.send("show_notification", {
                    type: "negative",
                    i18n: [
                      "notification.errors.errorSavingItem",
                      { item: { i18n: "strings.csvReport" } }
                    ],
                    timeout: 2000
                  });
                } else {
                  this.send("show_notification", {
                    i18n: [
                      "notification.positive.itemSaved",
                      {
                        item: { i18n: "strings.csvReport" },
                        filename: result.filePath
                      }
                    ],
                    timeout: 2000
                  });
                }
              });
            }
          })
          .catch(err => {
            console.error("save_csv error:", err);

            this.send("show_notification", {
              type: "negative",
              i18n: ["notification.errors.errorSavingItem", { item: err }],
              timeout: 2000
            });
          });
        break;
      }

      case "save_png": {
        dialog
          .showSaveDialog(this.mainWindow, {
            // params.type is an untranslated label from the renderer, so it
            // only picks the title and is never shown itself.
            title:
              params.type === "QR Code"
                ? t("menuItems.saveQR")
                : t("dialog.savePng.title"),
            filters: [{ name: "PNG", extensions: ["png"] }],
            defaultPath: os.homedir()
          })
          .then(result => {
            if (!result.canceled && result.filePath) {
              const filename = result.filePath;
              let base64Data = params.img.replace(
                /^data:image\/png;base64,/,
                ""
              );
              let binaryData = Buffer.from(base64Data, "base64").toString(
                "binary"
              );
              fs.writeFile(filename, binaryData, "binary", err => {
                if (err) {
                  this.send("show_notification", {
                    type: "negative",
                    i18n: [
                      "notification.errors.errorSavingItem",
                      { item: params.type }
                    ],
                    timeout: 2000
                  });
                } else {
                  this.send("show_notification", {
                    i18n: [
                      "notification.positive.itemSaved",
                      { item: params.type, filename }
                    ],
                    timeout: 2000
                  });
                }
              });
            }
          })
          .catch(err => {
            console.error("save_png error:", err);
          });
        break;
      }

      default:
        break;
    }
  }
  // if the version is a whole minor version out of date (hardfork out of date)
  // set update required to true
  async checkVersion() {
    try {
      const { data } = await axios.get(
        "https://api.github.com/repos/Beldex-Coin/beldex-electron-gui-wallet/releases/latest"
      );
      // remove the 'v' from front of the version
      const latestVersion = data.tag_name.substring(1);
      // can return "major", "minor", "patch"
      const vSizeDiff = semver.diff(version, latestVersion);
      const updateAvailable = semver.ltr(version, latestVersion);
      const majorOrMinor = vSizeDiff === "major" || vSizeDiff == "minor";
      const updateRequired = updateAvailable && majorOrMinor;
      this.send("set_update_required", updateRequired);
    } catch (e) {
      this.send("set_updated_required", false);
    }
  }

  initLogger(logPath) {
    let log = bunyan.createLogger({
      name: "log",
      streams: [
        {
          type: "rotating-file",
          path: upath.join(logPath, "electron.log"),
          period: "1d", // daily rotation
          count: 4 // keep 4 days of logs
        }
      ]
    });

    LOG_LEVELS.forEach(level => {
      ipc.on(`log-${level}`, (first, ...rest) => {
        log[level](...redactLogArgs(rest));
      });
    });

    this.log = log;

    process.on("uncaughtException", error => {
      log.error(...redactLogArgs(["Unhandled Error", error]));
    });

    process.on("unhandledRejection", error => {
      log.error(...redactLogArgs(["Unhandled Promise Rejection", error]));
    });
  }

  // Windows' Controlled Folder Access (ransomware protection) blocks
  // unrecognized apps from creating files/folders under Documents and
  // similar protected locations. There's no silent/unattended way around
  // that by design - the only sanctioned path is an elevated (admin)
  // PowerShell call, which itself pops Windows' own UAC consent prompt.
  // This only runs after the user has explicitly agreed via our own dialog.
  requestControlledFolderAccessExemption() {
    if (os.platform() !== "win32") return false;

    const targetPath = process.execPath;
    const scriptPath = path.join(
      os.tmpdir(),
      `beldex-cfa-allow-${Date.now()}.ps1`
    );

    try {
      fs.writeFileSync(
        scriptPath,
        `Add-MpPreference -ControlledFolderAccessAllowedApplications '${targetPath.replace(
          /'/g,
          "''"
        )}'`,
        "utf8"
      );

      execFileSync(
        "powershell.exe",
        [
          "-NoProfile",
          "-Command",
          `Start-Process powershell -Verb RunAs -Wait -WindowStyle Hidden -ArgumentList '-NoProfile -ExecutionPolicy Bypass -File "${scriptPath}"'`
        ],
        { windowsHide: true, timeout: 60000 }
      );

      return true;
    } catch (error) {
      // User declined the UAC prompt, isn't an admin, or the machine's
      // policy blocks this outright (e.g. org-managed Defender settings).
      this.log?.error(
        "Failed to obtain Controlled Folder Access exemption",
        error
      );
      return false;
    } finally {
      try {
        fs.removeSync(scriptPath);
      } catch (cleanupError) {
        // best-effort cleanup only
      }
    }
  }

  startup() {
    this.send("set_app_data", {
      remotes: this.remotes,
      defaults: this.defaults
    });

    this.checkVersion();

    fs.readFile(this.config_file, "utf8", (err, data) => {
      if (err) {
        this.send("set_app_data", {
          status: {
            code: -1 // Config not found
          },
          config: this.config_data,
          pending_config: this.config_data
        });
        return;
      }

      let disk_config_data;
      try {
        disk_config_data = this.deserializeConfig(data);
      } catch (error) {
        this.log?.error("Failed to load config", error);
        this.send("set_app_data", {
          status: {
            code: -1
          },
          config: this.config_data,
          pending_config: this.config_data
        });
        return;
      }

      // semi-shallow object merge
      Object.keys(disk_config_data).map(key => {
        if (!this.config_data.hasOwnProperty(key)) {
          this.config_data[key] = {};
        }
        this.config_data[key] = Object.assign(
          this.config_data[key],
          disk_config_data[key]
        );
      });

      // here we may want to check if config data is valid, if not also send code -1
      // i.e. check ports are integers and > 1024, check that data dir path exists, etc
      const validated = Object.keys(this.defaults)
        .filter(k => k in this.config_data)
        .map(k => [
          k,
          this.validate_values(this.config_data[k], this.defaults[k])
        ])
        .reduce((map, obj) => {
          map[obj[0]] = obj[1];
          return map;
        }, {});

      // Make sure the daemon data is valid
      this.config_data = {
        ...this.config_data,
        ...validated
      };

      // save config file back to file, so updated options are stored on disk
      this.writeConfig(() => {});

      this.send("set_app_data", {
        config: this.config_data,
        pending_config: this.config_data
      });

      // Make the wallet dir
      const { wallet_data_dir, data_dir } = this.config_data.app;
      if (!fs.existsSync(wallet_data_dir)) {
        const tryCreateWalletDir = () => {
          try {
            fs.mkdirpSync(wallet_data_dir);
            return true;
          } catch (error) {
            this.log?.error(
              "Failed to create wallet data directory, retrying",
              error
            );
            try {
              // Retry with Node's own recursive mkdir, in case fs-extra's
              // mkdirpSync hit an edge case it doesn't recover from.
              fs.mkdirSync(wallet_data_dir, { recursive: true });
              return true;
            } catch (retryError) {
              this.log?.error(
                "Failed to create wallet data directory",
                retryError
              );
              return false;
            }
          }
        };

        let created = tryCreateWalletDir();

        // On Windows this almost always means Controlled Folder Access
        // (ransomware protection) is blocking us. Ask the user if we
        // should request Windows' permission before giving up entirely.
        if (!created && os.platform() === "win32") {
          const response = dialog.showMessageBoxSync(this.mainWindow, {
            type: "question",
            buttons: [t("buttons.allowAccess"), t("buttons.notNow")],
            defaultId: 0,
            cancelId: 1,
            title: t("dialog.folderBlocked.title"),
            message: t("dialog.folderBlocked.message"),
            detail: t("dialog.folderBlocked.detail")
          });

          if (response === 0) {
            const elevated = this.requestControlledFolderAccessExemption();
            if (elevated) {
              created = tryCreateWalletDir();
            }
          }
        }

        if (!created) {
          this.send("show_notification", {
            type: "negative",
            i18n: "notification.errors.walletPathCreateFailed",
            timeout: 3000
          });

          // Go back to config
          this.send("set_app_data", {
            status: {
              code: -1 // Return to config screen
            }
          });
          return;
        }
      }

      // Check to see if data and wallet directories exist
      const dirs_to_check = [
        {
          path: data_dir,
          error: "notification.errors.dataPathNotFound"
        },
        {
          path: wallet_data_dir,
          error: "notification.errors.walletPathNotFound"
        }
      ];

      for (const dir of dirs_to_check) {
        // Check to see if dir exists
        if (!fs.existsSync(dir.path)) {
          this.send("show_notification", {
            type: "negative",
            i18n: dir.error,
            timeout: 2000
          });

          // Go back to config
          this.send("set_app_data", {
            status: {
              code: -1 // Return to config screen
            }
          });
          return;
        }
      }

      const { net_type } = this.config_data.app;

      const dirs = {
        mainnet: this.config_data.app.data_dir,
        stagenet: upath.join(this.config_data.app.data_dir, "stagenet"),
        testnet: upath.join(this.config_data.app.data_dir, "testnet")
      };

      // Make sure we have the directories we need
      const net_dir = dirs[net_type];
      if (!fs.existsSync(net_dir)) {
        fs.mkdirpSync(net_dir);
      }

      const log_dir = upath.join(net_dir, "logs");
      if (!fs.existsSync(log_dir)) {
        fs.mkdirpSync(log_dir);
      }

      this.initLogger(log_dir);

      this.daemon = new Daemon(this);
      this.walletd = new WalletRPC(this);
      this.swap = new Swap(this);

      this.send("set_app_data", {
        status: {
          code: 3 // Starting daemon
        }
      });

      // Make sure the remote node provided is accessible
      const config_daemon = this.config_data.daemons[net_type];
      this.checkRemoteWithRetry(config_daemon).then(data => {
        if (data.error) {
          // If we can default to local then we do so, otherwise we tell the user  to re-set the node
          if (config_daemon.type === "local_remote") {
            const preservedDaemonType = config_daemon.type;
            this.config_data.daemons[net_type].type = "local";
            this.send("set_app_data", {
              config: this.config_data,
              pending_config: this.buildConfigWithDaemonType(
                net_type,
                preservedDaemonType
              )
            });
            this.send("show_notification", {
              type: "warning",
              textColor: "black",
              i18n: "notification.warnings.usingLocalNode",
              timeout: 2000
            });
          } else {
            this.send("show_notification", {
              type: "negative",
              i18n: "notification.errors.cannotAccessRemoteNode",
              timeout: 2000
            });

            // Go back to config
            this.send("set_app_data", {
              status: {
                code: -1 // Return to config screen
              }
            });
            return;
          }
        }

        // If we got a net type back then check if ours match
        if (data.net_type && data.net_type !== net_type) {
          this.send("show_notification", {
            type: "negative",
            i18n: "notification.errors.differentNetType",
            timeout: 2000
          });

          // Go back to config
          this.send("set_app_data", {
            status: {
              code: -1 // Return to config screen
            }
          });
          return;
        }

        this.daemon
          .checkVersion()
          .then(version => {
            if (version) {
              this.send("set_app_data", {
                status: {
                  code: 4,
                  message: version
                }
              });
            } else {
              // daemon not found, probably removed by AV, set to remote node
              const preservedDaemonType = this.config_data.daemons[net_type]
                .type;
              this.config_data.daemons[net_type].type = "remote";
              this.send("set_app_data", {
                status: {
                  code: 5
                },
                config: this.config_data,
                pending_config: this.buildConfigWithDaemonType(
                  net_type,
                  preservedDaemonType
                )
              });
            }

            this.daemon
              .start(this.config_data)
              .then(() => this.finishDaemonStartup())
              .catch(error => {
                if (
                  this.config_data.daemons[net_type].type === "local_remote"
                ) {
                  const preservedDaemonType = this.config_data.daemons[net_type]
                    .type;
                  this.daemon.killProcess();
                  this.config_data.daemons[net_type].type = "remote";
                  this.send("set_app_data", {
                    config: this.config_data,
                    pending_config: this.buildConfigWithDaemonType(
                      net_type,
                      preservedDaemonType
                    )
                  });
                  this.send("show_notification", {
                    type: "warning",
                    textColor: "black",
                    i18n: "notification.warnings.localNodeFailedUsingRemote",
                    timeout: 3000
                  });

                  this.daemon
                    .start(this.config_data)
                    .then(() => this.finishDaemonStartup())
                    .catch(fallbackError => {
                      this.send("show_notification", {
                        type: "negative",
                        ...errorTextFields(fallbackError),
                        timeout: 3000
                      });
                      this.send("set_app_data", {
                        status: {
                          code: -1 // Return to config screen
                        }
                      });
                    });
                  return;
                }
                if (this.config_data.daemons[net_type].type == "remote") {
                  this.send("show_notification", {
                    type: "negative",
                    i18n: "notification.errors.remoteCannotBeReached",
                    timeout: 3000
                  });
                } else {
                  this.send("show_notification", {
                    type: "negative",
                    ...errorTextFields(error),
                    timeout: 3000
                  });
                }
                this.send("set_app_data", {
                  status: {
                    code: -1 // Return to config screen
                  }
                });
              });
            // eslint-disable-next-line
          })
          .catch(() => {
            this.send("set_app_data", {
              status: {
                code: -1 // Return to config screen
              }
            });
          });
      });
    });
  }

  quit() {
    return new Promise(resolve => {
      let process = [];
      if (this.daemon) {
        process.push(this.daemon.quit());
      }
      if (this.walletd) {
        process.push(this.walletd.quit());
      }
      if (this.wss) {
        this.wss.close();
      }
      if (
        this.swap &&
        this.swap.swapTxnHistory &&
        this.swap.swapTxnHistory.dbManager
      ) {
        this.swap.swapTxnHistory.dbManager.close();
      }

      Promise.all(process).then(() => {
        resolve();
      });
    });
  }

  // Replace any invalid value with default values
  validate_values(values, defaults) {
    const isDictionary = v =>
      typeof v === "object" &&
      v !== null &&
      !(v instanceof Array) &&
      !(v instanceof Date);
    const modified = { ...values };

    // Make sure we have valid defaults
    if (!isDictionary(defaults)) return modified;

    for (const key in modified) {
      // Only modify if we have a default
      if (!(key in defaults)) continue;

      const defaultValue = defaults[key];
      const invalidDefault =
        defaultValue === null ||
        defaultValue === undefined ||
        Number.isNaN(defaultValue);
      if (invalidDefault) continue;

      const value = modified[key];

      // If we have a object then recurse through it
      if (isDictionary(value)) {
        modified[key] = this.validate_values(value, defaultValue);
      } else {
        // Check if we need to replace the value
        const isValidValue = !(
          value === undefined ||
          value === null ||
          value === "" ||
          Number.isNaN(value)
        );
        if (isValidValue) continue;

        // Otherwise set the default value
        modified[key] = defaultValue;
      }
    }
    return modified;
  }

  isSafeExternalUrl(url) {
    try {
      const parsedUrl = new URL(url);
      return parsedUrl.protocol === "https:";
    } catch (error) {
      return false;
    }
  }
}
