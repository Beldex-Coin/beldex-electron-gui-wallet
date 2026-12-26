<template>
  <!-- Receive -->
  <q-page class="receive">
    <div v-if="!address" class="receive__list">
      <section class="receive__primary">
        <!-- QR stays dark-on-light with a quiet zone. -->
        <button
          type="button"
          class="receive__qr"
          :aria-label="$t('menuItems.showQRCode')"
          @click="showQR(info.address, $event)"
        >
          <QrcodeVue :value="info.address" size="92"></QrcodeVue>
        </button>
        <div class="receive__primary-meta">
          <span class="beldex-label">{{
            $t("strings.addresses.primaryAccount")
          }}</span>
          <p class="receive__address">{{ info.address }}</p>
          <div class="receive__primary-actions">
            <q-btn
              class="beldex-btn beldex-btn--ghost receive__copy"
              unelevated
              no-caps
              @click="copyAddress(info.address)"
            >
              <img src="~assets/icons/copy.svg" alt="" />
              {{ $t("dialog.copyAddress.title") }}
            </q-btn>
          </div>
        </div>
      </section>

      <section class="receive__group">
        <div class="receive__group-head">
          <span class="beldex-label">{{
            $t("strings.addresses.myUnusedAddresses")
          }}</span>
          <div class="receive__group-tools">
            <span class="receive__count receive__count--available"
              >{{ address_list.unused.length }}
              {{ $t("strings.availableShort") }}</span
            >
            <button
              type="button"
              class="receive__new"
              :disabled="creating || !is_ready"
              @click="createSubaddress"
            >
              <img src="~assets/icons/plus-sm.svg" alt="" />
              {{ $t("buttons.new") }}
            </button>
          </div>
        </div>
        <div v-if="showSyncing" class="receive__syncing">
          <div ref="syncArt" class="receive__syncing-art" aria-hidden="true" />
          <p class="receive__syncing-title">
            {{ $t("strings.walletSyncingTitle") }}
          </p>
          <p class="receive__syncing-hint">
            {{ $t("strings.unusedAddressesSyncingDisc") }}
          </p>
        </div>
        <ReceiveItem
          v-for="item in address_list.unused"
          :key="item.address"
          :address="item"
          :show-q-r="showQR"
          :copy-address="copyAddress"
          :details="details"
          :should-show-info="false"
        />
      </section>

      <!-- Used addresses list -->
      <section v-if="address_list.used.length" class="receive__group">
        <div class="receive__group-head">
          <span class="beldex-label">{{
            $t("strings.addresses.myUsedAddresses")
          }}</span>
          <span class="receive__count">{{ address_list.used.length }}</span>
        </div>
        <ReceiveItem
          v-for="item in address_list.used"
          :key="item.address"
          :address="item"
          :show-q-r="showQR"
          :copy-address="copyAddress"
          :details="details"
        />
      </section>
    </div>
    <AddressDetails
      v-else-if="address"
      :address="address"
      @details="details($event)"
    />

    <!-- QR Code -->
    <template v-if="QR.address != null">
      <q-dialog v-model="QR.visible">
        <div class="beldex-dialog">
          <div class="beldex-dialog__head">
            <div class="beldex-dialog__icon">
              <q-icon name="qr_code_2" size="20px" />
            </div>
            <div>
              <h2 class="beldex-dialog__title">
                {{ qrTitle }}
              </h2>
              <p class="beldex-dialog__subtitle">
                {{ $t("strings.addresses.scanToSend") }}
              </p>
            </div>
          </div>

          <div class="beldex-dialog__body">
            <!-- Dark modules on a light tile with a quiet zone -->
            <div class="beldex-dialog__qr">
              <QrcodeVue ref="qr" :value="QR.address" size="176"></QrcodeVue>
              <ContextMenu
                :menu-items="menuItems"
                @copyQR="copyQR()"
                @saveQR="saveQR()"
              />
            </div>

            <div class="beldex-dialog__inset beldex-dialog__inset--copy">
              <div class="beldex-dialog__inset-text">{{ QR.address }}</div>
              <q-btn
                class="beldex-dialog__copy beldex-dialog__copy--icon"
                flat
                :aria-label="$t('menuItems.copyAddress')"
                @click="copyAddress(QR.address)"
              >
                <img src="~assets/icons/copy.svg" alt="" />
              </q-btn>
            </div>
          </div>

          <div class="beldex-dialog__actions">
            <q-btn
              class="beldex-btn beldex-btn--ghost"
              unelevated
              no-caps
              :label="$t('buttons.close')"
              @click="QR.visible = false"
            />
          </div>
        </div>
      </q-dialog>
    </template>
  </q-page>
</template>

<script>
import { clipboard, nativeImage } from "src/shims/electron-renderer";
import { mapState, mapGetters } from "vuex";
import QrcodeVue from "qrcode.vue";
import AddressDetails from "components/address_details";
import ReceiveItem from "components/receive_item";
import ContextMenu from "components/menus/contextmenu";
// The light build has no expression engine, so it never needs eval, which
// the production CSP blocks.
import lottie from "lottie-web/build/player/lottie_light";
import syncingAnimation from "assets/animations/beldex-empty-addresses.json";

export default {
  filters: {
    toString: function(value) {
      if (typeof value !== "number") return "N/A";
      return String(value);
    },
    currency: function(value) {
      if (typeof value !== "number") return "N/A";

      const amount = value / 1e9;
      return amount.toLocaleString();
    }
  },
  components: {
    AddressDetails,
    QrcodeVue,
    ReceiveItem,
    ContextMenu
  },
  data() {
    const menuItems = [
      { action: "copyQR", i18n: "menuItems.copyQR" },
      { action: "saveQR", i18n: "menuItems.saveQR" }
    ];

    return {
      QR: {
        visible: false,
        address: null
      },
      menuItems,
      subAddressList: false,
      creating: false,
      address: ""
    };
  },
  computed: {
    ...mapState({
      theme: state => state.gateway.app.config.appearance.theme,
      address_list: state => state.gateway.wallet.address_list,
      info: state => state.gateway.wallet.info
    }),
    ...mapGetters("gateway", { is_ready: "isReady" }),
    // Subaddresses can't be listed until the scan has caught up.
    showSyncing() {
      return !this.is_ready && this.address_list.unused.length === 0;
    },
    qrTitle() {
      if (this.QR.address === this.info.address) {
        return this.$t("strings.addresses.primaryAccount");
      }
      const unused = this.address_list.unused.find(
        item => item.address === this.QR.address
      );
      if (unused) {
        return `${this.$t("strings.addresses.myUnusedAddresses")} #${
          unused.address_index
        }`;
      }
      return this.$t("strings.addresses.subAddress");
    }
  },
  mounted() {
    this.syncSyncingAnimation();
  },
  updated() {
    this.syncSyncingAnimation();
  },
  beforeDestroy() {
    this.destroySyncingAnimation();
  },
  methods: {
    // The syncing block is a v-if branch, so its container comes and goes.
    syncSyncingAnimation() {
      const el = this.$refs.syncArt;
      if (el && this.syncPlayerEl !== el) {
        this.destroySyncingAnimation();
        this.syncPlayer = lottie.loadAnimation({
          container: el,
          renderer: "svg",
          loop: true,
          autoplay: true,
          animationData: syncingAnimation
        });
        this.syncPlayerEl = el;
      } else if (!el) {
        this.destroySyncingAnimation();
      }
    },
    destroySyncingAnimation() {
      if (this.syncPlayer) {
        this.syncPlayer.destroy();
        this.syncPlayer = null;
        this.syncPlayerEl = null;
      }
    },
    details(address) {
      this.address = address;
      // this.$refs.addressDetails.address = address;
      // this.$refs.addressDetails.isVisible = true;
    },
    createSubaddress() {
      // Disabled while the wallet is scanning/syncing.
      if (this.creating || !this.is_ready) return;
      this.creating = true;
      this.$gateway.send("wallet", "create_subaddress", {});
      // backend replies via set_wallet_data / show_notification
      setTimeout(() => {
        this.creating = false;
      }, 1500);
    },
    showQR(address, event) {
      event.stopPropagation();
      this.QR.visible = true;
      this.QR.address = address;
    },
    copyQR() {
      const data = this.$refs.qr.$el.childNodes[0].toDataURL();
      const img = nativeImage.createFromDataURL(data);
      clipboard.writeImage(img);
      this.$q.notify({
        type: "positive",
        timeout: 1000,
        message: this.$t("notification.positive.qrCopied")
      });
    },
    saveQR() {
      let img = this.$refs.qr.$el.childNodes[0].toDataURL();
      this.$gateway.send("core", "save_png", { img, type: "QR Code" });
    },
    copyAddress(value) {
      clipboard.writeText(value);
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
.qr-options-menu {
  min-width: 150px;
  max-height: 300px;
  color: white;
}

.beldex-app .receive {
  min-height: 0 !important; // beats q-page's inline min-height

  &__list {
    display: flex;
    flex-direction: column;
    gap: var(--beldex-space-6);
  }

  &__primary {
    display: flex;
    gap: var(--beldex-space-6);
  }

  &__qr {
    flex: none;
    line-height: 0;
    padding: 8px; // quiet zone ≥ 4 modules at this size
    background-color: #fff;
    border: 0;
    cursor: pointer;
  }

  &__primary-meta {
    display: flex;
    flex-direction: column;
    gap: var(--beldex-space-3);
    min-width: 0;
  }

  &__address {
    margin: 0;
    font-size: var(--beldex-text-md);
    line-height: 20px;
    color: var(--beldex-text);
    word-break: break-all;
  }

  &__primary-actions {
    display: flex;
    gap: var(--beldex-space-2);
  }

  &__copy {
    min-height: 32px;
    padding: 0 var(--beldex-space-3);
    font-size: var(--beldex-text-md);
    text-transform: none;

    img {
      width: 14px;
      height: 14px;
      filter: brightness(0) invert(0.85);
    }
  }

  &__group {
    display: flex;
    flex-direction: column;
  }

  &__group-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: var(--beldex-space-2);
    border-bottom: 1px solid var(--beldex-hairline);

    .beldex-label {
      font-size: var(--beldex-text-sm);
    }
  }

  &__group-tools {
    display: flex;
    align-items: center;
    gap: var(--beldex-space-3);
  }

  &__new {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    height: 28px;
    padding: 0 12px;
    font-family: "Beldex Roboto Mono", "Roboto Mono", monospace;
    font-size: 12px;
    font-weight: 500;
    line-height: 16px;
    color: #737373;
    background: transparent;
    border: 1px solid rgba(235, 235, 235, 0.1);
    cursor: pointer;

    img {
      width: 14px;
      height: 14px;
    }

    &:hover:not(:disabled) {
      border-color: rgba(235, 235, 235, 0.3);
    }

    &:disabled {
      opacity: 0.5;
      cursor: default;
    }
  }

  &__syncing {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: var(--beldex-space-8, 40px) 0;
    text-align: center;
  }

  &__syncing-art {
    width: 220px;
    height: 96px;
    margin-bottom: var(--beldex-space-5);
  }

  &__syncing-title {
    margin: 0 0 10px;
    font-size: var(--beldex-text-base);
    font-weight: 600;
    line-height: 20px;
    color: var(--beldex-text);
  }

  &__syncing-hint {
    max-width: 340px;
    margin: 0;
    font-family: var(--beldex-font-mono);
    font-size: var(--beldex-text-md);
    line-height: 18px;
    color: var(--beldex-text-muted);
  }

  &__count {
    font-size: var(--beldex-text-xs);
    color: var(--beldex-text-faint);

    &--available {
      text-transform: lowercase;
    }
  }
}
</style>
