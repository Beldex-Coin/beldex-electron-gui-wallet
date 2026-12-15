<template>
  <q-page class="wallet-select">
    <!-- 01 Select wallet -->
    <section
      v-if="wallets.list.length && !backbtn"
      class="beldex-panel wallet-select__card"
    >
      <div>
        <div class="beldex-heading">
          <h1 class="beldex-heading__title">{{ $t("titles.yourWallets") }}</h1>
          <span class="beldex-chip">
            {{ $tc("strings.walletCount", wallets.list.length) }}
          </span>
        </div>
        <p class="beldex-heading__subtitle">
          {{ $t("strings.selectWalletToUnlock") }}
        </p>
      </div>

      <div class="wallet-select__list">
        <button
          v-for="wallet in wallets.list"
          :key="`${wallet.address}-${wallet.name}`"
          type="button"
          class="beldex-row"
          @click="openWallet(wallet)"
        >
          <span class="beldex-avatar" aria-hidden="true">
            {{
              wallet.name
                .split(" ")
                .map(word => word.charAt(0))
                .join("")
                .slice(0, 2)
            }}
          </span>
          <span class="wallet-select__meta">
            <span class="wallet-select__name beldex-truncate">
              {{ wallet.name }}
            </span>
            <span class="wallet-select__address" :title="wallet.address">
              {{ shortAddress(wallet.address) }}
            </span>
          </span>
          <span v-if="wallet.last_opened" class="wallet-select__opened">
            {{ $t("strings.opened") }}
            <timeago
              :datetime="wallet.last_opened"
              :auto-update="60"
              :locale="timeagoLocale"
            />
          </span>
          <svg
            class="wallet-select__chevron"
            viewBox="0 0 5.5 9.5"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M0.75 8.75L4.75 4.75L0.75 0.75"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <ContextMenu
            :menu-items="menuItems"
            @openWallet="openWallet(wallet)"
            @copyAddress="copyAddress(wallet.address)"
          />
        </button>
      </div>

      <hr class="beldex-hr" />

      <div class="wallet-select__actions">
        <p class="beldex-hint wallet-select__path">
          <img src="~assets/icons/info.svg" alt="" />
          <span class="wallet-select__path-text">
            {{
              $t("strings.walletsStoredIn", {
                path: ($store.state.gateway.app.config.app || {})
                  .wallet_data_dir
              })
            }}
          </span>
        </p>
        <q-btn class="beldex-btn" unelevated no-caps @click="backbtn = true">
          <img src="~assets/icons/plus.svg" alt="" />
          {{ $t("buttons.addWallet") }}
        </q-btn>
      </div>
    </section>

    <!-- Select wallet mode -->
    <section
      v-else
      class="beldex-panel wallet-select__card wallet-select__mode"
    >
      <div>
        <div class="beldex-heading">
          <button
            v-if="backbtn"
            type="button"
            class="beldex-icon-btn"
            :aria-label="$t('buttons.back')"
            @click="backbtn = false"
          >
            <span class="beldex-icon-btn__glyph">←</span>
          </button>
          <h1 class="beldex-heading__title">
            {{ $t("titles.selectWalletMode") }}
          </h1>
        </div>
        <p class="beldex-heading__subtitle">
          {{ $t("strings.walletModeSubtitle") }}
        </p>
      </div>

      <div class="wallet-select__hero">
        <img src="~assets/icons/mode-secure.svg" alt="" />
      </div>

      <div class="wallet-select__modes">
        <button
          type="button"
          class="wallet-select__mode-card"
          @click="createNewWallet()"
        >
          <span
            class="wallet-select__mode-icon wallet-select__mode-icon--create"
            aria-hidden="true"
          />
          <span class="wallet-select__mode-title">
            {{ $t("titles.wallet.createNew") }}
          </span>
          <span class="wallet-select__mode-hint">
            {{ $t("strings.createWalletHint") }}
          </span>
        </button>
        <button
          type="button"
          class="wallet-select__mode-card"
          @click="restoreWallet()"
        >
          <span
            class="wallet-select__mode-icon wallet-select__mode-icon--restore"
            aria-hidden="true"
          />
          <span class="wallet-select__mode-title">
            {{ $t("titles.wallet.useExistingWallet") }}
          </span>
          <span class="wallet-select__mode-hint">
            {{ $t("strings.restoreWalletHint") }}
          </span>
        </button>
        <button
          type="button"
          class="wallet-select__mode-card wallet-select__mode-card--wide"
          @click="importWallet()"
        >
          <span
            class="wallet-select__mode-icon wallet-select__mode-icon--import"
            aria-hidden="true"
          />
          <span class="wallet-select__mode-text">
            <span class="wallet-select__mode-title">
              {{ $t("titles.importFromFile") }}
            </span>
            <span class="wallet-select__mode-hint">
              {{ $t("strings.importWalletHint") }}
            </span>
          </span>
        </button>
      </div>
    </section>
  </q-page>
</template>

<script>
import { clipboard } from "src/shims/electron-renderer";
import { mapState } from "vuex";
import ContextMenu from "components/menus/contextmenu";
import UnlockWalletDialog from "components/unlock_wallet_dialog";

// How long the Unlock dialog waits for open_wallet's outcome before giving
// up, so it can't stay stuck with Cancel disabled when the message or its
// reply is lost (gateway.send() drops messages while the socket reconnects).
// Long on purpose: a wallet with no cached address only reports "opened"
// after wallet-rpc's catch-up scan.
const UNLOCK_WALLET_TIMEOUT_MS = 120000;

export default {
  components: {
    ContextMenu
  },
  data() {
    const menuItems = [
      { action: "openWallet", i18n: "menuItems.openWallet" },
      { action: "copyAddress", i18n: "menuItems.copyAddress" }
    ];
    return {
      menuItems,
      // Returning from create/restore/import lands on the mode screen.
      backbtn: this.$route.query.mode === "select"
    };
  },
  computed: mapState({
    theme: state => state.gateway.app.config.appearance.theme,
    wallets: state => state.gateway.wallets,
    status: state => state.gateway.wallet.status,
    timeagoLocale() {
      // Map app locale codes to the locales registered in boot/timeago.js
      const code = (this.$i18n.locale || "en").split("-")[0];
      return ["ru", "de", "fr", "es", "pt"].includes(code) ? code : "en";
    },
    actions() {
      // TODO: Add this in once BELDEX has the functionality
      // <q-item @click.native="restoreViewWallet()">
      //     <q-item-label label="Restore view-only wallet" />
      // </q-item>
      const actions = [
        {
          name: this.$t("titles.wallet.createNew"),
          handler: this.createNewWallet
        },
        {
          name: this.$t("titles.wallet.restoreFromSeed"),
          handler: this.restoreWallet
        },
        {
          name: this.$t("titles.wallet.importFromFile"),
          handler: this.importWallet
        }
      ];

      if (this.wallets.directories.length > 0) {
        actions.push({
          name: this.$t("titles.wallet.importFromOldGUI"),
          handler: this.importOldGuiWallets
        });
      }

      return actions;
    }
  }),
  watch: {
    status: {
      handler(val, old) {
        if (val.code == old.code) return;
        const { code, message } = val;
        // Set while the unlock dialog waits on open_wallet: it reports the
        // outcome there instead of through the overlay/toast below.
        const resolveUnlock = this.resolveUnlock;
        switch (code) {
          case 0: {
            // Wallet loaded
            const loadedWalletName = this.$store.state.gateway.wallet.info.name;
            if (
              this.unlockWalletName &&
              loadedWalletName !== this.unlockWalletName
            ) {
              // A wallet from an earlier, timed-out unlock finished opening
              // while another wallet's Unlock dialog is up. Don't let it
              // settle that dialog or skip its password check: wait for the
              // newer wallet's own outcome. Reset the code so that outcome
              // (another code 0) still reaches this watcher.
              this.$store.commit("gateway/set_wallet_data", {
                status: {
                  code: 1 // Reset to 1 (ready for action)
                }
              });
              break;
            }
            if (resolveUnlock) {
              this.resolveUnlock = null;
              resolveUnlock(null);
            } else if (this.unlockDialog) {
              // Opened after the dialog timed out and came back with an
              // error: close it on the way to the wallet.
              this.unlockDialog.hide();
            }
            this.$q.loading.hide();
            this.$router.replace({ path: "/wallet" });
            break;
          }
          case -1: // Error
          case -22:
            if (resolveUnlock) {
              this.resolveUnlock = null;
              // Wrong password: the dialog stays open with a red field and
              // shows the toast itself. Any other failure closes it and falls
              // through to the usual toast.
              resolveUnlock(code === -22 ? message : null);
              if (code === -22) {
                this.$q.loading.hide();
                this.$store.commit("gateway/set_wallet_data", {
                  status: {
                    code: 1 // Reset to 1 (ready for action)
                  }
                });
                break;
              }
            }
            this.$q.loading.hide();
            this.$q.notify({
              type: "negative",
              timeout: 1000,
              message
            });
            this.$store.commit("gateway/set_wallet_data", {
              status: {
                code: 1 // Reset to 1 (ready for action)
              }
            });
            break;
        }
      },
      deep: true
    }
  },
  created() {
    // Not reactive on purpose: a pending unlock dialog's verify() resolver.
    this.resolveUnlock = null;
    // Not reactive either: the open Unlock dialog, so a late open can close it.
    this.unlockDialog = null;
    // Not reactive either: the wallet the open Unlock dialog is for, so a
    // late open of a different wallet is not taken as this one's.
    this.unlockWalletName = null;
    this.$q.loading.hide();
    this.$gateway.send("wallet", "list_wallets");
  },
  methods: {
    openWallet(wallet) {
      if (wallet.password_protected !== false) {
        this.unlockWalletName = wallet.name;
        this.unlockDialog = this.$q
          .dialog({
            component: UnlockWalletDialog,
            parent: this,
            walletName: wallet.name,
            verify: password => this.verifyAndOpenWallet(wallet.name, password)
          })
          .onOk(() => {})
          .onCancel(() => {
            // Closed mid-open: report the result through the watcher's toast.
            this.resolveUnlock = null;
          })
          .onDismiss(() => {
            this.unlockDialog = null;
            this.unlockWalletName = null;
          });
      } else {
        this.$q.loading.show({
          delay: 0,
          spinnerColor: "positive"
        });
        this.$gateway.send("wallet", "open_wallet", {
          name: wallet.name,
          password: ""
        });
      }
    },
    // Sends open_wallet (the dialog swaps itself for the full-screen loader if
    // this takes a moment) and resolves with the error message on a wrong
    // password, or null once the wallet opened (or failed for another
    // reason, which the status watcher toasts as before). Resolves with an
    // internal error if no outcome arrives in time, so the dialog comes back
    // with Cancel enabled.
    verifyAndOpenWallet(walletName, password) {
      return new Promise(resolve => {
        let timeoutId = null;
        const settleUnlock = errorMessage => {
          clearTimeout(timeoutId);
          resolve(errorMessage);
        };
        timeoutId = setTimeout(() => {
          // Already settled by the watcher, or replaced by a newer attempt.
          if (this.resolveUnlock !== settleUnlock) return;
          this.resolveUnlock = null;
          resolve(this.$t("notification.errors.internalError"));
        }, UNLOCK_WALLET_TIMEOUT_MS);
        this.resolveUnlock = settleUnlock;
        this.$gateway.send("wallet", "open_wallet", {
          name: walletName,
          password
        });
      });
    },
    createNewWallet() {
      this.$router.replace({ path: "wallet-select/create" });
    },
    restoreWallet() {
      this.$gateway.send("daemon", "get_info");
      this.$router.replace({ path: "wallet-select/restore" });
    },
    restoreViewWallet() {
      this.$router.replace({ path: "wallet-select/import-view-only" });
    },
    importWallet() {
      this.$router.replace({ path: "wallet-select/import" });
    },
    importOldGuiWallets() {
      this.$router.replace({ path: "wallet-select/import-old-gui" });
    },
    importLegacyWallet() {
      this.$router.replace({ path: "wallet-select/import-legacy" });
    },
    shortAddress(address) {
      if (!address || address.length <= 24) return address || "";
      return `${address.slice(0, 12)}...${address.slice(-12)}`;
    },
    copyAddress(address) {
      clipboard.writeText(address);
      this.$q.notify({
        type: "positive",
        timeout: 1000,
        message: this.$t("notification.positive.addressCopied")
      });
    }
  }
};
</script>

<style lang="scss">
// Select wallet and Select wallet mode.
.wallet-select {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--beldex-space-9);

  &__card {
    display: flex;
    flex-direction: column;
    gap: var(--beldex-space-5);
    width: 100%;
    max-width: 600px;
    padding: 22px var(--beldex-space-7);
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: var(--beldex-space-2);
    max-height: calc(100vh - 360px);
    min-height: 66px;
    overflow-y: auto;
    padding-right: var(--beldex-space-2);
  }

  &__meta {
    display: flex;
    flex: 0 0 auto;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    max-width: 60%;
  }

  &__name {
    font-family: var(--beldex-font-sans-medium);
    font-size: 16px;
    line-height: 22px;
    color: var(--beldex-text);
  }

  &__address {
    font-size: var(--beldex-text-md);
    line-height: 18px;
    color: var(--beldex-text-faint);
    white-space: nowrap;
  }

  &__opened {
    flex: 1 1 0;
    min-width: 0;
    margin-left: var(--beldex-space-5);
    font-size: var(--beldex-text-md);
    line-height: 16px;
    text-align: right;
    color: var(--beldex-text-faint);
  }

  &__chevron {
    flex: none;
    width: 6px;
    height: 10px;
    color: var(--beldex-text-faint);
    transition: color var(--beldex-transition);
  }

  .beldex-row:hover .wallet-select__chevron {
    color: var(--beldex-accent);
  }

  &__actions {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--beldex-space-4);
  }

  &__path {
    min-width: 0;
    margin: 0;
    // Long wallet_data_dir paths wrap instead of being cut off; keep the icon
    // on the first line.
    align-items: flex-start;

    img {
      flex: none;
      width: 11px;
      height: 11px;
      margin-top: 2.5px;
    }
  }

  &__path-text {
    min-width: 0;
    overflow-wrap: anywhere;
  }

  &__actions .beldex-btn {
    flex: none;
    padding: 0 var(--beldex-space-5);
    font-family: var(--beldex-font-sans);
    text-transform: none;
    color: #000;

    img {
      width: 14px;
      height: 14px;
    }
  }

  // Mode screen
  &__mode {
    max-width: 760px;
    gap: 30px;
    padding: 30px var(--beldex-space-8);
  }

  &__hero {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 136px;
    background-color: var(--beldex-bg);
    background-image: radial-gradient(
      circle,
      var(--beldex-border-strong) 1px,
      transparent 1px
    );
    background-size: 8px 8px;

    img {
      width: 50px;
      height: 50px;
    }
  }

  &__modes {
    // 24px below the hero, the panel gap above is 30px.
    margin-top: -6px;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px 9px;
  }

  &__mode-card {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 9px;
    min-width: 0;
    padding: 14px var(--beldex-space-4);
    text-align: left;
    color: var(--beldex-text);
    background-color: var(--beldex-panel);
    border: 1px solid var(--beldex-border);
    cursor: pointer;
    transition: border-color var(--beldex-transition),
      background-color var(--beldex-transition);

    // All cards share the plain look; hover/focus highlights the active card.
    &:hover,
    &:focus-visible {
      background-color: var(--beldex-bg);
      border-color: var(--beldex-accent-border-soft);
      outline: none;

      .wallet-select__mode-icon {
        background-color: var(--beldex-accent);
      }
    }

    &--wide {
      grid-column: 1 / span 2;
      flex-direction: row;
      align-items: center;
      gap: 18px;
      padding: var(--beldex-space-5) var(--beldex-space-4);
    }
  }

  &__mode-icon {
    flex: none;
    width: 18px;
    height: 18px;
    background-color: #737373;
    transition: background-color var(--beldex-transition);
    -webkit-mask: var(--mode-icon) center / contain no-repeat;
    mask: var(--mode-icon) center / contain no-repeat;

    &--create {
      --mode-icon: url("~assets/icons/mode-create.svg");
    }
    &--restore {
      --mode-icon: url("~assets/icons/mode-restore.svg");
    }
    &--import {
      --mode-icon: url("~assets/icons/mode-import.svg");
    }
  }

  &__mode-text {
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-width: 0;
  }

  &__mode-title {
    font-family: var(--beldex-font-display);
    font-size: var(--beldex-text-base);
    text-transform: uppercase;
  }

  &__mode-hint {
    font-size: var(--beldex-text-md);
    color: var(--beldex-text-muted);
  }
}
</style>
