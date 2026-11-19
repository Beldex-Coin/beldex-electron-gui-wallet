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
          <q-icon name="search" size="16px" class="activity__search-icon" />
          <q-input
            v-model="tx_filter"
            :placeholder="$t('placeholders.filterTx')"
            :aria-label="$t('fieldLabels.filter')"
            dark
            borderless
            dense
          >
            <!-- Date-range filter -->
            <template v-slot:append>
              <q-icon
                name="event"
                class="cursor-pointer activity__date-btn"
                :color="hasDateRange ? 'primary' : undefined"
              >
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
                    <div
                      class="row items-center justify-end q-gutter-sm q-pa-sm"
                    >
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
              </q-icon>
            </template>
          </q-input>
          <div v-if="hasDateRange" class="date-range-indicator">
            <q-icon
              name="close"
              size="12px"
              class="date-range-indicator-clear cursor-pointer"
              @click.stop="clearDateRange"
            >
              <q-tooltip
                anchor="bottom middle"
                self="top middle"
                :offset="[0, 8]"
                >{{ $t("strings.transactions.clearDateRange") }}</q-tooltip
              >
            </q-icon>
            <span>{{ formattedDateRange }}</span>
          </div>
        </BeldexField>

        <q-select
          v-model="tx_type"
          :options="tx_type_options"
          class="activity__type"
          borderless
          dense
          dark
          emit-value
          map-options
          :aria-label="$t('fieldLabels.filter')"
          popup-content-class="beldex-menu beldex-menu--compact beldex-menu--filter"
          dropdown-icon="tune"
          menu-anchor="bottom right"
          menu-self="top right"
          :menu-offset="[11, 6]"
        >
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
            width="20"
            height="17"
            viewBox="0 0 20 17"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g id="csv" clip-path="url(#clip0_1350_3876)">
              <path
                id="Vector"
                d="M9.98544 0.487509C9.47996 0.495267 9.07623 0.911228 9.08309 1.41671V9.37048L6.98121 7.2686C6.80873 7.09105 6.57151 6.99109 6.32414 6.99109C5.95115 6.99109 5.61546 7.21727 5.47491 7.56281C5.33467 7.90835 5.41762 8.30462 5.68498 8.56482L9.35165 12.2315C9.70972 12.5893 10.2898 12.5893 10.6479 12.2315L14.3145 8.56482C14.5541 8.33476 14.6505 7.99339 14.5667 7.67232C14.4831 7.35095 14.2322 7.1 13.9108 7.01645C13.5897 6.9326 13.2484 7.02899 13.0183 7.2686L10.9164 9.37048V1.41671C10.9197 1.16904 10.8227 0.930325 10.6473 0.755168C10.4721 0.580309 10.2331 0.483629 9.98544 0.487509ZM1.73544 11.5708C1.22996 11.5786 0.826231 11.9946 0.833094 12.5V14.3334C0.833094 15.3354 1.66442 16.1667 2.66643 16.1667H17.3331C18.3351 16.1667 19.1664 15.3354 19.1664 14.3334V12.5C19.1712 12.1694 18.9975 11.8621 18.712 11.6953C18.4264 11.5288 18.0731 11.5288 17.7875 11.6953C17.502 11.8621 17.3283 12.1694 17.3331 12.5V14.3334H2.66643V12.5C2.66971 12.2524 2.57273 12.0137 2.39728 11.8385C2.22212 11.6636 1.9831 11.567 1.73544 11.5708Z"
                fill="white"
              />
            </g>
            <defs>
              <clipPath id="clip0_1350_3876">
                <rect width="18" height="16" fill="white" />
              </clipPath>
            </defs>
          </svg>
          <q-tooltip
            anchor="bottom middle"
            self="top middle"
            :offset="[0, 8]"
            >{{ $t("titles.swap.downloadCsv") }}</q-tooltip
          >
        </button>
      </div>

      <TxList
        :type="tx_type"
        :filter="tx_filter"
        :date-range="date_range"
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
            item: "CSV Report"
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
      const toValue = to || from;
      const fromLabel = this.formatDateBoundary(from);
      const toLabel = this.formatDateBoundary(toValue);
      return from === toValue ? fromLabel : `${fromLabel} - ${toLabel}`;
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
  }

  &__search-icon {
    color: var(--beldex-text-muted);
  }

  // Date-range button (hover box inset from the search underline).
  &__date-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: 36px;
    height: 36px;
    margin-bottom: 6px; // keep the hover box clear of the search underline
    font-size: 20px;
    color: var(--beldex-text-muted);
    border: 1px solid transparent;
    transition: background-color var(--beldex-hover-transition),
      border-color var(--beldex-hover-transition),
      color var(--beldex-hover-transition);

    &:hover {
      color: var(--beldex-hover-icon);
      background-color: var(--beldex-hover-fill);
      border-color: var(--beldex-hover-border);
    }
  }

  &__type {
    flex: none;
    min-width: 140px;
    margin: 0; // beats app.styl `.q-field { margin 20px 0 }`
    padding: 0 10px;
    background-color: var(--beldex-panel);
    border: 1px solid rgba(235, 235, 235, 0.1);

    .q-field__control,
    .q-field__marginal {
      height: 34px;
      min-height: 34px;
    }

    .q-field__native {
      align-items: center;
      min-height: 34px;
      padding-top: 0;
      padding-bottom: 0;
      font-family: var(--beldex-font-mono);
      font-size: var(--beldex-text-md);
      line-height: 34px;
      color: var(--beldex-text);
    }

    .q-field__append .q-icon {
      font-size: 16px;
      color: var(--beldex-text-muted);
    }
  }

  &__csv {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    padding: 0;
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
      width: 16px;
      height: 14px;
    }
  }
}

.date-range-indicator {
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 6px;
  padding: 4px 20px 4px 8px;
  color: var(--beldex-text-secondary);
  background: var(--beldex-panel-raised);
  border: 1px solid var(--beldex-border);
  font-family: var(--beldex-font-mono);
  font-size: 11px;
  white-space: nowrap;
  z-index: 5;
}
.date-range-indicator-clear {
  position: absolute;
  top: -5px;
  right: -5px;
  color: var(--beldex-text-secondary);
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
