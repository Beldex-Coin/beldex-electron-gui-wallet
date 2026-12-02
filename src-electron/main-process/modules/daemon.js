import child_process from "child_process";

import axios from "axios";
const queue = require("promise-queue");
const http = require("http");
const fs = require("fs");
const path = require("upath");
const portscanner = require("portscanner");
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

const LOCAL_DAEMON_START_TIMEOUT_MS =
  process.platform === "win32" ? 120000 : 45000;
// Safety ceiling only: a first-time or long-idle local daemon can spend many
// minutes replaying already-downloaded blocks into the master-node/BNS
// indexes before RPC responds. LOCAL_DAEMON_START_TIMEOUT_MS is treated as a
// liveness re-check interval while the process is alive, not a hard failure.
const LOCAL_DAEMON_HARD_TIMEOUT_MS = 10 * 60 * 1000;
// How long a local_remote daemon may keep failing get_info (bootstrap node
// slow or unreachable) during startup before we give up and use remote.
const LOCAL_DAEMON_BOOTSTRAP_GRACE_MS = 60 * 1000;
const KILL_PROCESS_FORCE_TIMEOUT_MS = 10000;
// Was a bare `20000` inline in quit() - named for clarity. Kept distinct
// from KILL_PROCESS_FORCE_TIMEOUT_MS (10s) rather than unified, since
// that's a real behavior difference between the two call paths, not
// just duplication, and changing either value wasn't asked for here.
const DAEMON_QUIT_FORCE_KILL_TIMEOUT_MS = 20000;

export class Daemon {
  constructor(backend) {
    this.backend = backend;
    this.heartbeat = null;
    this.heartbeat_slow = null;
    this.id = 0;
    this.net_type = "mainnet";
    this.local = false; // do we have a local daemon ?

    this.agent = new http.Agent({ keepAlive: true, maxSockets: 100 });
    this.queue = new queue(1, Infinity);

    // Settings for timestamp to height conversion
    // These are initial values used to calculate the height
    this.PIVOT_BLOCK_HEIGHT = 119681;
    this.PIVOT_BLOCK_TIMESTAMP = 1539676273;
    this.PIVOT_BLOCK_TIME = 120;
    this.stdoutTail = [];
    this.stderrTail = [];
    this.startupPoll = null;
    this.startupTimeout = null;
  }

  checkVersion() {
    return new Promise(resolve => {
      if (process.platform === "win32") {
        let oxend_path = path.join(__ryo_bin, "beldexd.exe");
        if (!fs.existsSync(oxend_path)) {
          resolve(false);
        }
        child_process.execFile(oxend_path, ["--version"], (error, stdout) => {
          if (error) {
            resolve(false);
          }
          resolve(stdout);
        });
      } else {
        let oxend_path = path.join(__ryo_bin, "beldexd");
        if (!fs.existsSync(oxend_path)) {
          resolve(false);
        }
        child_process.execFile(
          oxend_path,
          ["--version"],
          { detached: true },
          (error, stdout) => {
            if (error) {
              resolve(false);
            }
            resolve(stdout);
          }
        );
      }
    });
  }

  checkRemote(daemon) {
    if (daemon && daemon.type === "local") {
      return Promise.resolve({});
    }

    return this.sendRPC(
      "get_info",
      {},
      {
        protocol: "http://",
        hostname: daemon.remote_host,
        port: daemon.remote_port,
        timeout: 20000
      }
    ).then(data => {
      if (data.error) return { error: data.error };
      return {
        net_type: data.result.nettype
      };
    });
  }

  start(options) {
    const { net_type } = options.app;
    const daemon = options.daemons[net_type];
    if (daemon.type === "remote") {
      this.local = false;

      // save this info for later RPC calls
      this.protocol = "http://";
      this.hostname = daemon.remote_host;
      this.port = daemon.remote_port;

      return new Promise((resolve, reject) => {
        // Set a 20 second timeout on get_info incase the node is unresponsive
        this.sendRPC("get_info", {}, { timeout: 20000 }).then(data => {
          if (!data.hasOwnProperty("error")) {
            this.startHeartbeat();
            resolve();
          } else {
            reject(
              localizedError(
                formatRPCError(
                  data.error,
                  "Could not connect to remote daemon"
                ),
                rpcErrorI18n(
                  data.error,
                  "notification.errors.daemonRemoteConnectFailed"
                )
              )
            );
          }
        });
      });
    }
    return new Promise((resolve, reject) => {
      this.local = true;
      this.stdoutTail = [];
      this.stderrTail = [];
      const args = [
        "--data-dir",
        options.app.data_dir,
        "--p2p-bind-ip",
        daemon.p2p_bind_ip,
        "--p2p-bind-port",
        daemon.p2p_bind_port,
        "--rpc-bind-ip",
        daemon.rpc_bind_ip,
        "--rpc-bind-port",
        daemon.rpc_bind_port,
        "--zmq-rpc-bind-ip",
        daemon.zmq_rpc_bind_ip,
        "--out-peers",
        daemon.out_peers,
        "--in-peers",
        daemon.in_peers,
        "--limit-rate-up",
        daemon.limit_rate_up,
        "--limit-rate-down",
        daemon.limit_rate_down,
        "--log-level",
        daemon.log_level
      ];

      const dirs = {
        mainnet: options.app.data_dir,
        stagenet: path.join(options.app.data_dir, "stagenet"),
        testnet: path.join(options.app.data_dir, "testnet")
      };

      const { net_type } = options.app;
      this.net_type = net_type;

      if (net_type === "testnet") {
        args.push("--testnet");
      } else if (net_type === "stagenet") {
        args.push("--stagenet");
      }

      args.push("--log-file", path.join(dirs[net_type], "logs", "beldexd.log"));
      if (daemon.rpc_bind_ip !== "127.0.0.1") {
        reject(
          localizedError(
            "Local daemon RPC must bind to 127.0.0.1 only.",
            "notification.errors.daemonBindLocalOnly"
          )
        );
        return;
      }

      // TODO: Check if we need to push this command for staging too
      if (daemon.type === "local_remote" && net_type === "mainnet") {
        args.push(
          "--bootstrap-daemon-address",
          `${daemon.remote_host}:${daemon.remote_port}`
        );
      }

      // save this info for later RPC calls
      this.protocol = "http://";
      this.hostname = daemon.rpc_bind_ip;
      this.port = daemon.rpc_bind_port;

      const p2pHostname =
        daemon.p2p_bind_ip === "0.0.0.0" ? "127.0.0.1" : daemon.p2p_bind_ip;

      Promise.all([
        portscanner.checkPortStatus(this.port, this.hostname),
        portscanner.checkPortStatus(daemon.p2p_bind_port, p2pHostname)
      ])
        .then(([rpcStatus, p2pStatus]) =>
          rpcStatus === "closed" && p2pStatus === "closed" ? "closed" : "open"
        )
        // A failed probe tells us nothing about whether the port is free,
        // so assume the worst rather than spawning a daemon that may race
        // an existing one for the same port.
        .catch(() => "open")
        .then(status => {
          if (status === "closed") {
            let didSettle = false;
            const startedAt = Date.now();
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
            if (process.platform === "win32") {
              this.daemonProcess = child_process.spawn(
                path.join(__ryo_bin, "beldexd.exe"),
                args
              );
            } else {
              this.daemonProcess = child_process.spawn(
                path.join(__ryo_bin, "beldexd"),
                args,
                {
                  detached: true
                }
              );
            }

            this.daemonProcess.stdout.on("data", data => {
              appendProcessOutput(this.stdoutTail, data);
              if (SHOULD_LOG_PROCESS_OUTPUT) {
                process.stdout.write(`Daemon: ${data}`);
              }
            });
            this.daemonProcess.stderr.on("data", data => {
              appendProcessOutput(this.stderrTail, data);
              if (SHOULD_LOG_PROCESS_OUTPUT) {
                process.stderr.write(`Daemon: ${data}`);
              }
            });
            this.daemonProcess.on("error", err => {
              appendProcessOutput(
                this.stderrTail,
                Buffer.from(String(err && err.message ? err.message : err))
              );
              if (SHOULD_LOG_PROCESS_OUTPUT) {
                process.stderr.write(`Daemon: ${err}`);
              }
              finishStart(
                localizedError(
                  getProcessFailureDetails(
                    "Failed to start local daemon",
                    this.stderrTail,
                    this.stdoutTail
                  ),
                  "notification.errors.daemonStartFailed"
                )
              );
            });
            this.daemonProcess.on("close", code => {
              if (SHOULD_LOG_PROCESS_OUTPUT) {
                process.stderr.write(`Daemon: exited with code ${code} \n`);
              }
              this.daemonProcess = null;
              this.agent.destroy();
              if (!didSettle) {
                finishStart(
                  localizedError(
                    getProcessFailureDetails(
                      `Local daemon exited with code ${code}`,
                      this.stderrTail,
                      this.stdoutTail
                    ),
                    ["notification.errors.daemonExited", { code }]
                  )
                );
              }
            });

            // To let caller know when the daemon is ready
            const scheduleStartupTimeout = () => {
              this.startupTimeout = setTimeout(() => {
                if (
                  this.daemonProcess &&
                  Date.now() - startedAt < LOCAL_DAEMON_HARD_TIMEOUT_MS
                ) {
                  // Still alive and within the hard ceiling: likely still
                  // doing initial catch-up work, not actually stuck.
                  scheduleStartupTimeout();
                  return;
                }
                this.killProcess();
                finishStart(
                  localizedError(
                    getProcessFailureDetails(
                      "Timed out while starting local daemon",
                      this.stderrTail,
                      this.stdoutTail
                    ),
                    "notification.errors.daemonStartTimeout"
                  )
                );
              }, LOCAL_DAEMON_START_TIMEOUT_MS);
            };
            scheduleStartupTimeout();

            // With --bootstrap-daemon-address and a node that is behind,
            // beldexd forwards every RPC call to the bootstrap node first, so
            // get_info can time out or fail for a while even though the local
            // daemon is running fine. Keep waiting through that for up to
            // LOCAL_DAEMON_BOOTSTRAP_GRACE_MS instead of killing it.
            let firstBootstrapErrorAt = null;
            let pollInFlight = false;
            this.startupPoll = setInterval(() => {
              if (pollInFlight) {
                return;
              }
              pollInFlight = true;
              this.sendRPC("get_info", {}, { timeout: 5000 }).then(data => {
                pollInFlight = false;
                if (didSettle) {
                  return;
                }
                if (!data.hasOwnProperty("error")) {
                  this.startHeartbeat();
                  finishStart();
                } else {
                  const errorCode = data.error.cause && data.error.cause.code;
                  if (this.daemonProcess && errorCode === "ECONNREFUSED") {
                    // Ignore
                  } else if (
                    this.daemonProcess &&
                    daemon.type === "local_remote" &&
                    (firstBootstrapErrorAt === null ||
                      Date.now() - firstBootstrapErrorAt <
                        LOCAL_DAEMON_BOOTSTRAP_GRACE_MS)
                  ) {
                    if (firstBootstrapErrorAt === null) {
                      firstBootstrapErrorAt = Date.now();
                    }
                  } else {
                    this.killProcess();
                    finishStart(
                      localizedError(
                        getProcessFailureDetails(
                          formatRPCError(
                            data.error,
                            "Could not connect to local daemon"
                          ),
                          this.stderrTail,
                          this.stdoutTail
                        ),
                        rpcErrorI18n(
                          data.error,
                          "notification.errors.daemonLocalConnectFailed"
                        )
                      )
                    );
                  }
                }
              });
            }, START_POLL_INTERVAL_MS);
          } else {
            reject(
              localizedError(`Local daemon port ${this.port} is in use`, [
                "notification.errors.daemonPortInUse",
                { port: this.port }
              ])
            );
          }
        });
    });
  }

  killProcess() {
    clearStartTimers(this);
    if (!this.daemonProcess) {
      return;
    }
    const proc = this.daemonProcess;
    // Cleared before the process has actually exited (SIGTERM is
    // asynchronous and terminateProcess's up-to-10s force-kill window
    // hasn't run yet) so a re-entrant call to killProcess() during that
    // window sees no process and returns immediately above, instead of
    // trying to terminate the same proc twice. Anything else that reads
    // this.daemonProcess to decide "is a daemon running" - the startup
    // poll and the liveness re-check both do - will see null during that
    // same window, which is intentional here but worth knowing about.
    this.daemonProcess = null;
    terminateProcess(proc, "SIGTERM", KILL_PROCESS_FORCE_TIMEOUT_MS);
  }

  handle(data) {
    let params = data.data;
    switch (data.method) {
      case "get_info":
        this.checkRemote({});
        break;
      case "ban_peer":
        this.banPeer(params.host, params.seconds);
        break;

      default:
    }
  }

  banPeer(host, seconds = 3600) {
    if (!seconds) {
      seconds = 3600;
    }

    // Current beldexd takes a flat { host, seconds, ban } and rejects the
    // Monero-style { bans: [...] } wrapper with "Invalid params"; older
    // builds only accept the wrapper, so fall back to it when the request
    // shape is what was rejected. Any other error (bad host, daemon not
    // reachable) would fail the same way in either format, so report that
    // first error instead of retrying and reporting the retry's.
    const flat = { host, seconds, ban: true };
    const legacy = { bans: [flat] };
    const isInvalidParams = error =>
      !!error &&
      (error.code === -32602 || /invalid params/i.test(error.message || ""));

    this.sendRPC("set_bans", flat)
      .then(data =>
        isInvalidParams(data.error) ? this.sendRPC("set_bans", legacy) : data
      )
      .then(data => {
        if (data.hasOwnProperty("error") || !data.hasOwnProperty("result")) {
          this.sendGateway("show_notification", {
            type: "negative",
            i18n: "notification.errors.banningPeer",
            timeout: 2000
          });
          return;
        }

        let end_time = new Date(Date.now() + seconds * 1000).toLocaleString();
        this.sendGateway("show_notification", {
          i18n: ["notification.positive.bannedPeer", { host, time: end_time }],
          timeout: 2000
        });

        // Send updated peer and ban list
        this.heartbeatSlowAction();
      });
  }

  timestampToHeight(timestamp, pivot = null, recursion_limit = null) {
    return new Promise((resolve, reject) => {
      if (timestamp > 999999999999) {
        // We have got a JS ms timestamp, convert
        timestamp = Math.floor(timestamp / 1000);
      }

      pivot = pivot || [this.PIVOT_BLOCK_HEIGHT, this.PIVOT_BLOCK_TIMESTAMP];
      recursion_limit = recursion_limit || 0;

      let diff = Math.floor((timestamp - pivot[1]) / this.PIVOT_BLOCK_TIME);
      let estimated_height = pivot[0] + diff;

      if (estimated_height <= 0) {
        return resolve(0);
      }

      if (recursion_limit > 10) {
        return resolve(pivot[0]);
      }

      this.getRPC("block_header_by_height", {
        height: estimated_height
      })
        .then(data => {
          if (data.hasOwnProperty("error") || !data.hasOwnProperty("result")) {
            if (data.error.code == -2) {
              // Too big height
              this.getRPC("last_block_header")
                .then(data => {
                  if (
                    data.hasOwnProperty("error") ||
                    !data.hasOwnProperty("result")
                  ) {
                    return reject();
                  }

                  // A local node that is still syncing answers with status BUSY
                  // and no block_header. Its chain ends before the requested
                  // date, so use the pivot: a block we already found to be
                  // earlier than the date, which is a safe restore height.
                  if (!data.result.block_header) {
                    return resolve(pivot[0]);
                  }

                  let new_pivot = [
                    data.result.block_header.height,
                    data.result.block_header.timestamp
                  ];

                  // If we are within an hour that is good enough
                  // If for some reason there is a > 1h gap between blocks
                  // the recursion limit will take care of infinite loop
                  if (Math.abs(timestamp - new_pivot[1]) < 3600) {
                    return resolve(new_pivot[0]);
                  }

                  // Continue recursion with new pivot
                  resolve(new_pivot);
                })
                .catch(reject);
              return;
            } else {
              return reject();
            }
          }

          if (!data.result.block_header) {
            return reject();
          }

          let new_pivot = [
            data.result.block_header.height,
            data.result.block_header.timestamp
          ];

          // If we are within an hour that is good enough
          // If for some reason there is a > 1h gap between blocks
          // the recursion limit will take care of infinite loop
          if (Math.abs(timestamp - new_pivot[1]) < 3600) {
            return resolve(new_pivot[0]);
          }

          // Continue recursion with new pivot
          resolve(new_pivot);
        })
        .catch(reject);
    })
      .then(pivot_or_height => {
        return Array.isArray(pivot_or_height)
          ? this.timestampToHeight(
              timestamp,
              pivot_or_height,
              recursion_limit + 1
            )
          : pivot_or_height;
      })
      .catch(() => {
        return false;
      });
  }

  startHeartbeat() {
    clearInterval(this.heartbeat);
    this.heartbeat = setInterval(
      () => {
        this.heartbeatAction();
      },
      this.local ? 5 * 1000 : 30 * 1000
    ); // 5 seconds for local daemon, 30 seconds for remote
    this.heartbeatAction();

    clearInterval(this.heartbeat_slow);
    this.heartbeat_slow = setInterval(() => {
      this.heartbeatSlowAction();
    }, 30 * 1000); // 30 seconds
    this.heartbeatSlowAction();

    clearInterval(this.masterNodeHeartbeat);
    this.masterNodeHeartbeat = setInterval(() => {
      this.updateMasterNodes();
    }, 5 * 60 * 1000); // 5 minutes
    this.updateMasterNodes();
  }

  heartbeatAction() {
    let actions = [];

    // No difference between local and remote heartbeat action for now
    if (this.local) {
      actions = [this.getRPC("info")];
    } else {
      actions = [this.getRPC("info")];
    }

    Promise.all(actions).then(data => {
      let daemon_info = {};
      for (let n of data) {
        if (
          n == undefined ||
          !n.hasOwnProperty("result") ||
          n.result == undefined
        ) {
          continue;
        }
        if (n.method == "get_info") {
          daemon_info.info = n.result;
        }
      }
      this.sendGateway("set_daemon_data", daemon_info);
    });
  }

  heartbeatSlowAction() {
    let actions = [];
    if (this.local) {
      actions = [
        this.getRPC("connections"),
        this.getRPC("bans")
        // this.getRPC("txpool_backlog"),
      ];
    } else {
      actions = [
        // this.getRPC("txpool_backlog"),
      ];
    }

    if (actions.length === 0) return;

    Promise.all(actions).then(data => {
      let daemon_info = {};
      for (let n of data) {
        if (
          n == undefined ||
          !n.hasOwnProperty("result") ||
          n.result == undefined
        ) {
          continue;
        }
        if (
          n.method == "get_connections" &&
          n.result.hasOwnProperty("connections")
        ) {
          daemon_info.connections = n.result.connections;
        } else if (n.method == "get_bans" && n.result.hasOwnProperty("bans")) {
          daemon_info.bans = n.result.bans;
        } else if (
          n.method == "get_txpool_backlog" &&
          n.result.hasOwnProperty("backlog")
        ) {
          daemon_info.tx_pool_backlog = n.result.backlog;
        }
      }
      this.sendGateway("set_daemon_data", daemon_info);
    });
  }

  updateMasterNodes() {
    const master_nodes = {
      fetching: true
    };
    this.sendGateway("set_daemon_data", { master_nodes });
    this.getRPC("master_nodes").then(data => {
      if (!data.hasOwnProperty("result")) return;
      const nodes = data.result.master_node_states;

      const master_nodes = {
        nodes,
        fetching: false
      };
      this.sendGateway("set_daemon_data", { master_nodes });
    });

    this.getRPC("master_node_blacklisted_key_images").then(data => {
      if (!data.hasOwnProperty("result")) return;
      const master_nodes_deregister = data.result.blacklist;
      this.sendGateway("set_daemon_data", { master_nodes_deregister });
    });
  }

  async getBNSRecordsForOwners(owners) {
    if (!Array.isArray(owners) || owners.length === 0) {
      return [];
    }

    // only 256 addresses allowed in this call
    let ownersMax = owners.slice(0, 256);
    const data = await this.sendRPC("bns_owners_to_names", {
      //all values are encrpted
      entries: ownersMax
    });
    if (!data.hasOwnProperty("result")) return [];

    // We need to map request_index to owner
    const { entries } = data.result;
    const recordsWithOwners = (entries || []).map(record => {
      const owner = ownersMax[record.request_index];
      return {
        ...record,
        owner
      };
    });
    // return this._sanitizeBNSRecords(recordsWithOwners);
    return recordsWithOwners;
  }

  async getBNSRecord(nameHash) {
    if (!nameHash || nameHash.length === 0) {
      return null;
    }

    const params = {
      name_hash: [
        nameHash
        // {
        // name_hash: nameHash,
        // 0 = bchat
        // 2 = belnet
        // types: [0, 2]
        // }
      ]
    };

    const data = await this.sendRPC("bns_names_to_owners", params);

    if (!data.hasOwnProperty("result")) return null;

    const entries = data?.result?.result || [];
    // this._sanitizeBNSRecords(data.result.entries);
    if (entries.length === 0) return null;

    return entries[0];
  }

  _sanitizeBNSRecords(records) {
    return (records || []).map(record => {
      // Record type is in uint16 format
      // Bchat = 0
      // Belnet = 2
      let type = "belnet";
      if (record.type === 0) {
        type = "bchat";
      }
      return {
        ...record,
        type
      };
    });
  }

  sendGateway(method, data) {
    this.backend.send(method, data);
  }

  sendRPC(method, params = {}, options = {}) {
    let id = this.id++;

    const protocol = options.protocol || this.protocol;
    const hostname = options.hostname || this.hostname;
    const port = options.port || this.port;
    const url = `${protocol}${hostname}:${port}/json_rpc`;
    const payload = {
      jsonrpc: "2.0",
      id: `${id}`,
      method: method
    };

    if (Object.keys(params).length !== 0) {
      payload.params = params;
    }

    let requestOptions = {
      url,
      method: "POST",
      data: payload,
      httpAgent: this.agent
    };

    // If there's a timeout then set it
    if (options.timeout) {
      requestOptions.timeout = options.timeout;
    }

    return this.queue.add(() => {
      return axios(requestOptions)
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
              message: "Cannot connect to daemon-rpc",
              i18n: "notification.errors.cannotConnectDaemonRpc",
              cause: error.cause || error
            }
          };
        });
    });
  }

  /**
   * Call one of the get_* RPC calls
   */
  getRPC(parameter, args) {
    return this.sendRPC(`get_${parameter}`, args);
  }

  quit() {
    clearInterval(this.heartbeat);
    const proc = this.daemonProcess;
    const signal = this.isDaemonSyncing ? "SIGKILL" : "SIGTERM";
    return terminateProcess(
      proc,
      signal,
      DAEMON_QUIT_FORCE_KILL_TIMEOUT_MS
    ).then(() => {
      if (proc) {
        this.agent.destroy();
      }
    });
  }
}
