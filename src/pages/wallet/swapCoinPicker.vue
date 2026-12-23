<template>
  <span class="swap-coin-picker dropdown">
    <button
      type="button"
      class="currency-btn dropdown-send-type justify-between items-center"
      @click.prevent="openPicker"
    >
      <div class="current-name">
        <img
          v-if="isIconLoaded(sendAmounTypeValue)"
          class="currency-coin"
          :src="coinIcon(sendAmounTypeValue)"
          alt=""
        />
        <img
          v-else-if="coinIcon(sendAmounTypeValue)"
          class="coin-preload"
          :src="coinIcon(sendAmounTypeValue)"
          alt=""
          @load="markIconLoaded(coinIcon(sendAmounTypeValue))"
          @error="markIconBroken(coinIcon(sendAmounTypeValue))"
        />
        <span
          v-if="!isIconLoaded(sendAmounTypeValue)"
          class="currency-coin currency-coin--letter"
          :style="avatarStyle(sendAmounTypeValue.name)"
          >{{ avatarLetter(sendAmounTypeValue.name) }}</span
        >
        <span class="ft-semibold">{{ sendAmounTypeValue.name }}</span>
        <span class="currency-name ft-regular">{{
          sendAmounTypeValue.fullName
        }}</span>
      </div>
      <span class="swap-coin-picker__chevron">
        <img src="~assets/icons/swap-coin-chevron.svg" alt="" />
      </span>
    </button>

    <q-dialog v-model="isOpen" @hide="clearSearch">
      <div class="coin-dialog">
        <header class="coin-dialog__title">
          <span>
            {{
              side === "receive"
                ? $t("titles.swap.selectCoinToReceive")
                : $t("titles.swap.selectCoinToSend")
            }}
            <span class="coin-dialog__subtitle">
              ·
              {{
                side === "receive"
                  ? $t("titles.swap.youGet")
                  : $t("titles.swap.youSend")
              }}
            </span>
          </span>
          <button
            type="button"
            class="coin-dialog__close"
            :aria-label="$t('buttons.close')"
            @click="isOpen = false"
          >
            <q-icon name="close" size="16px" />
          </button>
        </header>
        <div class="coin-dialog__search-row">
          <div class="coin-dialog__search">
            <q-icon name="search" size="16px" />
            <input
              ref="searchInput"
              :value="searchText"
              :placeholder="$t('titles.swap.searchTokenPlaceholder')"
              @input="event => setSearchText(event.target.value)"
            />
          </div>
          <button
            type="button"
            class="coin-dialog__close"
            :aria-label="$t('buttons.clear')"
            @click="clearSearchAndFocus"
          >
            <q-icon name="backspace" size="16px" />
          </button>
        </div>

        <div class="coin-dialog__divider" />
        <div class="coin-dialog__label">{{ $t("titles.swap.network") }}</div>
        <div class="coin-dialog__chips">
          <button
            type="button"
            class="coin-chip"
            :class="{
              'coin-chip--active': selectedNetwork === 'all' && !isMoreOpen
            }"
            @click="selectNetwork('all')"
          >
            {{ $t("buttons.all") }}
          </button>
          <button
            v-for="chip in availableChips"
            :key="chip"
            type="button"
            class="coin-chip"
            :class="{
              'coin-chip--active': selectedNetwork === chip && !isMoreOpen
            }"
            @click="selectNetwork(chip)"
          >
            <img
              v-if="coinIconByTicker(chip)"
              :src="coinIconByTicker(chip)"
              alt=""
            />
            {{ chip.toUpperCase() }}
          </button>
          <button
            type="button"
            class="coin-chip"
            :class="{
              'coin-chip--active': isMoreNetworkSelected || isMoreOpen
            }"
          >
            {{
              isMoreNetworkSelected
                ? networkLabel(selectedNetwork)
                : $t("titles.swap.moreNetworks")
            }}
            <q-icon :name="isMoreOpen ? 'remove' : 'add'" size="12px" />
            <q-menu
              v-model="isMoreOpen"
              content-class="coin-dialog__more-menu"
              :offset="[0, 6]"
            >
              <div class="coin-more">
                <div class="coin-dialog__search coin-more__search">
                  <img
                    src="~assets/icons/swap-network-search.svg"
                    alt=""
                    width="14"
                    height="14"
                  />
                  <input
                    v-model="networkSearchText"
                    :placeholder="$t('titles.swap.searchNetwork')"
                  />
                </div>
                <div class="coin-more__list">
                  <button
                    v-for="network in filteredMoreNetworks"
                    :key="network.protocol"
                    type="button"
                    class="coin-more__item"
                    :class="{
                      'coin-more__item--active':
                        selectedNetwork === network.protocol
                    }"
                    @click="selectNetwork(network.protocol)"
                  >
                    <img
                      v-if="coinIconByTicker(network.protocol)"
                      class="coin-more__item-icon"
                      :src="coinIconByTicker(network.protocol)"
                      alt=""
                    />
                    <span
                      v-else
                      class="coin-more__item-icon coin-more__item-avatar"
                      :style="avatarStyle(network.label)"
                      >{{ avatarLetter(network.label) }}</span
                    >
                    <span class="coin-more__item-label">{{
                      network.label
                    }}</span>
                    <span class="coin-more__item-ticker">{{
                      network.protocol.toUpperCase()
                    }}</span>
                  </button>
                </div>
                <div class="coin-more__footer">
                  {{
                    $t("titles.swap.networksShown", {
                      shown: shownNetworkCount,
                      total: allNetworks.length
                    })
                  }}
                </div>
              </div>
            </q-menu>
          </button>
        </div>
        <div class="coin-dialog__label">{{ $t("titles.swap.category") }}</div>
        <div class="coin-dialog__chips">
          <button
            type="button"
            class="coin-chip"
            :class="{ 'coin-chip--active': selectedCategory === 'all' }"
            @click="selectedCategory = 'all'"
          >
            {{ $t("buttons.all") }}
          </button>
          <button
            v-for="category in CATEGORY_CHIPS"
            :key="category"
            type="button"
            class="coin-chip"
            :class="{ 'coin-chip--active': selectedCategory === category }"
            @click="selectedCategory = category"
          >
            <svg
              class="coin-chip__icon"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              stroke-width="1.3"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <template v-if="category === 'rwa'">
                <circle cx="5" cy="8" r="2.5" />
                <path d="M7.5 8H14M12 8v2.5M10 8v1.5" />
              </template>
              <template v-else-if="category === 'private'">
                <rect x="3" y="7" width="10" height="6.5" rx="1" />
                <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
              </template>
              <template v-else>
                <path
                  d="M8 14a4 4 0 0 0 4-4c0-2-1.5-3-2-5-1.5 1-2 2-2 3.2C7 7.5 6 7 5.5 6 4.5 7 4 8.5 4 10a4 4 0 0 0 4 4z"
                />
              </template>
            </svg>
            {{ $t(`titles.swap.category_${category}`) }}
          </button>
        </div>
        <div class="coin-dialog__divider" />

        <div class="coin-dialog__list">
          <template v-for="section in sections">
            <div :key="`head-${section.key}`" class="coin-dialog__list-head">
              <span>{{ section.title }}</span>
              <span v-if="section.countText">{{ section.countText }}</span>
            </div>
            <button
              v-for="(currency, index) in section.items"
              :key="
                `${section.key}-${currency.value}-${currency.protocol}-${index}`
              "
              type="button"
              class="coin-row"
              :class="{ 'coin-row--selected': isSelected(currency) }"
              @click="selectCurrency(currency)"
            >
              <span class="coin-row__icon">
                <span
                  v-if="!isIconLoaded(currency)"
                  class="coin-row__letter"
                  :style="avatarStyle(currency.name)"
                  >{{ avatarLetter(currency.name) }}</span
                >
                <img
                  v-if="coinIcon(currency)"
                  class="coin-row__image"
                  :class="{ 'coin-row__image--loaded': isIconLoaded(currency) }"
                  :src="coinIcon(currency)"
                  alt=""
                  loading="lazy"
                  referrerpolicy="no-referrer"
                  @load="markIconLoaded(coinIcon(currency))"
                  @error="markIconBroken(coinIcon(currency))"
                />
                <img
                  v-if="networkBadge(currency)"
                  class="coin-row__badge"
                  :src="networkBadge(currency)"
                  alt=""
                />
              </span>
              <span class="coin-row__text">
                <span class="coin-row__line">
                  <span class="coin-row__ticker">{{ currency.name }}</span>
                  <span class="coin-row__name">{{ currency.fullName }}</span>
                </span>
                <span class="coin-row__network">{{
                  currency.networkName || currency.protocol
                }}</span>
              </span>
              <span
                v-if="currency.contractAddress"
                class="coin-row__contract"
                >{{ shortContract(currency.contractAddress) }}</span
              >
              <q-icon
                v-if="isSelected(currency)"
                name="check"
                size="16px"
                class="coin-row__check"
              />
            </button>
          </template>
          <div v-if="!hasResults" class="coin-dialog__empty">
            {{ $t("strings.noCoinsFound") }}
          </div>
          <div v-if="isListCapped" class="coin-dialog__hint">
            {{
              $t("titles.swap.resultsCapped", {
                shown: RESULT_LIMIT,
                total: networkFilteredCurrencies.length
              })
            }}
          </div>
        </div>
        <div v-if="exchange === 'swapspace'" class="coin-dialog__hint">
          {{ $t("titles.swap.pasteContractHint") }}
        </div>
      </div>
    </q-dialog>
  </span>
</template>

<script>
import {
  CATEGORY_CHIPS,
  NETWORK_CHIPS,
  POPULAR_COINS,
  hasNetworkChip,
  matchesCategoryChip,
  matchesNetworkChip,
  shortenContractAddress
} from "src/utils/swapspaceOffers";
import {
  getCoinIcon,
  getRemoteCoinIcon,
  getAvatarLetter,
  getAvatarStyle
} from "./swapIcons";

// Rendering thousands of rows (SwapSpace lists ~4,000 coins) makes the dialog
// sluggish; search narrows the list instead.
const RESULT_LIMIT = 150;
const MORE_VISIBLE_ROWS = 8;

// Shared coin picker for every swap provider. Props and events keep the names
// of the dropdown it replaced (currencyDropDown.vue), so swap.vue's logic is
// unchanged.
export default {
  name: "SwapCoinPicker",
  props: {
    filterCurrecyList: {
      type: Array,
      required: true
    },
    privacyCurrency: {
      type: Array,
      default: () => []
    },
    sendAmounTypeValue: {
      type: Object,
      required: true
    },
    exchange: {
      type: String,
      default: ""
    },
    side: {
      type: String,
      default: "send"
    }
  },
  data() {
    return {
      RESULT_LIMIT,
      CATEGORY_CHIPS,
      isOpen: false,
      isMoreOpen: false,
      searchText: "",
      networkSearchText: "",
      selectedNetwork: "all",
      selectedCategory: "all",
      brokenIconUrls: {},
      loadedIconUrls: {}
    };
  },
  computed: {
    currencies() {
      return this.filterCurrecyList || [];
    },
    availableChips() {
      return NETWORK_CHIPS.filter(chip => hasNetworkChip(chip, this.exchange));
    },
    isMoreNetworkSelected() {
      return (
        this.selectedNetwork !== "all" &&
        !this.availableChips.includes(this.selectedNetwork)
      );
    },
    // Every network in the provider's list, with how many coins it has.
    allNetworks() {
      const networks = {};
      for (const currency of this.currencies) {
        const protocol = currency.protocol || "";
        if (!protocol) continue;
        if (!networks[protocol]) {
          networks[protocol] = {
            protocol,
            label: currency.networkName || protocol,
            count: 0
          };
        }
        networks[protocol].count += 1;
      }
      return Object.values(networks).sort(
        (first, second) => second.count - first.count
      );
    },
    filteredMoreNetworks() {
      const query = this.networkSearchText.trim().toLowerCase();
      return this.allNetworks.filter(
        network =>
          !query ||
          network.label.toLowerCase().includes(query) ||
          network.protocol.toLowerCase().includes(query)
      );
    },
    // The footer counts the rows visible without scrolling, as in the design.
    shownNetworkCount() {
      return Math.min(this.filteredMoreNetworks.length, MORE_VISIBLE_ROWS);
    },
    networkFilteredCurrencies() {
      return this.currencies.filter(
        currency =>
          this.matchesNetwork(currency) &&
          matchesCategoryChip(currency, this.selectedCategory)
      );
    },
    isListCapped() {
      return this.networkFilteredCurrencies.length > RESULT_LIMIT;
    },
    popularCurrencies() {
      const popular = [];
      for (const [ticker, chip] of POPULAR_COINS) {
        const currency = this.currencies.find(
          item =>
            (item.ticker || item.value) === ticker &&
            (chip === "bdx"
              ? ["bdx", "beldex"].includes(String(item.protocol).toLowerCase())
              : matchesNetworkChip(item, chip, this.exchange))
        );
        if (currency) popular.push(currency);
      }
      return popular;
    },
    sections() {
      const results = this.networkFilteredCurrencies.slice(0, RESULT_LIMIT);
      const resultsTitle =
        this.selectedNetwork === "all"
          ? this.$t("titles.swap.allTokens")
          : this.$t("titles.swap.resultsOn", {
              network: this.networkLabel(this.selectedNetwork)
            });
      const resultsSection = {
        key: "results",
        title: resultsTitle,
        countText: this.$t("titles.swap.foundCount", {
          count: this.networkFilteredCurrencies.length
        }),
        items: results
      };
      if (
        this.searchText ||
        this.selectedNetwork !== "all" ||
        this.selectedCategory !== "all"
      ) {
        return [resultsSection];
      }
      const sections = [];
      if (this.popularCurrencies.length) {
        sections.push({
          key: "popular",
          title: this.$t("titles.swap.mostPopular"),
          countText: this.$t("titles.swap.tokensCount", {
            count: this.currencies.length
          }),
          items: this.popularCurrencies
        });
      }
      if (this.privacyCurrency && this.privacyCurrency.length) {
        sections.push({
          key: "privacy",
          title: this.$t("strings.privacyCurrencies"),
          items: this.privacyCurrency
        });
      }
      sections.push(resultsSection);
      return sections;
    },
    hasResults() {
      return this.sections.some(section => section.items.length);
    }
  },
  methods: {
    openPicker() {
      this.isOpen = true;
      this.$nextTick(() => this.$refs.searchInput?.focus());
    },
    matchesNetwork(currency) {
      if (this.selectedNetwork === "all") return true;
      if (this.availableChips.includes(this.selectedNetwork)) {
        return matchesNetworkChip(
          currency,
          this.selectedNetwork,
          this.exchange
        );
      }
      return currency.protocol === this.selectedNetwork;
    },
    selectNetwork(network) {
      this.selectedNetwork = network;
      this.isMoreOpen = false;
    },
    networkLabel(network) {
      if (this.availableChips.includes(network)) return network.toUpperCase();
      const match = this.allNetworks.find(item => item.protocol === network);
      return match ? match.label : network;
    },
    isSelected(currency) {
      const current = this.sendAmounTypeValue || {};
      return (
        currency.value === current.value &&
        (currency.protocol || "") === (current.protocol || "")
      );
    },
    coinIcon(currency) {
      const iconUrl =
        getCoinIcon(currency?.ticker || currency?.value) ||
        getRemoteCoinIcon(currency?.image);
      // A failed image falls back to the letter avatar.
      return iconUrl && !this.brokenIconUrls[iconUrl] ? iconUrl : null;
    },
    isIconLoaded(currency) {
      const iconUrl = this.coinIcon(currency);
      return Boolean(iconUrl && this.loadedIconUrls[iconUrl]);
    },
    markIconLoaded(iconUrl) {
      if (iconUrl) this.$set(this.loadedIconUrls, iconUrl, true);
    },
    markIconBroken(iconUrl) {
      if (iconUrl) this.$set(this.brokenIconUrls, iconUrl, true);
    },
    coinIconByTicker(ticker) {
      return getCoinIcon(ticker);
    },
    // Small network mark on token rows (e.g. USDT on BNB).
    networkBadge(currency) {
      const chip = this.availableChips.find(networkChip =>
        matchesNetworkChip(currency, networkChip, this.exchange)
      );
      if (!chip || chip === (currency.ticker || currency.value)) return null;
      return getCoinIcon(chip);
    },
    avatarLetter(name) {
      return getAvatarLetter(name);
    },
    avatarStyle(name) {
      return getAvatarStyle(name);
    },
    shortContract(contractAddress) {
      return shortenContractAddress(contractAddress);
    },
    setSearchText(text) {
      this.searchText = text;
      this.$emit("searchCurrency", text);
    },
    clearSearch() {
      this.networkSearchText = "";
      if (this.searchText) {
        this.searchText = "";
        this.$emit("searchCurrency", "");
      }
    },
    clearSearchAndFocus() {
      this.setSearchText("");
      this.$refs.searchInput?.focus();
    },
    selectCurrency(currency) {
      this.$emit("sendAmounType", currency);
      this.$emit("sendAmountValidator");
      this.isOpen = false;
    }
  }
};
</script>

<style lang="scss">
.coin-preload {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
  pointer-events: none;
}
.coin-dialog {
  display: flex;
  flex-direction: column;
  gap: var(--beldex-space-3);
  width: 520px;
  max-width: 92vw;
  max-height: 80vh;
  padding: var(--beldex-space-5);
  color: var(--beldex-text);
  background-color: var(--beldex-panel);
  border: 1px solid var(--beldex-border-strong);
  box-shadow: var(--beldex-shadow-panel);

  &__title {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: var(--beldex-font-sans);
    font-size: 14px;
    font-weight: 600;
  }
  &__title &__close {
    width: 28px;
    height: 28px;
  }
  &__subtitle {
    font-family: var(--beldex-font-mono);
    font-size: 11px;
    font-weight: 400;
    color: var(--beldex-text-muted);
  }
  &__search-row {
    display: flex;
    gap: var(--beldex-space-2);
  }
  &__search {
    display: flex;
    flex: 1;
    align-items: center;
    gap: var(--beldex-space-2);
    height: 44px;
    padding: 0 var(--beldex-space-3);
    color: var(--beldex-text-muted);
    background-color: var(--beldex-input-bg);
    border: 1px solid var(--beldex-accent);
    input {
      flex: 1;
      min-width: 0;
      font-family: var(--beldex-font-mono);
      font-size: 13px;
      color: var(--beldex-text);
      height: 100%;
      padding: 0;
      background: transparent;
      // Beat the global input focus ring: the box already shows the border.
      border: 0 !important;
      box-shadow: none !important;
      outline: none !important;
    }
  }
  &__close {
    width: 44px;
    height: 44px;
    color: var(--beldex-text);
    cursor: pointer;
    background-color: var(--beldex-input-bg);
    border: 1px solid var(--beldex-border-strong);
  }
  &__divider {
    height: 1px;
    background-color: var(--beldex-divider);
  }
  &__label,
  &__list-head {
    font-family: var(--beldex-font-mono);
    font-size: 11px;
    color: var(--beldex-text-muted);
    text-transform: uppercase;
    letter-spacing: 0.6px;
  }
  &__list-head {
    display: flex;
    justify-content: space-between;
    padding: var(--beldex-space-2) 0;
    // The token count only; `:last-child` also hit a lone section title.
    span + span {
      text-transform: none;
    }
  }
  &__chips {
    display: flex;
    flex-wrap: wrap;
    gap: var(--beldex-space-2);
  }
  &__list {
    flex: 1;
    min-height: 120px;
    overflow-y: auto;
  }
  &__empty,
  &__hint {
    padding: var(--beldex-space-2) 0;
    font-family: var(--beldex-font-mono);
    font-size: 11px;
    color: var(--beldex-text-muted);
  }
}

.swap-coin-picker__chevron {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  img {
    width: 8.5px;
    height: 5px;
  }
}

.coin-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding: 0 12px;
  font-family: var(--beldex-font-mono);
  font-size: 12px;
  color: var(--beldex-text);
  cursor: pointer;
  background-color: var(--beldex-input-bg);
  border: 1px solid var(--beldex-border-strong);
  img {
    width: 16px;
    height: 16px;
  }
  &__icon {
    flex: none;
    width: 14px;
    height: 14px;
  }
  &:hover,
  &--active {
    color: var(--beldex-accent-glow);
    background-color: var(--beldex-accent-bg);
    border-color: var(--beldex-accent);
  }
}

.coin-row {
  display: flex;
  align-items: center;
  gap: var(--beldex-space-3);
  width: 100%;
  padding: var(--beldex-space-2) var(--beldex-space-2);
  color: var(--beldex-text);
  text-align: left;
  cursor: pointer;
  background: transparent;
  border: 0;
  &:hover,
  &--selected {
    background-color: var(--beldex-hover-fill);
  }
  &__icon {
    position: relative;
    flex: none;
    width: 28px;
    height: 28px;
    // Not the chain badge: this selector would outrank its 17px size.
    > img:not(.coin-row__badge) {
      width: 28px;
      height: 28px;
    }
  }
  // Stays invisible over the letter avatar until the image has loaded.
  &__image {
    position: absolute;
    top: 0;
    left: 0;
    border-radius: 50%;
    opacity: 0;
    &--loaded {
      opacity: 1;
    }
  }
  &__letter {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    font-family: var(--beldex-font-mono);
    font-size: 12px;
    font-weight: 700;
    color: #fff;
    border-radius: 50%;
  }
  &__badge {
    position: absolute;
    right: -5px;
    bottom: -5px;
    width: 17px;
    height: 17px;
    // The ring separates the badge from the coin; the fill keeps a
    // transparent badge from showing the coin through it.
    background-color: var(--beldex-panel);
    border: 2px solid var(--beldex-panel);
    border-radius: 50%;
    object-fit: contain;
  }
  &__text {
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
  }
  &__line {
    display: flex;
    gap: var(--beldex-space-2);
    font-size: 12px;
  }
  &__ticker {
    font-family: var(--beldex-font-mono);
    font-weight: 700;
  }
  &--selected &__ticker {
    color: var(--beldex-accent);
  }
  &__name,
  &__network,
  &__contract {
    overflow: hidden;
    font-family: var(--beldex-font-mono);
    font-size: 11px;
    color: var(--beldex-text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  &__check {
    color: var(--beldex-accent);
  }
}

// The global .q-menu has rounded corners and clips its content, which cut the
// square corners off the .coin-more border.
.q-menu.coin-dialog__more-menu {
  background: transparent;
  border-radius: 0;
}

.coin-more {
  display: flex;
  flex-direction: column;
  gap: var(--beldex-space-2);
  width: 300px;
  padding: var(--beldex-space-3);
  background-color: var(--beldex-panel);
  border: 1px solid var(--beldex-border-strong);
  &__search {
    // The column flex container shrank the box to ~20px; keep its full size.
    flex: none;
    height: 38px;
    padding: 0 10px;
    background-color: #0b0b0b;
    border-color: #333;
    input {
      font-size: 11px;
      &::placeholder {
        color: #555;
      }
    }
  }
  &__footer {
    flex: none;
    padding-top: var(--beldex-space-2);
    font-family: var(--beldex-font-mono);
    font-size: 10px;
    color: var(--beldex-text-muted);
    border-top: 1px solid var(--beldex-border-strong);
  }
  &__list {
    max-height: 248px;
    overflow-y: auto;
  }
  &__item {
    display: flex;
    align-items: center;
    gap: var(--beldex-space-2);
    width: 100%;
    height: 31px;
    padding: 0 var(--beldex-space-2);
    text-align: left;
    font-family: var(--beldex-font-mono);
    font-size: 12px;
    color: var(--beldex-text);
    cursor: pointer;
    background: transparent;
    border: 0;
    &:hover,
    &--active {
      background-color: var(--beldex-hover-fill);
    }
  }
  &__item-icon {
    flex: none;
    width: 18px;
    height: 18px;
    border-radius: 50%;
  }
  &__item-avatar {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 10px;
  }
  &__item-label {
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  &__item-ticker {
    font-size: 10px;
    color: var(--beldex-text-muted);
  }
}
</style>
