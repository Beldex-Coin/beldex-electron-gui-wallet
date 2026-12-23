<template>
  <div class="swap-offers">
    <div class="swap-offers__head">
      <div class="swap-offers__title-group">
        <button
          type="button"
          class="beldex-icon-btn"
          :aria-label="$t('buttons.back')"
          @click="$emit('back')"
        >
          <span class="beldex-icon-btn__glyph">←</span>
        </button>
        <h2 class="swap-offers__title">{{ $t("titles.swap.chooseOffer") }}</h2>
      </div>
      <div class="swap-offers__head-actions">
        <span class="swap__refresh">
          <q-icon name="schedule" size="14px" />
          {{ $t("titles.swap.ratesRefreshIn", { seconds: refreshSeconds }) }}
        </span>
        <div class="beldex-segmented" role="tablist">
          <button
            v-for="filterOption in filterOptions"
            :key="filterOption.value"
            type="button"
            role="tab"
            class="beldex-segmented__item"
            :class="{
              'beldex-segmented__item--active':
                rateFilter === filterOption.value
            }"
            :aria-selected="rateFilter === filterOption.value"
            @click="rateFilter = filterOption.value"
          >
            <span
              v-if="rateFilter === filterOption.value"
              class="beldex-segmented__dot"
            />
            {{ $t(filterOption.label) }}
          </button>
        </div>
      </div>
    </div>

    <div class="swap-offers__summary">
      <div class="swap-offers__summary-block">
        <span class="swap-offers__label">{{ $t("titles.swap.youSend") }}</span>
        <span class="swap-offers__amount">{{ amountFrom }} {{ fromName }}</span>
      </div>
      <span class="swap-offers__summary-sep" />
      <div class="swap-offers__summary-block swap-offers__summary-block--grow">
        <span class="swap-offers__label">{{ youGetLabel }}</span>
        <span class="swap-offers__amount swap-offers__amount--accent">
          <template v-if="bestOffer">
            {{ bestOffer.fixed ? "" : "≈" }}
            {{ formatAmount(bestOffer.amountTo) }} {{ toName }}
          </template>
          <template v-else>--</template>
        </span>
      </div>
      <button
        type="button"
        class="swap-offers__edit"
        @click="$emit('editPair')"
      >
        <svg
          class="swap-offers__edit-icon"
          viewBox="0 0 24 24"
          width="12"
          height="12"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z" />
        </svg>
        {{ $t("titles.swap.editPair") }}
      </button>
    </div>

    <div class="swap-offers__meta">
      <span>{{ countText }}</span>
      <span class="swap-offers__sort">
        {{ $t("titles.swap.sortLabel") }}:
        {{
          sortOrder === "fastest"
            ? $t("titles.swap.sortFastest")
            : $t("titles.swap.sortBestRate")
        }}
        <img
          class="swap-offers__sort-arrow"
          :class="{ 'swap-offers__sort-arrow--open': isSortMenuOpen }"
          src="~assets/icons/swap-sort-chevron.svg"
          alt=""
        />
        <q-menu v-model="isSortMenuOpen" :offset="[0, 4]" auto-close>
          <div class="swap-offers__sort-menu">
            <button type="button" @click="sortOrder = 'bestRate'">
              {{ $t("titles.swap.sortBestRate") }}
            </button>
            <button type="button" @click="sortOrder = 'fastest'">
              {{ $t("titles.swap.sortFastest") }}
            </button>
          </div>
        </q-menu>
      </span>
    </div>

    <div
      v-if="rateFilter !== 'all'"
      class="swap-offers__banner"
      :class="{ 'swap-offers__banner--fixed': rateFilter === 'fixed' }"
    >
      <q-icon
        :name="rateFilter === 'fixed' ? 'lock' : 'trending_up'"
        size="14px"
      />
      {{
        rateFilter === "fixed"
          ? $t("titles.swap.fixedRateGuaranteed")
          : $t("titles.swap.floatRateNotice")
      }}
    </div>

    <div v-if="isLoading" class="swap-offers__empty">
      <beldex-spinner color="primary" size="24px" />
    </div>
    <div v-else-if="visibleOffers.length === 0" class="swap-offers__empty">
      {{ $t("titles.swap.offersEmpty") }}
    </div>
    <div v-else class="swap-offers__list">
      <div
        v-for="(offer, index) in visibleOffers"
        :key="`${offer.partner}-${offer.fixed}-${index}`"
        class="swap-offer"
        :class="{
          'swap-offer--disabled': !offer.available
        }"
      >
        <span class="swap-offer__logo">
          <img
            v-if="partnerIcon(offer.partner)"
            :src="partnerIcon(offer.partner)"
            alt=""
          />
          <span
            v-else
            class="swap-offer__letter"
            :style="avatarStyle(partnerName(offer))"
            >{{ avatarLetter(partnerName(offer)) }}</span
          >
        </span>
        <div class="swap-offer__info">
          <div class="swap-offer__name-row">
            <span class="swap-offer__name">{{ partnerName(offer) }}</span>
            <span v-if="offer === bestOffer" class="swap-offer__tag">
              {{
                rateFilter === "fixed"
                  ? $t("titles.swap.bestFixed")
                  : $t("titles.swap.topRate")
              }}
            </span>
            <span
              v-if="offer === fastestOffer"
              class="swap-offer__tag swap-offer__tag--fast"
              >{{ $t("titles.swap.fastest") }}</span
            >
          </div>
          <div class="swap-offer__meta-row">
            <span>
              <span class="swap-offer__meta-label">{{
                $t("titles.swap.rate")
              }}</span>
              <template v-if="offer.fixed">
                <q-icon name="lock" size="11px" />
                {{ $t("titles.swap.fixedLabel") }}
              </template>
              <template v-else>~ {{ $t("titles.swap.floatLabel") }}</template>
            </span>
            <span v-if="offer.eta">
              <span class="swap-offer__meta-label">{{
                $t("titles.swap.eta")
              }}</span>
              {{
                $t("titles.swap.etaMinutes", { duration: formatEta(offer.eta) })
              }}
            </span>
          </div>
        </div>
        <div class="swap-offer__get">
          <template v-if="offer.available">
            <span class="swap-offer__get-label">{{
              $t("titles.swap.youGet")
            }}</span>
            <span class="swap-offer__get-amount"
              >{{ formatAmount(offer.amountTo) }} {{ toName }}</span
            >
          </template>
          <template v-else>
            <span class="swap-offer__get-label">{{
              $t("titles.swap.unavailable")
            }}</span>
            <span class="swap-offer__get-limit">{{
              unavailableText(offer)
            }}</span>
          </template>
        </div>
        <q-btn
          class="swap-offer__btn"
          unelevated
          no-caps
          :disable="!offer.available"
          icon-right="arrow_forward"
          :label="$t('titles.swap.exchange')"
          @click="$emit('select', offer)"
        />
      </div>
    </div>
  </div>
</template>

<script>
import {
  filterOffersByRate,
  pickBestOffer,
  pickFastestOffer,
  sortOffers
} from "src/utils/swapspaceOffers";
import { getPartnerIcon, getAvatarLetter, getAvatarStyle } from "./swapIcons";

export default {
  name: "SwapOffers",
  props: {
    offers: {
      type: Array,
      required: true
    },
    partners: {
      type: Object,
      default: () => ({})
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
    refreshSeconds: {
      type: Number,
      default: 0
    },
    isLoading: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      rateFilter: "all",
      sortOrder: "bestRate",
      isSortMenuOpen: false,
      filterOptions: [
        { value: "all", label: "titles.swap.offersAll" },
        { value: "float", label: "titles.swap.offersFloat" },
        { value: "fixed", label: "titles.swap.offersFixed" }
      ]
    };
  },
  computed: {
    filteredOffers() {
      return filterOffersByRate(this.offers, this.rateFilter);
    },
    visibleOffers() {
      return sortOffers(this.filteredOffers, this.sortOrder);
    },
    bestOffer() {
      return pickBestOffer(this.filteredOffers, this.rateFilter);
    },
    fastestOffer() {
      return pickFastestOffer(this.filteredOffers);
    },
    youGetLabel() {
      if (this.rateFilter === "fixed")
        return this.$t("titles.swap.youGetBestFixed");
      if (this.rateFilter === "float")
        return this.$t("titles.swap.youGetBestFloat");
      return this.$t("titles.swap.youGetBest");
    },
    countText() {
      const count = this.filteredOffers.length;
      let countLabel;
      if (this.rateFilter === "float") {
        countLabel = this.$tc("titles.swap.floatOffersCount", count, { count });
      } else if (this.rateFilter === "fixed") {
        countLabel = this.$tc("titles.swap.fixedOffersCount", count, { count });
      } else {
        countLabel = this.$tc("titles.swap.offersCount", count, { count });
      }
      const sortLabel =
        this.sortOrder === "fastest"
          ? this.$t("titles.swap.sortedByFastest")
          : this.$t("titles.swap.sortedByBestRate");
      return `${countLabel} · ${sortLabel}`;
    }
  },
  methods: {
    partnerName(offer) {
      return this.partners[offer.partner]?.name || offer.partner;
    },
    partnerIcon(partnerPath) {
      return getPartnerIcon(partnerPath);
    },
    avatarLetter(name) {
      return getAvatarLetter(name);
    },
    avatarStyle(name) {
      return getAvatarStyle(name);
    },
    // An offer can only be chosen when the partner's own terms can be linked
    // in the agreement checkbox.
    formatAmount(amount) {
      return Number(amount).toLocaleString("en-US", {
        maximumFractionDigits: 4
      });
    },
    formatEta(eta) {
      return String(eta).replace("-", "–");
    },
    unavailableText(offer) {
      if (offer.unavailableReason === "belowMin") {
        return this.$t("titles.swap.offerBelowMin", {
          amount: offer.min,
          coin: this.fromName
        });
      }
      if (offer.unavailableReason === "aboveMax") {
        return this.$t("titles.swap.offerAboveMax", {
          amount: offer.max,
          coin: this.fromName
        });
      }
      return this.$t("titles.swap.noQuote");
    }
  }
};
</script>

<style lang="scss">
.swap-offers {
  display: flex;
  flex-direction: column;
  gap: var(--beldex-space-4);
  color: var(--beldex-text);

  &__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: var(--beldex-space-3);
    border-bottom: 1px solid var(--beldex-divider);
  }
  &__title-group,
  &__head-actions {
    display: flex;
    align-items: center;
    gap: var(--beldex-space-3);
  }
  &__title {
    margin: 0;
    font-family: var(--beldex-font-sans);
    font-size: 14px;
    font-weight: 600;
    line-height: 20px;
  }
  &__banner {
    display: flex;
    align-items: center;
    gap: var(--beldex-space-2);
    padding: var(--beldex-space-3) var(--beldex-space-4);
    font-family: var(--beldex-font-mono);
    font-size: 11px;
    color: var(--beldex-text);
    background-color: var(--beldex-panel-sunken);
    border: 1px solid var(--beldex-border);
    &--fixed {
      background-color: var(--beldex-accent-bg);
      border-color: var(--beldex-accent-border);
    }
  }
  &__summary {
    display: flex;
    align-items: center;
    gap: var(--beldex-space-6);
    padding: var(--beldex-space-3) var(--beldex-space-4);
    background-color: var(--beldex-panel-sunken);
    border: 1px solid var(--beldex-border);
  }
  &__summary-block {
    display: flex;
    flex-direction: column;
    gap: 4px;
    &--grow {
      flex: 1;
    }
  }
  &__summary-sep {
    width: 1px;
    height: 36px;
    background-color: var(--beldex-border);
  }
  &__label {
    font-family: var(--beldex-font-mono);
    font-size: 11px;
    color: var(--beldex-text-muted);
    text-transform: uppercase;
    letter-spacing: 0.6px;
  }
  &__amount {
    font-family: var(--beldex-font-display);
    font-size: 18px;
    &--accent {
      color: var(--beldex-accent);
    }
  }
  &__edit {
    display: flex;
    align-items: center;
    gap: 6px;
    font-family: var(--beldex-font-mono);
    font-size: 12px;
    color: var(--beldex-accent);
    cursor: pointer;
    background: transparent;
    border: 0;
  }
  &__edit-icon {
    flex-shrink: 0;
  }
  &__meta {
    display: flex;
    justify-content: space-between;
    font-family: var(--beldex-font-mono);
    font-size: 11px;
    color: var(--beldex-text-muted);
  }
  &__sort {
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--beldex-text);
    cursor: pointer;
  }
  &__sort-arrow {
    transition: transform 0.15s ease;
    &--open {
      transform: rotate(180deg);
    }
  }
  &__sort-menu {
    display: flex;
    flex-direction: column;
    background-color: var(--beldex-panel);
    button {
      padding: var(--beldex-space-2) var(--beldex-space-4);
      font-family: var(--beldex-font-mono);
      font-size: 12px;
      color: var(--beldex-text);
      text-align: left;
      cursor: pointer;
      background: transparent;
      border: 0;
      &:hover {
        background-color: var(--beldex-hover-fill);
      }
    }
  }
  &__list {
    display: flex;
    flex-direction: column;
    gap: var(--beldex-space-2);
  }
  &__empty {
    display: flex;
    justify-content: center;
    padding: var(--beldex-space-6);
    font-family: var(--beldex-font-mono);
    font-size: 12px;
    color: var(--beldex-text-muted);
  }
}

.swap-offer {
  display: flex;
  align-items: center;
  gap: var(--beldex-space-4);
  min-height: 80px;
  padding: 14px var(--beldex-space-4);
  background-color: var(--beldex-input-bg);
  border: 1px solid var(--beldex-border-strong);

  &:hover:not(&--disabled) {
    background-color: var(--beldex-accent-tint);
    border-color: var(--beldex-accent-border-strong);
  }
  &--disabled {
    opacity: 0.5;
  }
  &__logo {
    flex: none;
    width: 36px;
    height: 36px;
    overflow: hidden;
    background-color: var(--beldex-panel-raised);
    border-radius: 6px;
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }
  &__letter {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    font-family: var(--beldex-font-mono);
    font-weight: 700;
    color: #fff;
  }
  &__info {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 6px;
    min-width: 0;
  }
  &__name-row {
    display: flex;
    align-items: center;
    gap: var(--beldex-space-2);
  }
  &__name {
    font-family: var(--beldex-font-sans);
    font-size: 14px;
    font-weight: 600;
  }
  &__tag {
    padding: 2px 6px;
    font-family: var(--beldex-font-mono);
    font-size: 10px;
    color: var(--beldex-accent);
    background-color: var(--beldex-accent-bg);
    border: 1px solid var(--beldex-accent-border);
    &--fast {
      color: #5c9eff;
      background-color: rgba(92, 158, 255, 0.12);
      border-color: rgba(92, 158, 255, 0.35);
    }
  }
  &__meta-row {
    display: flex;
    gap: 18px;
    font-family: var(--beldex-font-mono);
    font-size: 11px;
  }
  &__meta-label {
    margin-right: 6px;
    color: var(--beldex-text-muted);
  }
  &__warn {
    color: var(--beldex-warning);
  }
  &__get {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 4px;
    white-space: nowrap;
  }
  &__get-label {
    font-family: var(--beldex-font-mono);
    font-size: 11px;
    color: var(--beldex-text-muted);
  }
  &__get-amount {
    font-family: var(--beldex-font-mono);
    font-size: 15px;
    font-weight: 700;
  }
  &__get-limit {
    font-family: var(--beldex-font-mono);
    font-size: 12px;
    font-weight: 700;
    color: var(--beldex-text-muted);
  }
  &__btn.q-btn {
    width: 120px;
    height: 36px;
    font-family: var(--beldex-font-sans);
    font-size: 12px;
    font-weight: 600;
    color: var(--beldex-text);
    background-color: var(--beldex-panel-raised);
    border: 1px solid var(--beldex-border-strong);
    border-radius: 0;

    // Label and arrow sit on one line (Quasar wraps them in a 120px button).
    .q-btn__wrapper {
      padding: 0 12px;
    }

    .q-btn__content {
      flex-wrap: nowrap;
      white-space: nowrap;
    }
  }
  &:hover:not(&--disabled) &__btn.q-btn {
    color: var(--beldex-btn-primary-text);
    background-color: var(--beldex-btn-primary-bg);
  }
}
</style>
