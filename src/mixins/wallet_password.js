import { mapState } from "vuex";
import PasswordConfirmDialog from "components/password_confirm_dialog";

// gateway.send() silently drops a message when the socket isn't OPEN yet
// or the session token isn't set - both true for a moment on every
// appSuspend/appResumed cycle (eg. a laptop lid close). Without this
// timeout, a has_password send dropped in that window leaves the
// promise below permanently unsettled: its .finally() never runs, so
// cache.pending is never cleared, and every later hasPassword() call
// (eg. opening the Send password dialog) returns that same dead
// promise for the rest of the wallet's session.
const HAS_PASSWORD_TIMEOUT_MS = 15000;
// Deriving the hash takes a moment; same reasoning as above for the timeout.
const VERIFY_PASSWORD_TIMEOUT_MS = 15000;
// Numbers each verify_password request. The backend echoes it in its reply,
// so a reply that arrives after its check timed out is ignored instead of
// answering the next check (which may be for a different password).
let lastVerifyPasswordRequestId = 0;

export default {
  data() {
    return {
      passwordPresenceCache: {
        walletName: null,
        value: null,
        pending: null
      }
    };
  },
  computed: mapState({
    theme: state => state.gateway.app.config.appearance.theme,
    walletName: state => state.gateway.wallet.info.name
  }),
  methods: {
    hasPassword(forceRefresh = false) {
      const cache = this.passwordPresenceCache;
      const currentWalletName = this.walletName || "";

      if (
        !forceRefresh &&
        cache.walletName === currentWalletName &&
        typeof cache.value === "boolean"
      ) {
        return Promise.resolve(cache.value);
      }

      if (
        !forceRefresh &&
        cache.walletName === currentWalletName &&
        cache.pending
      ) {
        return cache.pending;
      }

      cache.walletName = currentWalletName;
      cache.pending = new Promise((resolve, reject) => {
        let settled = false;

        const timeoutId = setTimeout(() => {
          if (settled) return;
          settled = true;
          reject(new Error("Timed out waiting for has_password response"));
        }, HAS_PASSWORD_TIMEOUT_MS);

        this.$gateway.once("has_password", data => {
          if (settled) return;
          settled = true;
          clearTimeout(timeoutId);

          const hasPassword = !!data;
          cache.walletName = currentWalletName;
          cache.value = hasPassword;
          resolve(hasPassword);
        });
        this.$gateway.send("wallet", "has_password");
      }).finally(() => {
        if (cache.walletName === currentWalletName) {
          cache.pending = null;
        }
      });

      return cache.pending;
    },

    // Resolves with an error message for a wrong password (or a failed
    // check), or null when it matches. Used as the password popup's verify()
    // so a wrong password keeps the popup open instead of closing it.
    verifyWalletPassword(password) {
      return new Promise(resolve => {
        lastVerifyPasswordRequestId += 1;
        const requestId = lastVerifyPasswordRequestId;
        const onPasswordValid = reply => {
          if (!reply || reply.request_id !== requestId) return;
          clearTimeout(timeoutId);
          this.$gateway.removeListener("password_valid", onPasswordValid);
          const isValid = reply.is_valid;
          if (isValid === true) {
            resolve(null);
          } else if (isValid === false) {
            resolve(this.$t("notification.errors.invalidPassword"));
          } else {
            resolve(this.$t("notification.errors.internalError"));
          }
        };
        const timeoutId = setTimeout(() => {
          this.$gateway.removeListener("password_valid", onPasswordValid);
          resolve(this.$t("notification.errors.internalError"));
        }, VERIFY_PASSWORD_TIMEOUT_MS);

        this.$gateway.on("password_valid", onPasswordValid);
        this.$gateway.send("wallet", "verify_password", {
          password,
          request_id: requestId
        });
      });
    },

    primePasswordConfirmation() {
      return this.hasPassword().catch(() => {});
    },

    async showPasswordConfirmation(options) {
      const {
        noPasswordMessage,
        title,
        subtitle,
        ok,
        noRouteDismiss,
        verify
      } = options;
      return this.hasPassword()
        .then(hasPassword =>
          this.$q.dialog({
            component: PasswordConfirmDialog,
            parent: this,
            title,
            subtitle: subtitle || this.$t("dialog.password.subtitle"),
            okLabel: (ok && ok.label) || this.$t("dialog.password.unlock"),
            hasPassword,
            noPasswordMessage,
            noRouteDismiss: !!noRouteDismiss,
            // A wrong password keeps the popup open (with an error) rather
            // than closing it and failing afterwards.
            verify:
              verify ||
              (hasPassword
                ? password => this.verifyWalletPassword(password)
                : null)
          })
        )
        .catch(() => null);
    }
  }
};
