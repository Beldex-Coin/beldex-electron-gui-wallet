<template>
  <q-dialog :value="value" @input="isOpen => $emit('input', isOpen)">
    <div class="quick-exchange">
      <header class="quick-exchange__head">
        <h2 class="quick-exchange__title">
          <q-icon name="bolt" size="18px" />
          {{ $t("titles.swap.quickExchange") }}
        </h2>
        <button
          type="button"
          class="beldex-icon-btn"
          :aria-label="$t('buttons.close')"
          @click="$emit('input', false)"
        >
          <q-icon name="close" size="16px" />
        </button>
      </header>
      <p class="quick-exchange__lead">
        {{
          isOwnWallet
            ? $t("titles.swap.quickExchangeLeadOwnWallet")
            : $t("titles.swap.quickExchangeLead")
        }}
      </p>

      <div v-if="offer" class="quick-exchange__card">
        <div class="quick-exchange__card-head">
          <span class="quick-exchange__partner">
            <img v-if="partnerIcon" :src="partnerIcon" alt="" />
            {{ partnerName }}
            <span class="swap-offer__tag">{{ $t("titles.swap.topRate") }}</span>
          </span>
          <span class="quick-exchange__muted">
            {{ $t("titles.swap.offerPosition", { count: offersCount }) }}
          </span>
        </div>
        <div class="quick-exchange__amounts">
          <div>
            <span class="quick-exchange__label">{{
              $t("titles.swap.youSend")
            }}</span>
            <strong>{{ amountFrom }} {{ fromName }}</strong>
          </div>
          <q-icon name="arrow_forward" size="16px" />
          <div>
            <span class="quick-exchange__label">{{
              $t("titles.swap.youGet")
            }}</span>
            <strong class="quick-exchange__accent">
              {{ offer.fixed ? "" : "≈" }} {{ formatAmount(offer.amountTo) }}
              {{ toName }}
            </strong>
          </div>
        </div>
        <dl class="quick-exchange__rows">
          <div>
            <dt>{{ $t("titles.swap.rate") }}</dt>
            <dd>
              {{
                offer.fixed
                  ? $t("titles.swap.fixedLabel")
                  : "~ " + $t("titles.swap.floatLabel")
              }}
              · 1 {{ fromName }} {{ offer.fixed ? "=" : "≈" }}
              {{ formatAmount(offer.rate) }} {{ toName }}
            </dd>
          </div>
          <div v-if="offer.eta">
            <dt>{{ $t("titles.swap.eta") }}</dt>
            <dd>{{ $t("titles.swap.etaMinutes", { duration: offer.eta }) }}</dd>
          </div>
          <div>
            <dt>{{ $t("titles.swap.fees") }}</dt>
            <dd>{{ $t("titles.swap.allFeesIncluded") }}</dd>
          </div>
          <div>
            <dt>{{ $t("titles.swap.rateRefresh") }}</dt>
            <dd class="quick-exchange__accent">{{ refreshClock }}</dd>
          </div>
        </dl>
      </div>

      <div class="quick-exchange__section">
        <div class="quick-exchange__label-row">
          <span class="quick-exchange__label">{{
            $t("titles.swap.receiveTo")
          }}</span>
          <button
            v-if="isOwnWallet"
            type="button"
            class="quick-exchange__change"
            @click="toggleRecipientEditing"
          >
            {{
              isEditingRecipient
                ? $t("titles.swap.usePrimaryAccount")
                : $t("buttons.change")
            }}
          </button>
        </div>
        <div
          v-if="isOwnWallet && !isEditingRecipient"
          class="quick-exchange__own"
        >
          <div>
            <strong>{{ $t("titles.swap.primaryAccount") }}</strong>
            <span class="quick-exchange__muted">{{ shortWalletAddress }}</span>
          </div>
          <q-icon name="check" size="16px" class="quick-exchange__accent" />
        </div>
        <BeldexField v-else :error="recipientAddress.error">
          <q-input
            :value="recipientAddress.val"
            borderless
            dense
            :placeholder="
              $t('placeholders.enterRecipientAddress', { coin: toName })
            "
            @input="address => $emit('recipientInput', address)"
          />
        </BeldexField>
      </div>

      <div class="quick-exchange__section">
        <span class="quick-exchange__label">
          {{
            isRefundRequired
              ? $t("titles.swap.refundAddressRequired")
              : $t("titles.swap.refundAddressOptional")
          }}
        </span>
        <BeldexField :error="refundAddress.error">
          <q-input
            :value="refundAddress.val"
            borderless
            dense
            :placeholder="
              $t('titles.swap.refundPlaceholder', { coin: fromName })
            "
            @input="address => $emit('refundInput', address)"
          />
        </BeldexField>
      </div>

      <SwapAgreement
        :partner="offer ? offer.partner : ''"
        :partner-name="partnerName"
        :swapspace-links="swapspaceLinks"
        :partner-accepted.sync="isPartnerAccepted"
        :swapspace-accepted.sync="isSwapspaceAccepted"
        @openLink="url => $emit('openLink', url)"
      />

      <div class="quick-exchange__actions">
        <q-btn
          class="beldex-btn beldex-btn--ghost"
          unelevated
          no-caps
          :label="$t('titles.swap.seeAllOffers')"
          @click="$emit('seeAll')"
        />
        <q-btn
          class="beldex-btn"
          unelevated
          no-caps
          icon-right="arrow_forward"
          :label="$t('titles.swap.continueToPayment')"
          :disable="!canContinue"
          @click="$emit('continue')"
        />
      </div>

      <p class="quick-exchange__next">
        {{ $t("titles.swap.quickExchangeNext") }}
      </p>
    </div>
  </q-dialog>
</template>

<script>
import BeldexField from "components/beldex_field";
import SwapAgreement from "./swapAgreement.vue";
import { getPartnerIcon } from "./swapIcons";

// Quick exchange: the best offer with the address and agreement fields, so
// the user can go straight to payment.
export default {
  name: "SwapQuickExchange",
  components: { BeldexField, SwapAgreement },
  props: {
    value: {
      type: Boolean,
      default: false
    },
    offer: {
      type: Object,
      default: null
    },
    offersCount: {
      type: Number,
      default: 0
    },
    partnerName: {
      type: String,
      default: ""
    },
    amountFrom: {
      type: [Number, String],
      default: 0
    },
    fromName: {
      type: String,
      default: ""
    },
    toName: {
      type: String,
      default: ""
    },
    isOwnWallet: {
      type: Boolean,
      default: false
    },
    walletAddress: {
      type: String,
      default: ""
    },
    recipientAddress: {
      type: Object,
      required: true
    },
    isRecipientValid: {
      type: Boolean,
      default: false
    },
    refundAddress: {
      type: Object,
      required: true
    },
    isRefundValid: {
      type: Boolean,
      default: false
    },
    isRefundRequired: {
      type: Boolean,
      default: false
    },
    refreshSeconds: {
      type: Number,
      default: 0
    },
    swapspaceLinks: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      isEditingRecipient: false,
      isPartnerAccepted: false,
      isSwapspaceAccepted: false
    };
  },
  computed: {
    partnerIcon() {
      return this.offer ? getPartnerIcon(this.offer.partner) : null;
    },
    shortWalletAddress() {
      const address = this.walletAddress || "";
      return address.length > 24
        ? `${address.slice(0, 12)}…${address.slice(-8)}`
        : address;
    },
    refreshClock() {
      const seconds = Math.max(0, this.refreshSeconds);
      const minutes = Math.floor(seconds / 60);
      return `${String(minutes).padStart(2, "0")}:${String(
        seconds % 60
      ).padStart(2, "0")}`;
    },
    canContinue() {
      const isUsingPrimaryAddress =
        this.isOwnWallet && !this.isEditingRecipient;
      const hasRecipient = isUsingPrimaryAddress || this.isRecipientValid;
      const hasRefund = this.refundAddress.val
        ? this.isRefundValid
        : !this.isRefundRequired;
      return Boolean(
        this.offer &&
          this.offer.available &&
          hasRecipient &&
          hasRefund &&
          this.isPartnerAccepted &&
          this.isSwapspaceAccepted
      );
    }
  },
  watch: {
    // A different offer means different partner terms.
    offer(newOffer, oldOffer) {
      if (newOffer?.partner !== oldOffer?.partner)
        this.isPartnerAccepted = false;
    },
    value(isOpen) {
      if (isOpen) {
        this.isEditingRecipient = false;
        this.isPartnerAccepted = false;
        this.isSwapspaceAccepted = false;
      }
    }
  },
  methods: {
    // "Change" unlocks the primary address for editing; "Use primary
    // account" restores the wallet's own address.
    toggleRecipientEditing() {
      if (this.isEditingRecipient)
        this.$emit("recipientInput", this.walletAddress);
      this.isEditingRecipient = !this.isEditingRecipient;
    },
    formatAmount(amount) {
      return Number(amount).toLocaleString("en-US", {
        maximumFractionDigits: 8
      });
    }
  }
};
</script>

<style lang="scss">
.quick-exchange {
  display: flex;
  flex-direction: column;
  gap: var(--beldex-space-4);
  width: 580px;
  max-width: 92vw;
  padding: var(--beldex-space-5);
  color: var(--beldex-text);
  background-color: var(--beldex-panel);
  border: 1px solid var(--beldex-border-strong);

  &__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  &__title {
    display: flex;
    align-items: center;
    gap: var(--beldex-space-2);
    margin: 0;
    // Quasar's global h2 sets a 3.5rem line-height, which stretches the header.
    font-family: var(--beldex-font-sans);
    font-size: 16px;
    font-weight: 600;
    line-height: 1.25;
    letter-spacing: normal;
    .q-icon {
      color: var(--beldex-accent);
    }
  }
  &__lead,
  &__muted {
    margin: 0;
    font-family: var(--beldex-font-mono);
    font-size: 11px;
    color: var(--beldex-text-muted);
  }
  &__card {
    display: flex;
    flex-direction: column;
    gap: var(--beldex-space-3);
    padding: var(--beldex-space-4);
    background-color: var(--beldex-accent-tint);
    border: 1px solid var(--beldex-accent-border-strong);
  }
  &__card-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  &__partner {
    display: flex;
    align-items: center;
    gap: var(--beldex-space-2);
    font-family: var(--beldex-font-sans);
    font-weight: 600;
    img {
      width: 24px;
      height: 24px;
      border-radius: 4px;
    }
  }
  &__amounts {
    display: flex;
    align-items: center;
    gap: var(--beldex-space-5);
    padding-bottom: var(--beldex-space-3);
    border-bottom: 1px solid var(--beldex-divider);
    > div {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    > div {
      min-width: 0;
    }
    strong {
      font-family: var(--beldex-font-display);
      font-size: 16px;
      overflow-wrap: anywhere;
    }
  }
  &__label {
    font-family: var(--beldex-font-mono);
    font-size: 11px;
    color: var(--beldex-text-muted);
    text-transform: uppercase;
    letter-spacing: 0.6px;
  }
  &__accent {
    color: var(--beldex-accent);
  }
  &__rows {
    margin: 0;
    > div {
      display: flex;
      justify-content: space-between;
      padding: 6px 0;
    }
    dt {
      font-family: var(--beldex-font-mono);
      font-size: 11px;
      color: var(--beldex-text-muted);
      text-transform: uppercase;
    }
    dd {
      margin: 0;
      font-family: var(--beldex-font-mono);
      font-size: 12px;
    }
  }
  &__section {
    display: flex;
    flex-direction: column;
    gap: var(--beldex-space-2);
  }
  &__label-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  &__change {
    padding: 0;
    font-family: var(--beldex-font-mono);
    font-size: 11px;
    color: var(--beldex-accent);
    cursor: pointer;
    background: none;
    border: 0;
    &:hover {
      text-decoration: underline;
    }
  }
  &__own {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: var(--beldex-space-3) var(--beldex-space-4);
    background-color: var(--beldex-input-bg);
    border: 1px solid var(--beldex-border-strong);
    > div {
      display: flex;
      flex-direction: column;
      gap: 2px;
      font-family: var(--beldex-font-mono);
      font-size: 12px;
    }
  }
  &__actions {
    display: flex;
    gap: var(--beldex-space-3);
    .q-btn {
      flex: 1;
      text-transform: none;

      // Keep the label and the arrow on one line.
      .q-btn__content {
        flex-wrap: nowrap;
        white-space: nowrap;
      }
    }
  }
  &__next {
    margin: 0;
    font-family: var(--beldex-font-mono);
    font-size: 10px;
    color: #555;
  }
}
</style>
