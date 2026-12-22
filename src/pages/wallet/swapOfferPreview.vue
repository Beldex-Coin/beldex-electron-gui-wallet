<template>
  <div class="swap-offer-preview">
    <dl class="swap-offer-preview__rows">
      <div class="swap-offer-preview__row">
        <dt>{{ $t("titles.swap.youSend") }}</dt>
        <dd>{{ sendAmount > 0 ? sendAmount : 0 }} {{ fromName }}</dd>
      </div>
      <div class="swap-offer-preview__row">
        <dt>
          {{
            isFixed
              ? $t("titles.swap.fixedRate")
              : $t("titles.swap.exchangeRate")
          }}
        </dt>
        <dd class="uppercase">
          1 {{ fromName }} {{ isFixed ? "=" : "≈" }}
          {{ rate ? formatRate(rate) : "--" }} {{ toName }}
          <span v-if="fixedRateHint" class="swap-offer-preview__hint">
            {{ fixedRateHint }}
          </span>
        </dd>
      </div>
      <div v-if="partnerName" class="swap-offer-preview__row">
        <dt>{{ $t("titles.swap.partner") }}</dt>
        <dd>{{ partnerName }}</dd>
      </div>
      <div v-if="exchangeName" class="swap-offer-preview__row">
        <dt>{{ $t("titles.swap.exchange") }}</dt>
        <dd>{{ exchangeName }}</dd>
      </div>
      <div v-if="eta" class="swap-offer-preview__row">
        <dt>{{ $t("titles.swap.eta") }}</dt>
        <dd>{{ $t("titles.swap.etaMinutes", { duration: eta }) }}</dd>
      </div>
      <div v-if="exchangeFee !== null" class="swap-offer-preview__row">
        <dt>{{ $t("titles.swap.exchangefee") }}</dt>
        <dd class="uppercase">{{ exchangeFee }} {{ toName }}</dd>
      </div>
      <div v-if="networkFee !== null" class="swap-offer-preview__row">
        <dt>{{ $t("titles.swap.networkFee") }}</dt>
        <dd class="uppercase">{{ networkFee }} {{ toName }}</dd>
      </div>
      <div v-if="feesText" class="swap-offer-preview__row">
        <dt>{{ $t("titles.swap.fees") }}</dt>
        <dd class="swap-offer-preview__fees">{{ feesText }}</dd>
      </div>
      <div v-if="confirmations !== null" class="swap-offer-preview__row">
        <dt>{{ $t("titles.swap.confirmations") }}</dt>
        <dd>{{ $t("titles.swap.blocksCount", { count: confirmations }) }}</dd>
      </div>
    </dl>
    <div class="swap-offer-preview__total">
      <span>{{ $t("titles.swap.youGet") }}</span>
      <strong class="uppercase">
        {{ amountTo && !isFixed ? "≈" : "" }}
        {{ amountTo ? formatAmount(amountTo) : "--" }} {{ toName }}
      </strong>
    </div>
  </div>
</template>

<script>
// The Offer preview panel of the swap screen, shared by every provider.
// Optional rows (exchange, ETA, fees, confirmations) show only when given.
export default {
  name: "SwapOfferPreview",
  props: {
    sendAmount: {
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
    rate: {
      type: [Number, String],
      default: null
    },
    isFixed: {
      type: Boolean,
      default: false
    },
    fixedRateHint: {
      type: String,
      default: ""
    },
    exchangeName: {
      type: String,
      default: ""
    },
    partnerName: {
      type: String,
      default: ""
    },
    eta: {
      type: String,
      default: ""
    },
    exchangeFee: {
      type: String,
      default: null
    },
    networkFee: {
      type: String,
      default: null
    },
    feesText: {
      type: String,
      default: ""
    },
    confirmations: {
      type: Number,
      default: null
    },
    amountTo: {
      type: [Number, String],
      default: null
    }
  },
  methods: {
    formatRate(rate) {
      return Number(rate).toFixed(8);
    },
    formatAmount(amount) {
      return Number(amount).toFixed(8);
    }
  }
};
</script>

<style lang="scss">
.swap-offer-preview {
  display: flex;
  flex-direction: column;
  gap: var(--beldex-space-5);

  &__rows {
    margin: 0;
  }
  &__row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--beldex-space-3);
    padding: 12px 0;
    border-bottom: 1px solid var(--beldex-divider);
    dt {
      font-family: var(--beldex-font-mono);
      font-size: 11px;
      color: var(--beldex-text-muted);
      text-transform: uppercase;
      letter-spacing: 0.6px;
    }
    dd {
      margin: 0;
      font-family: var(--beldex-font-mono);
      font-size: 12px;
      color: var(--beldex-text);
      text-align: right;
    }
  }
  &__fees {
    max-width: 60%;
    font-size: 11px !important;
  }
  &__hint {
    display: block;
    font-size: 10px;
    color: var(--beldex-text-muted);
    text-transform: none;
  }
  &__total {
    display: flex;
    align-items: center;
    justify-content: space-between;
    span {
      font-family: var(--beldex-font-mono);
      font-size: 11px;
      color: var(--beldex-text);
      text-transform: uppercase;
      letter-spacing: 0.6px;
    }
    strong {
      font-family: var(--beldex-font-mono);
      font-size: 16px;
      color: var(--beldex-accent);
    }
  }
}
</style>
