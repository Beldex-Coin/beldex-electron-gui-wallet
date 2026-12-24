<template>
  <!-- Activity ledger -->
  <q-page class="activity">
    <section v-if="!txnDetails" class="activity__ledger">
      <div class="activity__head">
        <div class="activity__title-group">
          <h2 class="activity__title">{{ $t("titles.activityLedger") }}</h2>
          <span v-if="tx_list.length !== 0" class="beldex-chip">{{
            $t("strings.transactions.recentCount", { count: recentTxCount })
          }}</span>
        </div>
        <div class="beldex-filter-tabs" role="tablist">
          <button
            v-for="tab in [
              { value: 'all', label: $t('strings.transactions.types.all') },
              { value: 'in', label: $t('strings.transactions.tabs.incoming') },
              { value: 'out', label: $t('strings.transactions.tabs.outgoing') }
            ]"
            :key="tab.value"
            type="button"
            role="tab"
            class="beldex-filter-tabs__item"
            :class="{
              'beldex-filter-tabs__item--active': tx_type === tab.value
            }"
            :aria-selected="tx_type === tab.value ? 'true' : 'false'"
            @click="tx_type = tab.value"
          >
            {{ tab.label }}
          </button>
        </div>
      </div>

      <div v-if="tx_list.length !== 0" class="activity__toolbar">
        <BeldexField class="activity__search">
          <svg
            class="activity__search-icon"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            aria-hidden="true"
          >
            <circle cx="6.75" cy="6.75" r="6.25" />
            <path d="M11.25 11.25L15.5 15.5" />
          </svg>
          <q-input
            v-model="tx_filter"
            :placeholder="$t('placeholders.filterTx')"
            :aria-label="$t('fieldLabels.filter')"
            dark
            borderless
            dense
          />
        </BeldexField>

        <!-- Date-range filter -->
        <button
          type="button"
          class="activity__icon-btn"
          :class="{ 'activity__icon-btn--active': hasDateRange }"
          :aria-label="$t('strings.transactions.filterByDate')"
        >
          <svg
            class="activity__calendar-icon"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path d="M0.5 2.5H15.5V15.5H0.5V2.5Z" />
            <path d="M0.5 6.5H15.5M4.5 0V4.5M11.5 0V4.5" />
          </svg>
          <q-tooltip
            anchor="bottom middle"
            self="top middle"
            :offset="[0, 8]"
            >{{ $t("strings.transactions.filterByDate") }}</q-tooltip
          >
          <q-popup-proxy
            ref="dateRangeProxy"
            transition-show="scale"
            transition-hide="scale"
            @before-show="onDateRangePopupShow"
          >
            <div class="date-range-popup">
              <div class="row date-range-summary">
                <div class="col date-range-summary-item">
                  <div class="date-range-summary-label">
                    {{ $t("fieldLabels.startDate") }}
                  </div>
                  <div class="date-range-summary-value">
                    {{ startDateLabel }}
                  </div>
                </div>
                <div class="col date-range-summary-item">
                  <div class="date-range-summary-label">
                    {{ $t("fieldLabels.endDate") }}
                  </div>
                  <div class="date-range-summary-value">
                    {{ endDateLabel }}
                  </div>
                </div>
              </div>
              <q-date
                :value="qDateValue"
                class="beldex-date"
                range
                minimal
                no-unset
                :options="dateRangeOptions"
                :default-year-month="viewedYearMonth"
                @input="onDraftDateRangeInput"
                @range-start="onRangeStart"
                @range-end="onRangeEnd"
                @navigation="onCalendarNavigation"
              />
              <div class="row items-center justify-end q-gutter-sm q-pa-sm">
                <q-btn
                  v-if="hasDraftDateRange || hasDateRange"
                  v-close-popup
                  flat
                  :label="$t('buttons.clear')"
                  color="white"
                  @click="clearDateRange"
                />
                <q-btn
                  v-close-popup
                  flat
                  :label="dateRangeActionLabel"
                  color="white"
                  @click="applyDateRange"
                />
              </div>
            </div>
          </q-popup-proxy>
        </button>

        <q-select
          v-model="tx_type"
          :options="tx_type_options"
          class="activity__type"
          borderless
          dense
          dark
          emit-value
          map-options
          hide-dropdown-icon
          :aria-label="$t('fieldLabels.filter')"
          popup-content-class="beldex-menu beldex-menu--compact beldex-menu--filter"
          menu-anchor="bottom right"
          menu-self="top right"
          :menu-offset="[11, 6]"
        >
          <template v-if="tx_type !== 'all'" v-slot:prepend>
            <span class="activity__type-dot" aria-hidden="true" />
          </template>
          <template v-slot:append>
            <svg
              class="activity__type-funnel"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path d="M0.5 1.5H15.5L9.5 8.5V14.5L6.5 13V8.5L0.5 1.5Z" />
            </svg>
          </template>
          <template v-slot:before-options>
            <div class="beldex-menu__head">
              {{ $t("fieldLabels.transactionType") }}
            </div>
          </template>
        </q-select>

        <!-- CSV export -->
        <button
          type="button"
          class="activity__csv"
          :aria-label="$t('titles.swap.downloadCsv')"
          @click="downloadCsv"
        >
          <svg
            class="activity__csv-icon"
            width="16"
            height="15"
            viewBox="0 0 16 15"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M15.5 8.83399L15.5 13.834L0.5 13.834L0.5 8.83399"
              stroke="currentColor"
            />
            <path
              d="M10.7507 7.32747L11.3398 7.91667L8.25065 11.0059L5.45587 8.21144L5.16146 7.91667L5.75065 7.32747L6.04543 7.62189L7.83398 9.41081L7.83398 5.02425e-07L8.66732 5.38851e-07L8.66732 9.41081L10.7507 7.32747Z"
              fill="currentColor"
            />
          </svg>
          <q-tooltip anchor="bottom right" self="top right" :offset="[0, 8]">{{
            $t("titles.swap.downloadCsv")
          }}</q-tooltip>
        </button>
      </div>

      <div
        v-if="tx_list.length !== 0 && hasDateRange"
        class="activity__filters"
      >
        <span class="activity__filters-label">{{
          $t("strings.transactions.filtersLabel")
        }}</span>
        <span class="activity__filter-chip">
          <span class="activity__filter-chip-key"
            >{{ $t("strings.transactions.date") }}:</span
          >
          <span class="activity__filter-chip-value">{{
            formattedDateRange
          }}</span>
          <button
            type="button"
            class="activity__filter-chip-clear"
            :aria-label="$t('strings.transactions.clearDateRange')"
            @click="clearDateRange"
          >
            <svg
              width="10"
              height="10"
              viewBox="0 0 10 10"
              fill="none"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path d="M0.5 0.5L9.5 9.5M9.5 0.5L0.5 9.5" />
            </svg>
          </button>
        </span>
        <button
          type="button"
          class="activity__filters-clear"
          @click="clearAllFilters"
        >
          {{ $t("buttons.clear") }}
        </button>
        <span class="activity__filters-count">{{
          $t("strings.transactions.filteredCount", {
            shown: filteredTxCount,
            total: tx_list.length
          })
        }}</span>
      </div>

      <TxList
        :type="tx_type"
        :filter="tx_filter"
        :date-range="date_range"
        @filtered="filteredTxCount = $event"
        @submitTxDetails="submitTxDetails($event)"
        @clearFilters="clearAllFilters"
      />
    </section>
    <section v-else>
      <TxDetails :tx="liveTxnDetails" @goback="goback($event)" />
    </section>
  </q-page>
</template>
<script>
import { mapState } from "vuex";
import TxList from "components/tx_list";
import BeldexField from "components/beldex_field";
import TxDetails from "components/tx_details";
import moment from "moment";
import DateRangeFilterMixin from "src/mixins/date_range_filter_mixin";

const firstBlockDate = moment(1525305600000).format("YYYY/MM/DD");

export default {
  components: {
    TxList,
    BeldexField,
    TxDetails
  },
  mixins: [DateRangeFilterMixin],
  data() {
    return {
      tx_type: "all",
      tx_filter: "",
      txnDetails: "",
      // Row count TxList reports after applying every filter.
      filteredTxCount: 0,
      date_range: { from: null, to: null },
      draft_date_range: { from: null, to: null },
      pendingStartDate: null,
      // Anchor month q-date should fall back to when its :value goes
      // empty mid-selection, so it stays put instead of jumping to today.
      // Must never be null: q-date treats an explicit null (vs. undefined)
      // as a real value and crashes calling .split('/') on it.
      viewedYearMonth: moment().format("YYYY/MM")
    };
  },
  methods: {
    submitTxDetails(details) {
      // this.$ref.txDetails.tx = details;
      this.txnDetails = details;
    },
    cloneDateRange(range) {
      if (!range) return { from: null, to: null };
      return { from: range.from || null, to: range.to || null };
    },
    onDateRangePopupShow() {
      this.draft_date_range = this.cloneDateRange(this.date_range);
      this.pendingStartDate = null;
      const anchor = this.draft_date_range.from || this.draft_date_range.to;
      this.viewedYearMonth = moment(
        anchor || undefined,
        anchor ? "YYYY/MM/DD" : undefined
      ).format("YYYY/MM");
    },
    onCalendarNavigation({ year, month }) {
      this.viewedYearMonth = `${year}/${String(month).padStart(2, "0")}`;
    },
    applyDateRange() {
      if (!this.hasDraftDateRange) return;
      this.date_range = this.cloneDateRange(this.draft_date_range);
    },
    clearAllFilters() {
      this.tx_type = "all";
      this.tx_filter = "";
      this.clearDateRange();
    },
    clearDateRange() {
      this.date_range = { from: null, to: null };
      this.draft_date_range = { from: null, to: null };
      this.pendingStartDate = null;
    },
    dateRangeOptions(dateStr) {
      if (dateStr < firstBlockDate || dateStr > moment().format("YYYY/MM/DD")) {
        return false;
      }
      if (this.pendingStartDate) {
        const startDateStr = moment(
          `${this.pendingStartDate.year}-${this.pendingStartDate.month}-${this.pendingStartDate.day}`,
          "YYYY-M-D"
        ).format("YYYY/MM/DD");
        return dateStr >= startDateStr;
      }
      return true;
    },
    onDraftDateRangeInput(value) {
      this.draft_date_range =
        typeof value === "string" ? { from: value, to: value } : value;
    },
    onRangeStart(day) {
      this.pendingStartDate = day;
    },
    onRangeEnd() {
      this.pendingStartDate = null;
    },
    formatShortDate(day) {
      return moment(`${day.year}-${day.month}-${day.day}`, "YYYY-M-D").format(
        "DD MMM YYYY"
      );
    },
    formatDateBoundary(dateStr) {
      return dateStr
        ? moment(dateStr, "YYYY/MM/DD").format("DD MMM YYYY")
        : "--";
    },
    filterTxList(type) {
      const all_in = ["in", "pool", "miner", "mnode", "gov", "bns"];
      const all_out = ["out", "pending", "stake"];
      const all_pending = ["pending", "pool"];
      return this.tx_list.filter(tx => {
        if (!this.isTxInDateRange(tx, this.date_range)) {
          return false;
        }

        let valid = true;
        if (type === "all_in" && !all_in.includes(tx.type)) {
          return false;
        }

        if (type === "all_out" && !all_out.includes(tx.type)) {
          return false;
        }

        if (type === "all_pending" && !all_pending.includes(tx.type)) {
          return false;
        }

        if (!type.startsWith("all") && type !== tx.type) {
          valid = false;
          return valid;
        }
        return valid;
      });
    },
    goback(data) {
      this.txnDetails = data;
    },
    downloadCsv() {
      let tx_list_filtered = this.filterTxList(this.tx_type);
      let customizeCsv = [];
      let csv = "";
      tx_list_filtered.length > 0 &&
        tx_list_filtered.map(item => {
          let csvObj = {};
          csvObj.Date = moment(item.timestamp * 1000).format(
            "DD MMM YYYY-h:mm:ss"
          );
          csvObj.Transaction_type = item.type;
          csvObj.Amount = item.amount / 1e9;
          csvObj.Fee = item.fee / 1e9;
          csvObj.Blockheight = item.height;
          csvObj.Transaction_id = item.txid;
          csvObj.payment_id =
            item.payment_id != "0000000000000000" ? item.payment_id : "N/A";
          customizeCsv.push(csvObj);
        });
      if (customizeCsv.length > 0) {
        const headers = Object.keys(customizeCsv[0]);
        csv = [
          headers.join(","),
          ...customizeCsv.map(row =>
            headers
              .map(key => {
                const val = row[key] ?? "";
                const str = String(val).replace(/"/g, '""');
                return str.includes(",") ||
                  str.includes('"') ||
                  str.includes("\n")
                  ? `"${str}"`
                  : str;
              })
              .join(",")
          )
        ].join("\r\n");
      }
      if (!csv || !csv.trim()) {
        this.$q.notify({
          type: "negative",
          timeout: 2000,
          message: this.$t("notification.errors.errorSavingItem", {
            item: this.$t("strings.csvReport")
          })
        });
        return;
      }
      this.$gateway.send("core", "save_csv", {
        defaultFilename: "beldex_wallet_transaction_history.csv",
        csv
      });
    }
  },

  computed: {
    ...mapState({
      theme: state => state.gateway.app.config.appearance.theme,
      tx_list: state => state.gateway.wallet.transactions.tx_list
    }),

    // The opened transaction, refreshed from the store so edits (e.g. notes)
    // show up instead of the stale copy captured when it was clicked.
    liveTxnDetails() {
      if (!this.txnDetails) return this.txnDetails;
      const fresh = this.tx_list.find(tx => tx.txid === this.txnDetails.txid);
      return fresh || this.txnDetails;
    },

    // Transactions from the last 2 hours (timestamps are in seconds)
    recentTxCount() {
      const cutoff = Date.now() / 1000 - 2 * 60 * 60;
      return this.tx_list.filter(tx => tx.timestamp >= cutoff).length;
    },

    tx_type_options() {
      return [
        { label: this.$t("strings.transactions.types.all"), value: "all" },
        { label: this.$t("strings.transactions.types.incoming"), value: "in" },
        { label: this.$t("strings.transactions.types.outgoing"), value: "out" },
        {
          label: this.$t("strings.transactions.types.pending"),
          value: "all_pending"
        },
        { label: this.$t("strings.transactions.types.miner"), value: "miner" },
        {
          label: this.$t("strings.transactions.types.masterNode"),
          value: "mnode"
        },
        {
          label: this.$t("strings.transactions.types.governance"),
          value: "gov"
        },
        { label: this.$t("strings.transactions.types.bns"), value: "bns" },
        { label: this.$t("strings.transactions.types.stake"), value: "stake" },
        { label: this.$t("strings.transactions.types.failed"), value: "failed" }
      ];
    },
    hasDateRange() {
      const range = this.date_range;
      return !!(range && (range.from || range.to));
    },
    hasDraftDateRange() {
      // While a fresh pick is in progress (first click made, second not
      // yet), draft_date_range still holds whatever was applied *before*
      // this popup session, since q-date only updates it on the second
      // click. Treat that stale value as "nothing selected yet" so Done
      // can't apply it in place of the pick the user is still making.
      if (this.pendingStartDate) return false;
      const range = this.draft_date_range;
      return !!(range && (range.from || range.to));
    },
    qDateValue() {
      // q-date only highlights a {from, to} object as a range when
      // from < to; a same-day selection must be given back as a bare
      // date string for it to render as selected. Also, once the user
      // has clicked a new start date (end date not picked yet), drop
      // the stale mark from a previously completed selection so it
      // doesn't linger alongside the fresh in-progress pick.
      if (this.pendingStartDate) return null;
      const range = this.draft_date_range;
      if (!range || (!range.from && !range.to)) return null;
      if (range.from && range.to && range.from === range.to) {
        return range.from;
      }
      return range;
    },
    dateRangeActionLabel() {
      return this.hasDraftDateRange
        ? this.$t("buttons.done")
        : this.$t("buttons.close");
    },
    startDateLabel() {
      if (this.pendingStartDate) {
        return this.formatShortDate(this.pendingStartDate);
      }
      return this.formatDateBoundary(
        this.draft_date_range && this.draft_date_range.from
      );
    },
    endDateLabel() {
      if (this.pendingStartDate) {
        return "--";
      }
      return this.formatDateBoundary(
        this.draft_date_range && this.draft_date_range.to
      );
    },
    formattedDateRange() {
      if (!this.hasDateRange) return "";
      const { from, to } = this.date_range;
      const start = moment(from || to, "YYYY/MM/DD");
      const end = moment(to || from, "YYYY/MM/DD");
      if (start.isSame(end, "day")) return start.format("MMM DD, YYYY");
      const startFormat = start.isSame(end, "year") ? "MMM DD" : "MMM DD, YYYY";
      return `${start.format(startFormat)} — ${end.format("MMM DD, YYYY")}`;
    }
  }
};
</script>

<style lang="scss">
// Legacy globals other pages pick up while this page is loaded.
.infoTxt {
  color: white;
}
.hint-txt {
  color: #82828d;
}

// Activity ledger.
.beldex-app .activity {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  min-height: 0 !important; // beats q-page's inline min-height

  &__ledger {
    display: flex;
    flex: 1 1 auto;
    flex-direction: column;
    gap: var(--beldex-space-5);
  }

  &__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--beldex-space-4);
    padding-bottom: var(--beldex-space-4);
    border-bottom: 1px solid var(--beldex-hairline);
  }

  &__title-group {
    display: flex;
    align-items: center;
    gap: var(--beldex-space-3);
  }

  &__title {
    margin: 0;
    font-family: var(--beldex-font-sans-medium);
    font-size: var(--beldex-text-base);
    line-height: 20px;
    letter-spacing: -0.35px;
    color: var(--beldex-text);
  }

  &__toolbar {
    display: flex;
    align-items: center;
    gap: var(--beldex-space-3);
  }

  &__search {
    flex: 1 1 auto;

    .content {
      position: relative;
      padding-left: 0;
      background: transparent;
      border-bottom-color: rgba(235, 235, 235, 0.1);
    }

    &:not(.disable):not(.disable-hover) .content:hover {
      background: transparent;
    }

    // `.content` lifts this above app.styl's `.beldex-field .q-field__native`.
    .content .q-field__native {
      font-size: 13px;
      letter-spacing: 0;
      color: var(--beldex-text);
      caret-color: var(--beldex-accent);
    }

    // Beats the app-wide `::-webkit-input-placeholder` #555 !important.
    .q-field__native::placeholder {
      color: var(--beldex-text-muted) !important;
    }
  }

  &__search-icon {
    flex: none;
    width: 18px;
    height: 18px;
    margin-right: 10px !important; // beats beldex-field `> * { margin-right 4px }`
    color: var(--beldex-text-muted);
  }

  &__type {
    flex: none;
    min-width: 160px;
    margin: 0; // beats app.styl `.q-field { margin 20px 0 }`
    padding: 0 14px;
    background-color: var(--beldex-panel);
    border: 1px solid rgba(235, 235, 235, 0.1);
    transition: background-color var(--beldex-hover-transition),
      border-color var(--beldex-hover-transition);

    &:hover {
      background-color: var(--beldex-hover-fill);
      border-color: var(--beldex-hover-border);
    }

    .q-field__control,
    .q-field__marginal {
      height: 44px;
      min-height: 44px;
    }

    .q-field__prepend {
      padding-right: 10px;
    }

    .q-field__append {
      padding-left: 12px;
    }

    .q-field__native {
      align-items: center;
      min-height: 44px;
      padding-top: 0;
      padding-bottom: 0;
      font-family: var(--beldex-font-micro);
      font-size: 13px;
      line-height: 44px;
      white-space: nowrap;
      color: var(--beldex-text);
    }
  }

  &__type-dot {
    width: 6px;
    height: 6px;
    background-color: var(--beldex-accent);
    border-radius: 50%;
    box-shadow: 0 0 6px var(--beldex-accent);
  }

  &__type-funnel {
    width: 18px;
    height: 18px;
    color: #ebebeb;
  }

  &__icon-btn,
  &__csv {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 46px;
    height: 46px;
    padding: 0;
    color: var(--beldex-text);
    background-color: var(--beldex-panel);
    border: 1px solid rgba(235, 235, 235, 0.1);
    cursor: pointer;

    transition: background-color var(--beldex-hover-transition),
      border-color var(--beldex-hover-transition),
      color var(--beldex-hover-transition);

    &:hover {
      background-color: var(--beldex-hover-fill);
      border-color: var(--beldex-hover-border);
    }

    svg {
      width: 20px;
      height: 20px;
    }

    .activity__csv-icon {
      width: 20px;
      height: 19px;
      color: #ebebeb;
    }
  }

  &__icon-btn {
    color: #ebebeb;

    .activity__calendar-icon {
      width: 20px;
      height: 20px;
    }
    &--active {
      color: var(--beldex-accent);
    }
  }

  // Active-filter summary under the toolbar.
  &__filters {
    display: flex;
    align-items: center;
    gap: var(--beldex-space-3);
    margin-top: calc(-1 * var(--beldex-space-2));
    font-family: var(--beldex-font-mono);
    font-size: 13px;
  }

  &__filters-label {
    margin-right: var(--beldex-space-1);
    font-family: var(--beldex-font-micro);
    font-size: var(--beldex-text-sm);
    line-height: 15px;
    letter-spacing: 1px;
    text-transform: uppercase;
    color: var(--beldex-text-muted);
  }

  &__filter-chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 34px;
    padding: 0 10px 0 12px;
    white-space: nowrap;
    background-color: var(--beldex-panel);
    border: 1px solid rgba(235, 235, 235, 0.1);
  }

  &__filter-chip-key {
    color: var(--beldex-text-secondary);
  }

  &__filter-chip-value {
    color: var(--beldex-text);
  }

  &__filter-chip-clear,
  &__filters-clear {
    padding: 0;
    font: inherit;
    color: var(--beldex-text-muted);
    background: none;
    border: 0;
    cursor: pointer;
    transition: color var(--beldex-hover-transition);

    &:hover {
      color: var(--beldex-text);
    }
  }

  &__filter-chip-clear {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 16px;
    height: 16px;
    margin-left: 6px;
    color: var(--beldex-text-secondary);
  }

  &__filters-clear {
    color: var(--beldex-text-subtle);
    text-decoration: underline;
    text-decoration-color: currentColor;
    text-underline-offset: 4px;

    &:hover {
      color: var(--beldex-text-strong);
    }
  }

  &__filters-count {
    margin-left: auto;
    white-space: nowrap;
    color: var(--beldex-text-subtle);
  }
}

.date-range-popup {
  background: var(--beldex-panel-raised);
  border: 1px solid var(--beldex-border);
  color: var(--beldex-text);
  font-family: var(--beldex-font-mono);

  // The calendar's own surface is the popup's; no second frame inside it.
  .q-date.beldex-date {
    background: transparent;
    border: 0;
    box-shadow: none;
  }
  .q-date__view {
    padding: 14px;
  }
  .date-range-summary {
    background: var(--beldex-panel-sunken);
    border-bottom: 1px solid var(--beldex-border);
  }
  .date-range-summary-item {
    padding: 10px;
    padding-left: 24px;
  }
  .date-range-summary-label {
    font-family: var(--beldex-font-mono);
    font-size: 11px;
    color: var(--beldex-text-muted);
    text-transform: uppercase;
  }
  .date-range-summary-value {
    font-family: var(--beldex-font-sans-medium);
    font-size: 14px;
    color: var(--beldex-text-strong);
  }
  .q-btn {
    font-family: var(--beldex-font-sans);
    border-radius: var(--beldex-radius-none);
  }
  .q-btn:hover {
    background: var(--beldex-accent-bg-strong);
  }

  // In-range days: accent wash between the solid accent endpoints.
  .q-date__range,
  .q-date__range-from,
  .q-date__range-to {
    color: var(--beldex-accent);
  }
  .q-date__calendar-item button.bg-primary {
    background: var(--beldex-accent) !important;
    color: var(--beldex-text-strong) !important;
  }

  // Rounded day cells; the range band is a dark-green strip that runs
  // behind the cells and meets the rounded endpoints.
  // Single day (Quasar tags it range-to only): 10px all round. Range start:
  // 10px left / 3px right. Range end: 3px left / 10px right. In-between: 3px.
  .q-date__calendar-item button {
    border-radius: 10px !important;
  }
  .q-date__range button {
    border-radius: 3px !important;
  }
  .q-date__range-from button {
    border-radius: 10px 3px 3px 10px !important;
  }
  .q-date__range-from + .q-date__range-to button,
  .q-date__range + .q-date__range-to button {
    border-radius: 3px 10px 10px 3px !important;
  }
  .q-date__range:before,
  .q-date__range-from:before,
  .q-date__range-to:before {
    top: 0;
    bottom: 0;
    opacity: 0.25;
    border-radius: 0;
  }
  .q-date__range,
  .q-date__range-from,
  .q-date__range-to {
    color: var(--beldex-accent);
  }
  .q-date__range button:not(.bg-primary) {
    color: var(--beldex-text-strong);
  }
}
</style>
