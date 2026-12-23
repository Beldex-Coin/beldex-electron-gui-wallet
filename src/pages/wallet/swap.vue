<template>
  <q-page
    class="swap"
    :class="{
      'swap--fill': ['maintenance', 'txnHistory'].includes(routes),
      'swap--history': routes === 'txnHistory'
    }"
    style="min-height: unset"
  >
    <q-inner-loading :showing="swaploading">
      <beldex-spinner color="primary" size="30" />
    </q-inner-loading>
    <div class="swap__layout">
      <div class="swap__main">
        <!-- Swap steps. Position comes from the existing
             `stepperPosition` store value. -->
        <div
          v-if="routes !== 'txnHistory' && routes !== 'maintenance'"
          class="swap__stepper"
        >
          <template v-for="(step, index) in stepLabels">
            <span
              :key="`step-${index}`"
              class="swap__step"
              :class="{
                'swap__step--active':
                  $store.state.gateway.stepperPosition === index + 1,
                'swap__step--done':
                  $store.state.gateway.stepperPosition > index + 1
              }"
            >
              <span class="swap__step-marker">
                <q-icon
                  v-if="$store.state.gateway.stepperPosition > index + 1"
                  name="check"
                  size="14px"
                />
                <template v-else>0{{ index + 1 }}</template>
              </span>
              {{ step }}
            </span>
            <span
              v-if="index < 3"
              :key="`line-${index}`"
              class="swap__step-line"
            />
          </template>
        </div>
        <div v-if="this.routes === 'mainPage'">
          <div class="flex row justify-between">
            <div class="flex row privacy-swap-container">
              <header class="text-h6 ft-bold q-mr-md">
                {{
                  isSwapspace
                    ? $t("titles.swap.swapspaceTab")
                    : this.$t("titles.swap.exchange")
                }}
              </header>
              <span v-if="isSwapspace" class="swap__aggregator">{{
                $t("titles.swap.aggregatorExchangesBadge")
              }}</span>
              <q-btn
                v-if="capabilities.privacySwap"
                flat
                round
                dense
                padding="0"
                style="cursor:pointer;height:17px;width:17px;"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 26 26"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M13 1C6.38702 1 1 6.38702 1 13C1 19.613 6.38702 25 13 25C19.613 25 25 19.613 25 13C25 6.38702 19.613 1 13 1ZM13 2.84615C18.6178 2.84615 23.1538 7.38221 23.1538 13C23.1538 18.6178 18.6178 23.1538 13 23.1538C7.38221 23.1538 2.84615 18.6178 2.84615 13C2.84615 7.38221 7.38221 2.84615 13 2.84615ZM12.0769 6.53846V8.38462H13.9231V6.53846H12.0769ZM12.0769 10.2308V19.4615H13.9231V10.2308H12.0769Z"
                    fill="#8787A8"
                    stroke="#8787A8"
                  />
                </svg>
                <q-menu
                  v-model="showPrivacyPopup"
                  :offset="[0, 5]"
                  content-class="privacy-popup-menu"
                >
                  <div class="privacy-popup">
                    <div class="popup-content">
                      {{ this.$t("titles.swap.privacySwapDescription") }}
                    </div>

                    <q-btn
                      flat
                      round
                      dense
                      padding="0"
                      class="close-btn"
                      @click="showPrivacyPopup = false"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <g clip-path="url(#clip0_119_4983)">
                          <path
                            d="M19.0711 4.92849C15.1721 1.0295 8.82792 1.0295 4.92893 4.92849C1.02995 8.82748 1.02995 15.1716 4.92893 19.0706C8.82792 22.9696 15.1721 22.9696 19.0711 19.0706C22.9701 15.1716 22.9701 8.82748 19.0711 4.92849ZM14.4749 15.5351L12 13.0602L9.52513 15.5351C9.23203 15.8282 8.75756 15.8282 8.46447 15.5351C8.17137 15.242 8.17137 14.7675 8.46447 14.4744L10.9393 11.9996L8.46447 9.52468C8.17137 9.23159 8.17137 8.75712 8.46447 8.46402C8.75756 8.17093 9.23203 8.17093 9.52513 8.46402L12 10.9389L14.4749 8.46402C14.768 8.17093 15.2424 8.17093 15.5355 8.46402C15.8286 8.75712 15.8286 9.23159 15.5355 9.52468L13.0607 11.9996L15.5355 14.4744C15.8286 14.7675 15.8286 15.242 15.5355 15.5351C15.2424 15.8282 14.768 15.8282 14.4749 15.5351Z"
                            fill="#77778B"
                          />
                        </g>
                        <defs>
                          <clipPath id="clip0_119_4983">
                            <rect width="24" height="24" fill="white" />
                          </clipPath>
                        </defs>
                      </svg>
                    </q-btn>
                  </div>
                </q-menu>
              </q-btn>
              <q-toggle
                v-if="capabilities.privacySwap"
                v-model="privacySwap"
                :label="$t('titles.swap.privacySwap')"
                left-label
                class="privacySwap q-ml-xs"
              />
            </div>
            <span v-if="isSwapspace" class="swap__refresh">
              <q-icon name="schedule" size="14px" />
              {{ $t("titles.swap.ratesRefreshEvery", { seconds: 60 }) }}
            </span>
            <span
              v-else-if="exechangeRateType === 'float'"
              class="swap__refresh"
            >
              <q-icon name="schedule" size="14px" />
              {{ $t("titles.swap.ratesRefresh") }}
            </span>
            <div class="beldex-segmented" role="tablist">
              <button
                v-if="isExchangeTabAvailable"
                type="button"
                role="tab"
                class="beldex-segmented__item"
                :class="{
                  'beldex-segmented__item--active': swapTab === 'exchange'
                }"
                :aria-selected="swapTab === 'exchange'"
                @click="selectSwapTab('exchange')"
              >
                <span
                  v-if="swapTab === 'exchange'"
                  class="beldex-segmented__dot"
                />
                {{ $t("titles.swap.exchange") }}
              </button>
              <button
                v-if="isSwapspaceEnabled"
                type="button"
                role="tab"
                class="beldex-segmented__item"
                :class="{
                  'beldex-segmented__item--active': swapTab === 'swapspace'
                }"
                :aria-selected="swapTab === 'swapspace'"
                @click="selectSwapTab('swapspace')"
              >
                <span
                  v-if="swapTab === 'swapspace'"
                  class="beldex-segmented__dot"
                />
                {{ $t("titles.swap.swapspaceTab") }}
              </button>
              <button
                type="button"
                role="tab"
                class="beldex-segmented__item"
                aria-selected="false"
                @click="navigateToHistory"
              >
                {{ $t("titles.swap.history") }}
              </button>
            </div>
          </div>

          <section class="swap__pair">
            <article>
              <BeldexField
                class="q-mt-md ft-regular swap-amount"
                :label="$t('titles.swap.youSend')"
                :error="$v.sendAmount.$error"
              >
                <q-input
                  ref="sendAmountInput"
                  v-model="sendAmount"
                  borderless
                  dense
                  type="number"
                  step="any"
                  :placeholder="$t('placeholders.enterAmount')"
                  @keydown="keyHandler"
                  @blur="$v.sendAmount.$touch"
                />
                <SwapCoinPicker
                  :exchange="currentExchange"
                  side="send"
                  :filter-currecy-list="
                    this.filtercurrency.filter(
                      item => item.enabledFrom && item.enabled
                    )
                  "
                  :privacy-currency="
                    this.privacyCurrency.filter(item => item.enabledFrom)
                  "
                  :send-amoun-type-value="this.sendAmounType"
                  @sendAmounType="value => (sendAmounType = value)"
                  @sendAmountValidator="sendAmountValidator"
                  @searchCurrency="val => searchCurrency(val)"
                />
              </BeldexField>
              <button
                v-if="swapspaceLimitError"
                type="button"
                class="swap__minimum swap__minimum--below"
                @click="useSwapspaceLimit"
              >
                {{
                  swapspaceLimitError.isMinimum
                    ? $t("titles.swap.minimumAmount")
                    : $t("titles.swap.maximumAmount")
                }}
                <span
                  >{{ swapspaceLimitError.amount }}
                  {{ sendAmounType.name }}</span
                >
              </button>

              <div
                class="flex"
                :style="
                  this.minMaxWarningContent === 'min' ||
                  this.minMaxWarningContent === 'max' ||
                  (this.pairsMinMax?.from &&
                    !this.pairsMinMax?.minAmountFloat &&
                    !this.pairsMinMax?.maxAmountFloat)
                    ? 'justify-content: space-between;'
                    : 'justify-content: flex-end;'
                "
              >
                <!-- SwapSpace shows limits on its offers, not here. -->
                <div
                  v-if="
                    !isSwapspace &&
                      (this.minMaxWarningContent === 'min' ||
                        this.minMaxWarningContent === 'max' ||
                        (this.pairsMinMax?.from &&
                          !this.pairsMinMax?.minAmountFloat &&
                          !this.pairsMinMax?.maxAmountFloat))
                  "
                  class="q-mt-sm validMinMaxAmount-wrapper"
                >
                  <span
                    v-if="
                      this.pairsMinMax?.from &&
                        this.pairsMinMax?.to &&
                        !this.pairsMinMax?.minAmountFloat &&
                        !this.pairsMinMax?.maxAmountFloat
                    "
                    >{{ this.$t("titles.swap.unsupportedpair") }}</span
                  >
                  <span v-if="this.minMaxWarningContent === 'min'">
                    <svg
                      class="minmax-warning-icon"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.3"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M8 1.8L14.5 13H1.5L8 1.8z" />
                      <path d="M8 6.3v3.2M8 11.3v.1" />
                    </svg>
                    {{ this.$t("titles.swap.minimumAmt") }}
                    <span class="validMinMaxAmount" @click="useMinAmount">
                      {{
                        this.exechangeRateType === "float"
                          ? this.pairsMinMax?.minAmountFloat
                          : this.pairsMinMax?.minAmountFixed
                      }}
                      {{ this.pairsMinMax?.from }}
                    </span>
                    {{ this.$t("titles.swap.minimumAmtSuffix") }}
                  </span>
                  <span
                    v-if="this.minMaxWarningContent === 'max'"
                    @click="
                      sendAmount =
                        exechangeRateType === 'float'
                          ? pairsMinMax?.maxAmountFloat
                          : pairsMinMax?.maxAmountFixed
                    "
                  >
                    <svg
                      class="minmax-warning-icon"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.3"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M8 1.8L14.5 13H1.5L8 1.8z" />
                      <path d="M8 6.3v3.2M8 11.3v.1" />
                    </svg>
                    {{ this.$t("titles.swap.maximumAmt") }}
                    <span class="validMinMaxAmount">
                      {{
                        this.exechangeRateType === "float"
                          ? this.pairsMinMax?.maxAmountFloat
                          : this.pairsMinMax?.maxAmountFixed
                      }}
                      {{ this.pairsMinMax?.from }}
                    </span>
                    {{ this.$t("titles.swap.maximumAmtSuffix") }}
                  </span>
                </div>
                <div class="flex justify-center full-width">
                  <q-btn
                    color="accent"
                    class="swap-btn q-mt-sm"
                    :disable="
                      !sendAmounType.enabledTo || !receiveAmountType.enabledFrom
                    "
                    @click="swapCurrencyType"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 18 18"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 15.5V2.5M2 5.5l3-3 3 3" />
                      <path d="M13 2.5v13M10 12.5l3 3 3-3" />
                    </svg>
                  </q-btn>
                </div>
              </div>

              <BeldexField
                class="q-mt-md ft-regular swap-amount"
                :label="$t('titles.swap.youGet')"
              >
                <q-input
                  v-if="isSwapspace"
                  :value="bestSwapOffer ? bestSwapOffer.amountTo : ''"
                  borderless
                  dense
                  :placeholder="isReceiveAmountLoading ? '' : 0"
                  :prefix="bestSwapOffer && !bestSwapOffer.fixed ? '≈' : ''"
                  disable
                >
                  <template v-if="isReceiveAmountLoading" #prepend>
                    <beldex-spinner color="primary" size="20" />
                  </template>
                </q-input>
                <q-input
                  v-else-if="this.exechangeRateType === 'float'"
                  v-model="this.exchange_amount.amountTo"
                  borderless
                  dense
                  :placeholder="isReceiveAmountLoading ? '' : 0"
                  :prefix="this.exchange_amount.amountTo ? '≈' : ''"
                  disable
                >
                  <template v-if="isReceiveAmountLoading" #prepend>
                    <beldex-spinner color="primary" size="20" />
                  </template>
                </q-input>
                <q-input
                  v-else
                  v-model="this.fixedExchangeRate.amountTo"
                  borderless
                  dense
                  :placeholder="isReceiveAmountLoading ? '' : 0"
                  disable
                >
                  <template v-if="isReceiveAmountLoading" #prepend>
                    <beldex-spinner color="primary" size="20" />
                  </template>
                </q-input>
                <SwapCoinPicker
                  :exchange="currentExchange"
                  side="receive"
                  :filter-currecy-list="
                    this.filtercurrency.filter(
                      item => item.enabledTo && item.enabled
                    )
                  "
                  :privacy-currency="
                    this.privacyCurrency.filter(item => item.enabledTo)
                  "
                  :send-amoun-type-value="this.receiveAmountType"
                  @sendAmounType="value => (receiveAmountType = value)"
                  @sendAmountValidator="getAmountValidator"
                  @searchCurrency="val => searchCurrency(val)"
                />
              </BeldexField>
            </article>
          </section>

          <div v-if="isSwapspace" class="swapspace-home q-mt-md">
            <div class="swapspace-home__inset">
              <span class="swapspace-home__hint">
                <q-icon name="o_info" size="12px" />
                {{ $t("titles.swap.allFeesIncluded") }}
              </span>
              <span v-if="bestSwapOffer">
                <span class="swapspace-home__accent">{{
                  $t("titles.swap.bestOffer")
                }}</span>
                {{
                  swapPartners[bestSwapOffer.partner]?.name ||
                    bestSwapOffer.partner
                }}
                <template v-if="bestSwapOffer.eta">
                  ·
                  {{ $t("titles.swap.eta") }}
                  {{
                    $t("titles.swap.etaMinutes", {
                      duration: bestSwapOffer.eta.replace("-", "–")
                    })
                  }}
                </template>
              </span>
              <span v-else-if="!isLoadingOffers">{{
                $t("titles.swap.offersEmpty")
              }}</span>
            </div>
            <div class="swapspace-home__actions">
              <q-btn
                class="beldex-btn"
                unelevated
                no-caps
                icon-right="arrow_forward"
                :label="$t('titles.swap.viewOffers')"
                :disable="!(Number(sendAmount) > 0)"
                @click="openOffers"
              />
              <q-btn
                class="beldex-btn beldex-btn--ghost swapspace-home__quick"
                unelevated
                no-caps
                icon-right="arrow_forward"
                :label="$t('titles.swap.quickExchange')"
                :disable="!bestSwapOffer"
                @click="openQuickExchange"
              />
            </div>
            <p class="swapspace-home__note">
              {{ $t("titles.swap.swapspaceHomeNote") }}
            </p>
          </div>

          <div v-if="!isSwapspace" class="flex row info-wrapper q-mt-md">
            <div
              style="width: 4%; padding-top: 5px"
              class="flex justify-center"
            >
              <q-icon name="o_info" size="14px" />
            </div>
            <div v-if="this.exechangeRateType === 'float'" style="width: 95%">
              {{ this.$t("titles.swap.floatingRateDisc") }}
            </div>
            <div v-else style="width: 95%">
              {{ this.$t("titles.swap.fixedRateExactAmtDisc") }}
            </div>
          </div>

          <header v-if="!isSwapspace" class="ft-bold q-mt-md">
            {{ this.$t("titles.swap.walletAddress") }}
          </header>

          <BeldexField
            v-if="!isSwapspace"
            class="q-mt-md ft-regular address-wrapper"
            :label="$t('fieldLabels.recipientAddress')"
            :error="this.recipientAddress.error"
            :error-label="$t('notification.errors.invalidAddress')"
          >
            <div v-if="showProtocol(this.receiveAmountType)" class="q-pr-sm">
              <span class="proto ft-semibold">{{
                this.receiveAmountType.protocol
              }}</span>
            </div>
            <q-input
              :value="recipientAddress.val"
              borderless
              dense
              :placeholder="
                this.$t('placeholders.enterRecipientAddress', {
                  coin: this.receiveAmountType.name
                })
              "
              @input="val => this.recipientAddressValidator(val)"
            />
            <beldex-spinner
              v-if="this.recipientLoader"
              color="primary"
              size="2em"
            />
          </BeldexField>
          <div v-if="!isSwapspace" class="flex row info-wrapper q-mt-md">
            <div
              style="width: 4%; padding-top: 5px"
              class="flex justify-center"
            >
              <q-icon name="o_info" size="14px" />
            </div>
            <div style="width: 95%">
              {{ this.$t("titles.swap.giveCorrectAddress") }}
            </div>
          </div>
          <div
            v-if="!isSwapspace && this.receiveAmountType?.extraIdName"
            class="destination-tag-wrapper q-mt-md"
          >
            <span class="ft-Light hint">
              {{
                $t("titles.swap.extraIdNotice", {
                  extraId: receiveAmountType.extraIdName,
                  coin: String(receiveAmountType.value || "").toUpperCase()
                })
              }}
            </span>
            <br />
            <q-checkbox
              v-model="destinationTag"
              color="secondary"
              true-value="yes"
              false-value="no"
              size="xs"
            ></q-checkbox>
            <span>
              {{ this.$t("titles.swap.myWalletRequire") }}
              {{ this.receiveAmountType.extraIdName }}
            </span>
          </div>

          <q-input
            v-if="!isSwapspace && destinationTag === 'yes'"
            v-model="destinationTagValue"
            class="box-input"
            :placeholder="`Enter ${this.receiveAmountType.extraIdName}`"
            borderless
            dense
          />
          <article v-if="!isSwapspace && isRefundAddressAsked()">
            <BeldexField
              class="q-mt-md ft-regular address-wrapper"
              :label="$t('fieldLabels.refundWalletAddress')"
              :error="this.refundAddress.error"
              :error-label="$t('notification.errors.enterValidAddress')"
            >
              <div v-if="showProtocol(this.sendAmounType)" class="q-pr-sm">
                <span class="proto ft-semibold">
                  {{ this.sendAmounType.protocol }}
                </span>
              </div>
              <q-input
                :value="refundAddress.val"
                borderless
                dense
                :placeholder="
                  this.$t('placeholders.enterRefundAddress', {
                    coin: this.sendAmounType.name
                  })
                "
                @input="val => this.refundAddressValidator(val)"
              />
              <beldex-spinner
                v-if="this.refundLoader"
                color="primary"
                size="2em"
              />
            </BeldexField>
          </article>

          <div
            v-if="
              !isSwapspace &&
                (this.exechangeRateType === 'fixed' ||
                  (capabilities.refundRule === 'always' &&
                    refundDestinationTag === 'yes')) &&
                this.sendAmounType.hasOwnProperty('extraIdName')
            "
            class="destination-tag-wrapper q-mt-md"
          >
            <span class="ft-Light hint">
              {{
                $t("titles.swap.extraIdNotice", {
                  extraId: sendAmounType.extraIdName,
                  coin: String(sendAmounType.value || "").toUpperCase()
                })
              }}
            </span>
            <br />
            <q-checkbox
              v-model="destinationTag"
              color="secondary"
              true-value="yes"
              false-value="no"
              size="xs"
            ></q-checkbox>
            <span>
              {{ this.$t("titles.swap.myWalletRequire") }}
              {{ this.sendAmounType.extraIdName }}
            </span>
          </div>

          <q-input
            v-if="!isSwapspace && refundDestinationTag === 'yes'"
            v-model="refundDestinationTagValue"
            :placeholder="`Enter ${this.sendAmounType.extraIdName}`"
            class="box-input"
            borderless
            dense
          />
          <div v-if="!isSwapspace" class="terms-condition q-mt-md">
            <q-checkbox
              v-model="agree"
              color="secondary"
              true-value="yes"
              false-value="no"
              size="sm"
            ></q-checkbox>
            <span>
              {{ this.$t("titles.swap.agreeWith") }}
              <a @click="openExternalLink(exchangeLinks.termsLink)">
                {{ this.$t("titles.swap.termOfUse") }}
              </a>
              {{ this.$t("titles.swap.and") }}
              <a @click="openExternalLink(exchangeLinks.privacyPolicyLink)">{{
                this.$t("titles.swap.privacyPolicy")
              }}</a>
            </span>
          </div>

          <div v-if="!isSwapspace" class="beldex-form-actions q-mt-md">
            <q-btn
              class="beldex-btn"
              unelevated
              no-caps
              :disable="!this.disableValidation()"
              @click="this.next"
            >
              {{ $t("buttons.next") }}
              <img src="~assets/icons/arrow-right.svg" alt="" />
            </q-btn>
          </div>
        </div>
        <SwapOffers
          v-if="this.routes === 'offers'"
          :offers="swapOffers"
          :partners="swapPartners"
          :amount-from="sendAmount"
          :from-name="sendAmounType.name || ''"
          :to-name="receiveAmountType.name || ''"
          :refresh-seconds="offerRefreshSecondsLeft"
          :is-loading="isLoadingOffers"
          @back="navigation('mainPage', 1)"
          @editPair="navigation('mainPage', 1)"
          @select="selectSwapspaceOffer"
        />
        <div
          v-if="this.routes === 'swapspaceAddress'"
          class="swapspace-address"
        >
          <header class="swapspace-address__head">
            <button
              type="button"
              class="beldex-icon-btn"
              :aria-label="$t('buttons.back')"
              @click="openOffers"
            >
              <span class="beldex-icon-btn__glyph">←</span>
            </button>
            <h2 class="swapspace-address__title">
              {{ $t("titles.swap.walletAddress") }}
            </h2>
          </header>
          <BeldexField
            class="q-mt-md ft-regular address-wrapper"
            :label="$t('fieldLabels.recipientAddress')"
            :error="recipientAddress.error"
            :error-label="$t('notification.errors.enterValidAddress')"
          >
            <q-input
              :value="recipientAddress.val"
              borderless
              dense
              :placeholder="
                $t('placeholders.enterRecipientAddress', {
                  coin: receiveAmountType.name
                })
              "
              @input="address => recipientAddressValidator(address)"
            />
            <beldex-spinner v-if="recipientLoader" color="primary" size="2em" />
          </BeldexField>
          <q-input
            v-if="receiveAmountType.extraIdName"
            v-model="destinationTagValue"
            class="box-input q-mt-md"
            borderless
            dense
            :placeholder="`${receiveAmountType.extraIdName}`"
            @input="destinationTag = destinationTagValue ? 'yes' : 'no'"
          />
          <button
            v-if="!isSwapspaceRefundRequired"
            type="button"
            class="swapspace-address__toggle q-mt-md"
            @click="isRefundSectionOpen = !isRefundSectionOpen"
          >
            {{ $t("titles.swap.refundAddressOptional") }}
            <q-icon
              :name="isRefundSectionOpen ? 'expand_less' : 'expand_more'"
              size="16px"
            />
          </button>
          <BeldexField
            v-if="isRefundSectionOpen || isSwapspaceRefundRequired"
            class="q-mt-md ft-regular address-wrapper"
            :label="
              isSwapspaceRefundRequired
                ? $t('titles.swap.refundAddressRequired')
                : $t('titles.swap.refundAddressOptional')
            "
            :error="refundAddress.error"
            :error-label="$t('notification.errors.enterValidAddress')"
          >
            <q-input
              :value="refundAddress.val"
              borderless
              dense
              :placeholder="
                $t('titles.swap.refundPlaceholder', {
                  coin: sendAmounType.name
                })
              "
              @input="address => refundAddressValidator(address)"
            />
            <beldex-spinner v-if="refundLoader" color="primary" size="2em" />
          </BeldexField>
          <SwapAgreement
            class="q-mt-md"
            :partner="activeSwapOffer ? activeSwapOffer.partner : ''"
            :partner-name="
              activeSwapOffer
                ? (swapPartners[activeSwapOffer.partner] || {}).name ||
                  activeSwapOffer.partner
                : ''
            "
            :swapspace-links="swapspaceLinks"
            :partner-accepted.sync="isPartnerAccepted"
            :swapspace-accepted.sync="isSwapspaceAccepted"
            @openLink="openExternalLink"
          />
          <div class="swapspace-address__foot q-mt-md">
            <span v-if="activeSwapOffer" class="swapspace-address__partner">
              {{
                (swapPartners[activeSwapOffer.partner] || {}).name ||
                  activeSwapOffer.partner
              }}
              ·
              {{
                activeSwapOffer.fixed
                  ? $t("titles.swap.fixedLabel")
                  : $t("titles.swap.floatLabel")
              }}
            </span>
            <q-btn
              class="beldex-btn"
              unelevated
              no-caps
              :disable="!canContinueSwapspaceAddress"
              @click="swapspaceAddressNext"
            >
              {{ $t("buttons.next") }}
              <img src="~assets/icons/arrow-right.svg" alt="" />
            </q-btn>
          </div>
        </div>
        <SwapQuickExchange
          v-model="isQuickExchangeOpen"
          :offer="activeSwapOffer"
          :offers-count="swapOffers.length"
          :partner-name="
            activeSwapOffer
              ? (swapPartners[activeSwapOffer.partner] || {}).name ||
                activeSwapOffer.partner
              : ''
          "
          :amount-from="sendAmount"
          :from-name="sendAmounType.name || ''"
          :to-name="receiveAmountType.name || ''"
          :is-own-wallet="isReceivingNativeBdx"
          :wallet-address="info.address || ''"
          :recipient-address="recipientAddress"
          :is-recipient-valid="canUseRecipient"
          :refund-address="refundAddress"
          :is-refund-valid="canUseRefund"
          :is-refund-required="isSwapspaceRefundRequired"
          :refresh-seconds="offerRefreshSecondsLeft"
          :swapspace-links="swapspaceLinks"
          @seeAll="quickExchangeSeeAll"
          @continue="quickExchangeContinue"
          @recipientInput="address => recipientAddressValidator(address)"
          @refundInput="address => refundAddressValidator(address)"
          @openLink="openExternalLink"
        />
        <SwapConfirmPayment
          v-if="this.routes === 'makePayment'"
          :exchange-type="this.exechangeRateType"
          :floating-rate="floatingRateForCheckout"
          :fixed-rate="fixedRateForCheckout"
          :is-refund-optional="isSwapspace && !isSwapspaceRefundRequired"
          :recipient-address="this.recipientAddress.val"
          :refund-address="this.refundAddress.val"
          :send-chain-details="this.sendAmounType"
          :receive-chain-dtails="this.receiveAmountType"
          :pairs-min-max="isSwapspace ? {} : this.pairsMinMax"
          :min-max-warning-content="
            isSwapspace ? '' : this.minMaxWarningContent
          "
          @sending="sendAmounts($event)"
          @goback="leaveCheckout"
          @toHistory="navigateToHistory"
          @submit="confirmPayment"
        />
        <SwapTxnHistory
          v-if="this.routes === 'txnHistory'"
          :privacy-swap="this.privacySwap"
          @goback="leaveHistory"
        />
        <SwapTxnSettlement
          v-if="this.routes === 'settlement' && createdTxnDetails.status"
          :created-txn-details="createdTxnDetails.result"
          :exchange="createdTxnDetails.exchange_type || currentExchange"
          :floating-rate="floatingRateForCheckout"
          :fixed-rate="fixedRateForCheckout"
          :receive-chain-details="this.receiveAmountType"
          :send-chain-details="this.sendAmounType"
          :is-privacy-swap="this.privacySwap"
          @clearAllintervals="clearAllintervals"
          @toHistory="navigateToHistory"
          @goback="
            () => {
              navigation('mainPage', 1);
              clearState();
            }
          "
        />

        <swapStatus
          v-if="this.routes === 'swapStatus'"
          @toHistory="navigation('txnHistory', 1)"
          @newTxn="
            () => {
              navigation('mainPage', 1);
              clearState();
            }
          "
        />
        <SwapTxnCompeleted
          v-if="this.routes === 'txnCompleted'"
          :txn-status="this.txnStatus.result[0]"
          celebrate
          @openHistory="navigation('txnHistory', 1)"
          @newTxn="
            () => {
              navigation('mainPage', 1);
              clearState();
            }
          "
        />

        <SwapUnderMaintenance
          v-if="this.routes === 'maintenance'"
          :active-tab="swapTab"
          :show-exchange-tab="isExchangeTabAvailable"
          :show-swapspace-tab="isSwapspaceEnabled"
          @selectTab="selectSwapTab"
          @openHistory="navigateToHistory"
        />
      </div>
      <!-- Transaction preview. The privacy swap toggle and the Floating /
           Fixed rate-type choice have no behaviour hook yet, so they stay as
           they are. -->
      <aside
        v-if="
          this.routes === 'mainPage' ||
            this.routes === 'offers' ||
            this.routes === 'swapspaceAddress' ||
            this.routes === 'makePayment' ||
            this.routes === 'settlement' ||
            this.routes === 'swapStatus' ||
            ((this.routes === 'txnHistory' || this.routes === 'txnCompleted') &&
              this.historyPreview)
        "
        class="swap__side"
      >
        <div class="swap__side-head">
          <h2 class="swap__side-title">
            {{
              isSwapspace && isQuoteRoute
                ? this.$t("titles.swap.offerPreview")
                : this.$t("titles.swap.transactionPreview")
            }}
          </h2>
          <span v-if="this.routes !== 'swapStatus'" class="swap__side-badge">{{
            previewBadge
          }}</span>
        </div>
        <dl v-if="this.routes === 'swapStatus'" class="swap__order">
          <div class="swap__order-row">
            <dt>{{ this.$t("titles.swap.transactionID") }}</dt>
            <dd>{{ orderStatus.id }}</dd>
          </div>
          <div class="swap__order-row">
            <dt>{{ this.$t("titles.swap.youSent") }}</dt>
            <dd class="uppercase">
              {{ orderStatus.amountExpectedFrom }}
              {{ orderStatus.currencyFrom }}
            </dd>
          </div>
          <div v-if="orderStatus.payoutExtraId" class="swap__order-row">
            <dt>
              {{ orderStatus.payoutExtraIdName || $t("fieldLabels.memo") }}
            </dt>
            <dd>{{ orderStatus.payoutExtraId }}</dd>
          </div>
          <div class="swap__order-row">
            <dt>{{ this.$t("titles.swap.exchangeRate") }}</dt>
            <dd class="uppercase">
              1 {{ orderStatus.currencyFrom }} ≈
              {{ Number(orderStatus.rate).toFixed(8) }}
              {{ orderStatus.currencyTo }}
            </dd>
          </div>
          <div class="swap__order-row swap__order-row--stack">
            <dt class="uppercase">
              {{ this.$t("titles.swap.changellyAddress") }}
              ({{ orderStatus.currencyFrom }})
            </dt>
            <dd class="break-all">{{ orderStatus.payinAddress }}</dd>
          </div>
          <div class="swap__order-row swap__order-row--stack">
            <dt class="uppercase">
              {{ this.$t("fieldLabels.recipientAddress") }}
              ({{ orderStatus.currencyTo }})
            </dt>
            <dd class="break-all">{{ orderStatus.payoutAddress }}</dd>
          </div>
          <div class="swap__order-row swap__order-row--total">
            <dt>{{ this.$t("titles.swap.youGet") }}</dt>
            <dd class="uppercase">
              ≈ {{ orderStatus.amountExpectedTo }} {{ orderStatus.currencyTo }}
            </dd>
          </div>
        </dl>
        <table
          v-else-if="historyPreview && historyPreview.compact"
          style="width: 100%"
          class="txn-fee-details"
        >
          <tr>
            <td>{{ this.$t("titles.swap.youSend") }}</td>
            <td class="uppercase">
              {{ historyPreview.amountFrom }} {{ historyPreview.from }}
            </td>
          </tr>
          <tr>
            <td>{{ this.$t("titles.swap.exchangeRate") }}</td>
            <td class="uppercase">
              1 {{ historyPreview.from }} ≈ {{ historyPreview.rate }}
              {{ historyPreview.to }}
            </td>
          </tr>
          <tr v-if="historyPreview.partner">
            <td>{{ this.$t("titles.swap.partner") }}</td>
            <td>{{ historyPreview.partner }}</td>
          </tr>
          <tr v-if="historyPreview.networkFee">
            <td>{{ this.$t("titles.swap.networkFee") }}</td>
            <td class="uppercase">
              {{ historyPreview.networkFee }} {{ historyPreview.to }}
            </td>
          </tr>
          <tr>
            <td>{{ this.$t("titles.swap.status") }}</td>
            <td>{{ historyPreview.status }}</td>
          </tr>
          <tr>
            <td>{{ this.$t("titles.swap.youGet") }}</td>
            <td class="uppercase">
              {{ historyPreview.amountTo }} {{ historyPreview.to }}
            </td>
          </tr>
        </table>

        <table
          v-else-if="this.routes === 'txnHistory'"
          style="width: 100%"
          class="txn-fee-details"
        >
          <tr>
            <td>{{ this.$t("titles.swap.youSend") }}</td>
            <td class="uppercase">
              {{ historyPreview.amountFrom }} {{ historyPreview.from }}
            </td>
          </tr>
          <tr v-if="historyPreview.partner">
            <td>{{ this.$t("titles.swap.partner") }}</td>
            <td>{{ historyPreview.partner }}</td>
          </tr>
          <tr v-if="historyPreview.type === 'float'">
            <td>{{ this.$t("titles.swap.exchangeRate") }}</td>
            <td class="uppercase">
              1 {{ historyPreview.from }} ≈ {{ historyPreview.rate }}
              {{ historyPreview.to }}
            </td>
          </tr>
          <tr v-else>
            <td>{{ this.$t("titles.swap.fixedRate") }}</td>
            <td class="uppercase">
              1 {{ historyPreview.from }} = {{ historyPreview.amountTo }}
              {{ historyPreview.to }}
            </td>
          </tr>
          <tr v-if="historyPreview.type === 'float'">
            <td>{{ this.$t("titles.swap.exchangefee") }}</td>
            <td class="uppercase">
              {{ historyPreview.fee }} {{ historyPreview.to }}
            </td>
          </tr>
          <tr v-else>
            <td>{{ this.$t("titles.swap.fees") }}</td>
            <td style="font-size: 12px">
              {{ this.$t("titles.swap.allTheFees") }}
            </td>
          </tr>
          <tr v-if="historyPreview.type === 'float'">
            <td>{{ this.$t("titles.swap.networkFee") }}</td>
            <td class="uppercase">
              {{ historyPreview.networkFee }} {{ historyPreview.to }}
            </td>
          </tr>
          <tr
            v-if="
              historyPreview.confirmations !== null &&
                historyPreview.confirmations !== undefined
            "
          >
            <td>{{ this.$t("titles.swap.confirmations") }}</td>
            <td>
              {{
                $t("titles.swap.blocksCount", {
                  count: historyPreview.confirmations
                })
              }}
            </td>
          </tr>
          <tr>
            <td>{{ this.$t("titles.swap.youGet") }}</td>
            <td class="uppercase">
              {{ historyPreview.type === "float" ? "≈" : "" }}
              {{ historyPreview.amountTo }} {{ historyPreview.to }}
            </td>
          </tr>
        </table>

        <SwapOfferPreview v-else v-bind="offerPreviewProps" />
      </aside>
    </div>
  </q-page>
</template>

<script>
import moment from "moment";

import { required, decimal } from "vuelidate/lib/validators";
import BeldexField from "components/beldex_field";
import ConfirmDialog from "components/confirm_dialog";
import SwapConfirmPayment from "./swapConfirmPayment.vue";
import SwapTxnHistory from "./swapTxnHistory.vue";
import SwapTxnSettlement from "./swapTxnSettlement.vue";

import swapStatus from "./swapStatus.vue";
import SwapTxnCompeleted from "./swapTxnCompeleted.vue";
import SwapUnderMaintenance from "./swapUnderMaintenance.vue";
import { mapState } from "vuex";
import SwapCoinPicker from "./swapCoinPicker.vue";
import SwapOffers from "./swapOffers.vue";
import SwapOfferPreview from "./swapOfferPreview.vue";
import SwapQuickExchange from "./swapQuickExchange.vue";
import SwapAgreement from "./swapAgreement.vue";
import {
  pickBestOffer,
  getLowestMinimum,
  getHighestMaximum,
  isRefundRequired,
  isSwapspaceStatusFinal,
  isNativeBdx,
  searchCurrencies
} from "src/utils/swapspaceOffers";
import {
  swapExchangeList,
  getDefaultSwapExchange
} from "app/src-electron/main-process/config/config.js";

// Pause after the last keystroke in "You send" before re-quoting.
const AMOUNT_REQUOTE_DEBOUNCE_MS = 500;
// SwapSpace asks every partner at once, so wait a little longer.
const SWAPSPACE_REQUOTE_DEBOUNCE_MS = 600;

// How often rates, min/max limits and order status are re-requested from the
// exchange API, and only while the swap screen is on screen.
const SWAP_POLL_INTERVAL_MS = 30000;
// SwapSpace refreshes statuses about once a minute, and its API key's rate
// limit is shared by every install, so it is polled half as often.
const SWAPSPACE_POLL_INTERVAL_MS = 60000;

// Order statuses that never change again, so polling for them can stop.
const FINAL_ORDER_STATUSES = [
  "finished",
  "failed",
  "refunded",
  "expired",
  "overdue"
];

const EXCHANGE_LINKS = {
  quickex: {
    termsLink: "https://quickex.io/docs/terms-of-use",
    privacyPolicyLink: "https://quickex.io/docs/privacy-policy"
  },
  changelly: {
    termsLink: "https://changelly.com/terms-of-use",
    privacyPolicyLink: "https://changelly.com/privacy-policy"
  },
  swapspace: {
    termsLink: "https://swapspace.co/terms",
    privacyPolicyLink: "https://swapspace.co/privacy-policy"
  }
};

// What each provider's swap form offers. refundRule: "fixedOnly" asks for a
// refund address on fixed-rate swaps, "always" on every swap, "partner" when
// the chosen SwapSpace partner requires one.
const EXCHANGE_CAPABILITIES = {
  changelly: { privacySwap: true, refundRule: "fixedOnly", offers: false },
  quickex: { privacySwap: false, refundRule: "always", offers: false },
  swapspace: { privacySwap: false, refundRule: "partner", offers: true }
};

const PROVIDER_NAMES = {
  changelly: "Changelly",
  quickex: "QuickEx",
  swapspace: "SwapSpace"
};

export default {
  components: {
    BeldexField,
    SwapConfirmPayment,
    SwapTxnHistory,
    SwapTxnSettlement,
    swapStatus,
    SwapTxnCompeleted,
    SwapUnderMaintenance,
    SwapCoinPicker,
    SwapOffers,
    SwapOfferPreview,
    SwapQuickExchange,
    SwapAgreement
  },
  watch: {
    isValidRecipientAddress(newisValidRecipientAddress) {
      if (!this.recipientAddress.val) {
        this.recipientLoader = false;
        this.recipientAddress.error = false;
        return 0;
      }
      if (newisValidRecipientAddress) {
        // null: no format to check against here; the exchange decides.
        if (
          newisValidRecipientAddress.result ||
          newisValidRecipientAddress.result === null
        ) {
          this.recipientLoader = false;
          this.recipientAddress.error = false;
        } else {
          this.recipientAddress.error = true;
          this.recipientLoader = false;
        }
      }
    },
    isValidRefundAddress(isValidRefundAddress) {
      if (!this.refundAddress.val) {
        this.refundLoader = false;
        this.refundAddress.error = false;
        return 0;
      }
      if (isValidRefundAddress) {
        if (
          isValidRefundAddress.result ||
          isValidRefundAddress.result === null
        ) {
          this.refundLoader = false;
          this.refundAddress.error = false;
        } else {
          this.refundLoader = false;
          this.refundAddress.error = true;
        }
      }
    },
    sendAmount(newvalue) {
      // The min/max warning is local, so update it per keystroke; the quote
      // requests go to the exchange API, so wait until typing pauses.
      this.minMaxAmoutValidator(newvalue);
      // Drop the quote for the previous amount now, not when the debounced
      // re-quote runs: until then "You get" would show it next to the new
      // amount and Next would stay enabled (a fixed-rate order would reuse
      // its rateId with the new amount).
      this.$store.commit("gateway/set_exchangeAmount", { result: [] });
      this.$store.commit("gateway/set_fixedExchangeRate", { result: [] });
      this.clearSwapspaceOffers();
      this.scheduleAmountRequote();
    },
    pairsMinMax(newVal) {
      this.checkExchangeFallback(newVal);
      this.minMaxAmoutValidator(this.sendAmount);
    },
    exchange_amount(newVal) {
      this.checkExchangeFallback(newVal);
    },
    fixedExchangeRate(newVal) {
      this.checkExchangeFallback(newVal);
    },
    currencyList(newValue) {
      // Check if backend flagged maintenance (API failure)
      const rawCurrencyList = this.$store.state.gateway.currencyList;
      // A late list for the other tab's provider must not take over this tab.
      if (
        rawCurrencyList?.exchange_type &&
        (rawCurrencyList.exchange_type === "swapspace") !==
          (this.swapTab === "swapspace")
      ) {
        return;
      }
      if (rawCurrencyList?.maintenance) {
        this.swaploading = false;
        this.underMaintenance = true;
        this.navigation("maintenance", 1);
        return;
      }
      if (newValue && newValue.length > 0) {
        this.swaploading = false;
        if (rawCurrencyList?.exchange_type) {
          this.currentExchange = rawCurrencyList.exchange_type;
        }
        newValue.sort(function(a, b) {
          if (a.name.toLowerCase() < b.name.toLowerCase()) {
            return -1;
          }
          if (a.name.toLowerCase() > b.name.toLowerCase()) {
            return 1;
          }
          return 0;
        });
        this.filtercurrency = newValue;
        let fromCoin;
        let toCoin;
        let btcCoin = newValue.find(
          item =>
            item.name.toLowerCase() === "btc" &&
            item.protocol.toLowerCase() === "btc"
        );
        let bdxCoin = newValue.find(
          item =>
            item.name.toLowerCase() === "bdx" &&
            ["bdx", "beldex"].includes(item.protocol.toLowerCase())
        );
        if (bdxCoin.enabledTo) {
          fromCoin = btcCoin;
          toCoin = bdxCoin;
        } else {
          fromCoin = bdxCoin;
          toCoin = btcCoin;
        }
        this.sendAmounType = fromCoin;
        this.btcCoinDetails = bdxCoin.enabledTo ? fromCoin : toCoin;
        let filterCoin = newValue.filter(
          item =>
            item.enabled &&
            (item.name === "XMR" ||
              item.name === "ZEC" ||
              item.name === "DASH" ||
              item.name === "ROSE" ||
              item.name === "DCR" ||
              item.name === "ZEN" ||
              item.name === "NYM" ||
              item.name === "XVG" ||
              item.name === "ARRR" ||
              item.name === "DUSK" ||
              item.name === "FIRO" ||
              item.name === "VTC")
        );

        filterCoin.unshift(toCoin);
        this.privacyCurrency = filterCoin;
        if (toCoin.enabled && fromCoin.enabled) {
          this.bdxCoinDetails = bdxCoin;
          this.receiveAmountType = toCoin;
          this.restartAllIntervals();
        } else {
          this.underMaintenance = true;
          this.navigation("maintenance", 1);
        }
      }
    },

    createdTxnDetails(newTxn) {
      if (newTxn && newTxn.status === false) {
        this.swaploading = false;
        const raw = (newTxn.error && newTxn.error.message) || "";
        let message = raw || this.$t("notification.errors.swapCreateFailed");
        if (/sub account/i.test(raw)) {
          message = this.$t("notification.errors.swapNoSubAccount");
        } else if (newTxn.error && newTxn.error.i18n) {
          message = this.$gateway.geti18n(newTxn.error.i18n);
        }
        this.$q.notify({
          type: "negative",
          timeout: 5000,
          message
        });
        this.$store.commit("gateway/set_createdTxnDetails", {});
        if (this.isSwapspace) {
          this.navigation("makePayment", 4);
          // The fixed rate ran out: quote again and let the user confirm.
          // Only once: a partner that keeps refusing must not loop.
          if (
            newTxn.error?.i18n === "notification.errors.swapRateExpired" &&
            !this.hasRetriedRateExpired
          ) {
            this.hasRetriedRateExpired = true;
            this.requoteBeforeCreate(true);
          }
          return;
        }
        this.navigation("makePayment", 3);
        return;
      }
      if (newTxn.result) {
        this.swaploading = false;
        this.get_transaction_status();
      }
    },
    txnStatus(newStatus) {
      if (
        newStatus.hasOwnProperty("result") &&
        Array.isArray(newStatus.result) &&
        newStatus.result.length > 0
      ) {
        const status = newStatus.result[0].status;
        if (this.isOrderStatusFinal(newStatus.result[0])) {
          if (this.refreshTxnStatus) {
            clearInterval(this.refreshTxnStatus);
            this.refreshTxnStatus = null;
          }
          if (status === "finished") {
            this.navigation("txnCompleted", 5);
          }
        } else if (
          status === "confirming" ||
          status === "exchanging" ||
          status === "sending" ||
          status === "verifying"
        ) {
          this.navigation("swapStatus", 4);
          if (!this.refreshTxnStatus) {
            this.get_transaction_status();
          }
        }
      }
    },
    privacySwap() {
      this.clearState();
    },
    // A fresh SwapSpace quote arrived: restart the refresh countdown, and
    // finish a pending pre-create re-quote.
    "$store.state.gateway.swapOffers"(offers) {
      if (!this.isSwapspace) return;
      if (offers && offers.status === false && offers.error?.i18n) {
        this.swaploading = false;
        const errorI18n = offers.error.i18n;
        this.$q.notify({
          type: "negative",
          timeout: 4000,
          message: Array.isArray(errorI18n)
            ? this.$t(errorI18n[0], errorI18n[1])
            : this.$t(errorI18n)
        });
      }
      this.offerRefreshSecondsLeft = SWAPSPACE_POLL_INTERVAL_MS / 1000;
      this.refreshQuickExchangeOffer(offers);
      if (this.isAwaitingCreateQuote) {
        this.isAwaitingCreateQuote = false;
        this.finishCreateRequote(offers);
      }
    }
  },

  computed: mapState({
    orderStatus: state => state.gateway.txnStatus?.result?.[0] || {},
    currencyList: state => {
      let data = state.gateway.currencyList.result;
      let pushedData = [];
      // SwapSpace also lists BDX as a BEP20 token; the wallet side must be
      // native BDX, so the token is left out.
      const isSwapspaceList =
        state.gateway.currencyList.exchange_type === "swapspace";
      if (data) {
        Object.keys(data).length > 0 &&
          data.map(item => {
            if (
              isSwapspaceList &&
              item.ticker === "bdx" &&
              !isNativeBdx(item)
            ) {
              return;
            }
            item.value = item.ticker;
            pushedData.push(item);
          });
      }
      return pushedData;
    },

    exchange_amount: state => {
      let data = state.gateway.exchangeAmount;
      let result = {};
      if (data.hasOwnProperty("result")) {
        if (
          state.gateway.exchangeAmount.status &&
          state.gateway.exchangeAmount.result
        ) {
          result = { ...state.gateway.exchangeAmount.result[0] };
          if (data.exchange_type) result.exchange_type = data.exchange_type;
        }
      } else {
        result = { ...data };
      }
      return result;
    },
    fixedExchangeRate: state => {
      let data = state.gateway.fixedExchangeRate;
      let result = {};
      if (
        data.hasOwnProperty("result") &&
        state.gateway.fixedExchangeRate.result
      ) {
        result = { ...state.gateway.fixedExchangeRate.result[0] };
        if (data.exchange_type) result.exchange_type = data.exchange_type;
      }
      return result;
    },

    createdTxnDetails: state => state.gateway.createdTxnDetails,
    confirmationCount() {
      const d = this.createdTxnDetails && this.createdTxnDetails.result;
      if (!d) return null;
      const raw =
        d.raw_response && typeof d.raw_response === "object"
          ? d.raw_response
          : {};
      const count =
        d.minConfirmationsToTrade ??
        d.payinConfirmations ??
        raw.minConfirmationsToTrade ??
        raw.payinConfirmations;
      return count != null && count !== "" && !isNaN(Number(count))
        ? Number(count)
        : null;
    },
    txnStatus: state => state.gateway.txnStatus,

    isValidRecipientAddress: state =>
      state.gateway.RecipientAddressValidation.result,
    isValidRefundAddress: state => state.gateway.refundAddressValidation.result,
    pairsMinMax: state => {
      let data = state.gateway.pairsMinMax;
      let result = {};
      if (data.hasOwnProperty("result") && state.gateway.pairsMinMax.result) {
        result = { ...state.gateway.pairsMinMax.result[0] };
        if (data.exchange_type) result.exchange_type = data.exchange_type;
      }
      return result;
    },
    info: state => state.gateway.wallet.info,
    exchangeLinks() {
      return EXCHANGE_LINKS[this.currentExchange] ?? EXCHANGE_LINKS.changelly;
    },
    capabilities() {
      return (
        EXCHANGE_CAPABILITIES[this.currentExchange] ??
        EXCHANGE_CAPABILITIES.changelly
      );
    },
    isSwapspace() {
      return this.currentExchange === "swapspace";
    },
    isSwapspaceEnabled() {
      return Boolean(swapExchangeList.swapspace);
    },
    // The Exchange tab only exists while Changelly or QuickEx is enabled.
    isExchangeTabAvailable() {
      return Boolean(swapExchangeList.changelly || swapExchangeList.quickex);
    },
    swapspaceLinks() {
      return EXCHANGE_LINKS.swapspace;
    },
    swapOffers: state =>
      state.gateway.swapOffers?.status ? state.gateway.swapOffers.result : [],
    isLoadingOffers: state => state.gateway.swapOffers?.pending === true,
    // "You get" shows a spinner while the quote for the entered amount is
    // still being fetched.
    isReceiveAmountLoading() {
      if (!(Number(this.sendAmount) > 0)) return false;
      if (this.isSwapspace) return this.isLoadingOffers;
      const quote =
        this.exechangeRateType === "float"
          ? this.exchange_amount
          : this.fixedExchangeRate;
      return !quote?.amountTo && !quote?.hasOwnProperty("error");
    },
    swapPartners: state => state.gateway.swapPartners || {},
    selectedSwapOffer: state => state.gateway.selectedSwapOffer,
    bestSwapOffer() {
      return pickBestOffer(this.swapOffers, "all");
    },
    // The offer the preview and the order use: the one picked, else the best.
    activeSwapOffer() {
      return this.selectedSwapOffer || this.bestSwapOffer;
    },
    swapspaceMinimum() {
      return getLowestMinimum(this.swapOffers);
    },
    swapspaceMaximum() {
      return getHighestMaximum(this.swapOffers);
    },
    // Set only while the typed amount is outside what every partner accepts:
    // the limit to show (and to put into the field on click).
    swapspaceLimitError() {
      if (!this.isSwapspace) return null;
      const amount = Number(this.sendAmount);
      if (!(amount > 0)) return null;
      if (this.swapspaceMinimum && amount < Number(this.swapspaceMinimum)) {
        return { isMinimum: true, amount: this.swapspaceMinimum };
      }
      if (this.swapspaceMaximum && amount > this.swapspaceMaximum) {
        return { isMinimum: false, amount: this.swapspaceMaximum };
      }
      return null;
    },
    isSwapspaceRefundRequired() {
      const offer = this.activeSwapOffer;
      if (!offer) return false;
      return isRefundRequired(this.swapPartners[offer.partner], offer.fixed);
    },
    isReceivingNativeBdx() {
      return isNativeBdx(this.receiveAmountType);
    },
    // The chosen SwapSpace offer in the shape the checkout and payment
    // screens read for the other providers' quotes.
    swapspaceRate() {
      const offer = this.activeSwapOffer;
      if (!offer) return {};
      return {
        id: offer.rateId,
        from: this.sendAmounType.name,
        to: this.receiveAmountType.name,
        amountFrom: this.sendAmount,
        amountTo: offer.amountTo,
        rate: offer.rate,
        result: offer.rate,
        networkFee: 0,
        exchange_type: "swapspace"
      };
    },
    floatingRateForCheckout() {
      return this.isSwapspace ? this.swapspaceRate : this.exchange_amount;
    },
    fixedRateForCheckout() {
      return this.isSwapspace ? this.swapspaceRate : this.fixedExchangeRate;
    },
    stepLabels() {
      return this.isSwapspace
        ? [
            this.$t("titles.swap.exchangePair"),
            this.$t("titles.swap.chooseOfferStep"),
            this.$t("titles.swap.walletAddress"),
            this.$t("titles.swap.payment")
          ]
        : [
            this.$t("titles.swap.exchangePair"),
            this.$t("titles.swap.walletAddress"),
            this.$t("titles.swap.payment"),
            this.$t("titles.swap.exchange")
          ];
    },
    isQuoteRoute() {
      return ["mainPage", "offers", "swapspaceAddress", "makePayment"].includes(
        this.routes
      );
    },
    previewBadge() {
      if (!this.isQuoteRoute) return this.$t("titles.swap.estimate");
      const isFixed = this.isSwapspace
        ? Boolean(this.activeSwapOffer?.fixed)
        : this.exechangeRateType === "fixed";
      return isFixed
        ? this.$t("titles.swap.fixedLabel")
        : this.$t("titles.swap.bestRate");
    },
    createdOrderPartnerName() {
      if (this.routes !== "settlement") return "";
      const partner = this.createdTxnDetails?.result?.partner || "";
      return (this.swapPartners[partner] || {}).name || partner;
    },
    offerPreviewProps() {
      const confirmations =
        this.routes === "settlement" ? this.confirmationCount : null;
      const common = {
        sendAmount: this.sendAmount,
        fromName: this.sendAmounType.name || "",
        toName: this.receiveAmountType.name || "",
        confirmations,
        partnerName: this.createdOrderPartnerName
      };
      if (this.isSwapspace) {
        const offer = this.activeSwapOffer;
        return {
          ...common,
          rate: offer ? offer.rate : null,
          isFixed: Boolean(offer?.fixed),
          // Once the order exists the Partner row names it instead.
          exchangeName:
            offer && !this.createdOrderPartnerName
              ? this.swapPartners[offer.partner]?.name || offer.partner
              : "",
          eta: offer?.eta ? String(offer.eta).replace("-", "–") : "",
          feesText: this.$t("titles.swap.allFeesIncluded"),
          amountTo: offer ? offer.amountTo : null
        };
      }
      const exchangeName = PROVIDER_NAMES[this.currentExchange] || "";
      if (this.exechangeRateType === "float") {
        return {
          ...common,
          rate: this.exchange_amount.rate,
          exchangeName,
          exchangeFee: String(this.getFeeAmount()),
          networkFee: this.exchange_amount.networkFee
            ? Number(this.exchange_amount.networkFee).toFixed(8)
            : "--",
          amountTo: this.exchange_amount.amountTo
        };
      }
      return {
        ...common,
        rate: this.fixedExchangeRate.result,
        isFixed: true,
        fixedRateHint: this.$t("titles.swap.fixedRateUpdateSec"),
        exchangeName,
        feesText: this.$t("titles.swap.allTheFees"),
        amountTo: this.fixedExchangeRate.amountTo
      };
    },
    canUseRecipient() {
      const recipientResult = this.isValidRecipientAddress?.result;
      return (
        Boolean(this.recipientAddress.val) &&
        !this.recipientAddress.error &&
        (recipientResult === true || recipientResult === null)
      );
    },
    canUseRefund() {
      const refundResult = this.isValidRefundAddress?.result;
      return (
        Boolean(this.refundAddress.val) &&
        !this.refundAddress.error &&
        (refundResult === true || refundResult === null)
      );
    },
    canContinueSwapspaceAddress() {
      const isRecipientAccepted = this.canUseRecipient;
      const isRefundAccepted = this.refundAddress.val
        ? this.canUseRefund
        : !this.isSwapspaceRefundRequired;
      const isExtraIdFilled =
        this.destinationTag !== "yes" || Boolean(this.destinationTagValue);
      return Boolean(
        this.selectedSwapOffer &&
          isRecipientAccepted &&
          isRefundAccepted &&
          isExtraIdFilled &&
          this.isPartnerAccepted &&
          this.isSwapspaceAccepted
      );
    }
  }),

  validations: {
    sendAmount: {
      required,
      decimal
    },
    getAmount: {
      required
    }
  },
  provide() {
    return {
      // Lets the history detail view (swapWaitingTxnHistory) fill the
      // Transaction preview panel from its own order.
      setSwapPreview: preview => {
        this.historyPreview = preview;
      }
    };
  },
  data() {
    return {
      historyPreview: null,
      filtercurrency: [],
      sendAmount: 0.01,
      getAmount: "",
      agree: "no",
      destinationTag: "no",

      destinationTagValue: "",
      refundDestinationTag: "no",
      refundDestinationTagValue: "",
      refundAddress: { error: false, val: "" },
      routes: "mainPage",

      exechangeRateType: "float",
      recipientAddress: { error: false, val: "" },
      refreshFixedExchangeRate: "",
      refreshFloatExchangeRate: "",
      refreshTxnStatus: "",
      refreshMinMax: "",
      minMaxWarningContent: "",
      bdxCoinDetails: {},
      btcCoinDetails: {},
      sendAmounType: {
        name: "BTC",
        fullName: "Bitcoin",
        value: "btc"
      },
      receiveAmountType: {
        label: "",
        value: ""
      },
      sendAmounTypeOption: "",
      swaploading: true,
      searchTxt: "",
      recipientLoader: false,
      refundLoader: false,
      privacyCurrency: [],
      privacySwap: false,
      showPrivacyPopup: false,
      currentExchange: getDefaultSwapExchange(),
      underMaintenance: false,
      // The wallet layout keeps pages alive (<keep-alive>), so leaving the
      // swap screen doesn't destroy this page. False while another screen is
      // shown; no swap API polling is started then.
      isSwapScreenActive: true,
      // Set when the screen was left; the next visit starts from the default.
      isSwapResetPending: false,
      // Exchange tab (Changelly/QuickEx, picked automatically) or the
      // Swapspace tab.
      swapTab: "exchange",
      refreshOffers: null,
      offerRefreshTicker: null,
      offerRefreshSecondsLeft: SWAPSPACE_POLL_INTERVAL_MS / 1000,
      isQuickExchangeOpen: false,
      // True when the checkout was reached from the quick exchange dialog, so
      // "back" returns to the exchange screen instead of the offers/address step.
      isCheckoutFromQuickExchange: false,
      isPartnerAccepted: false,
      isSwapspaceAccepted: false,
      isRefundSectionOpen: false,
      // True while the offers are re-requested right before create.
      isAwaitingCreateQuote: false,
      hasRetriedRateExpired: false
    };
  },
  created() {
    // With both Exchange providers off, open on the Swapspace tab.
    if (this.isSwapspaceEnabled && !this.isExchangeTabAvailable) {
      this.swapTab = "swapspace";
      this.currentExchange = "swapspace";
    }
    // The currency list watcher only fires when the stored list changes, so
    // returning to this page would otherwise keep the default provider.
    if (this.swapTab === "swapspace") this.currentExchange = "swapspace";
    const listParams = { walletAddress: this.info.address };
    if (this.swapTab === "swapspace") listParams.exchange = "swapspace";
    this.$gateway.send("swap", "currency_list", listParams);
    if (this.isSwapspaceEnabled) {
      this.$gateway.send("swap", "partner_list", {});
    }
  },

  // Another wallet screen was opened: stop every swap API poll.
  deactivated() {
    this.isSwapScreenActive = false;
    this.stopAllSwapPolling();
    // The page is kept alive, so it would otherwise reopen on the step the
    // user left. Drop that step; activated() rebuilds the default screen.
    this.isSwapResetPending = true;
    this.isQuickExchangeOpen = false;
    this.isCheckoutFromQuickExchange = false;
    this.historyPreview = null;
    this.$store.commit("gateway/set_createdTxnDetails", {});
  },
  // Back on the swap screen: show the default screen again.
  activated() {
    this.isSwapScreenActive = true;
    if (this.isSwapResetPending) {
      this.isSwapResetPending = false;
      this.resetToDefaultScreen();
      return;
    }
    this.resumeSwapPolling();
  },
  beforeDestroy() {
    this.isSwapScreenActive = false;
    this.stopAllSwapPolling();
  },
  methods: {
    // Sends the request now, then repeats it every SWAP_POLL_INTERVAL_MS.
    // The interval id is kept in this[pollTimerName], replacing any earlier
    // poll stored there. Does nothing while another screen is shown.
    startSwapPolling(pollTimerName, method, params) {
      clearInterval(this[pollTimerName]);
      this[pollTimerName] = null;
      if (!this.isSwapScreenActive) return;
      this.$gateway.send("swap", method, params);
      const isSwapspacePoll = this.isSwapspace;
      this[pollTimerName] = setInterval(
        () => {
          // SwapSpace's rate limit is shared by every install: skip polls
          // while the window is in the background.
          if (isSwapspacePoll && !document.hasFocus()) return;
          this.$gateway.send("swap", method, params);
        },
        isSwapspacePoll ? SWAPSPACE_POLL_INTERVAL_MS : SWAP_POLL_INTERVAL_MS
      );
    },
    stopAllSwapPolling() {
      this.cancelAmountRequote();
      [
        "refreshFixedExchangeRate",
        "refreshFloatExchangeRate",
        "refreshTxnStatus",
        "refreshMinMax",
        "refreshOffers",
        "offerRefreshTicker"
      ].forEach(pollTimerName => {
        clearInterval(this[pollTimerName]);
        this[pollTimerName] = null;
      });
    },
    resumeSwapPolling() {
      if (this.underMaintenance) return;
      const hasCurrencyPair = Boolean(this.receiveAmountType.value);
      switch (this.routes) {
        case "mainPage":
        case "offers":
          // Before the first currency list arrives there's no pair to quote;
          // the currencyList watcher starts the polls then.
          if (hasCurrencyPair) this.restartAllIntervals();
          break;
        case "makePayment":
          // A SwapSpace offer is re-quoted right before create instead.
          if (hasCurrencyPair && !this.isSwapspace) this.restartAllIntervals();
          break;
        case "settlement":
        case "swapStatus":
          if (!this.isTrackedOrderFinal()) this.get_transaction_status();
          break;
        // txnHistory resumes its own polling; the other steps don't poll.
      }
    },
    // True when the latest status received is final for the order this
    // screen is tracking (not a leftover status of an earlier order).
    isTrackedOrderFinal() {
      const trackedOrderId =
        this.createdTxnDetails?.result?.id || this.orderStatus.id;
      return (
        Boolean(trackedOrderId) &&
        this.orderStatus.id === trackedOrderId &&
        this.isOrderStatusFinal(this.orderStatus)
      );
    },
    // SwapSpace's "expired" and "failed" can still change for 3 hours after
    // the order was created, so they only end polling after that.
    isOrderStatusFinal(order) {
      const orderExchange = order.exchange_type || this.currentExchange;
      if (orderExchange === "swapspace") {
        const createdAt = Number(
          order.createdAt || this.createdTxnDetails?.result?.createdAt || 0
        );
        return isSwapspaceStatusFinal(order.status, createdAt, Date.now());
      }
      return FINAL_ORDER_STATUSES.includes(order.status);
    },
    navigation(page, step) {
      this.$gateway.send("wallet", "set_stepperPosition", {
        data: step
      });
      this.routes = page;
      // Leaving for a later step stops the polls; whichever way the user comes
      // back to the form or the offers, the quotes and countdown must run again.
      const isOfferScreen = page === "mainPage" || page === "offers";
      if (
        this.isSwapspace &&
        isOfferScreen &&
        (!this.refreshOffers || !this.offerRefreshTicker)
      ) {
        this.startOfferPolling();
      }
    },
    navigateToHistory() {
      this.clearAllintervals();
      this.navigation("txnHistory", 1);
    },
    // Back from history: return to the maintenance notice when swap is
    // unavailable, since the exchange form has no currency data to show.
    leaveHistory() {
      if (this.underMaintenance) {
        this.navigation("maintenance", 1);
        return;
      }
      this.navigation("mainPage", 1);
      this.clearState();
    },
    sendAmounts(newvalue) {
      this.sendAmount = newvalue;
      this.clearAllintervals();
      this.minMaxAmoutValidator(newvalue);
      this.getExchangeRate();
      this.validateFixedIsEnabled();
      this.getFixedExchangeAmount();
    },
    minMaxPair() {
      let data = {
        fromDetails: this.sendAmounType,
        toDetails: this.receiveAmountType,
        privacySwap: this.privacySwap,
        amountFrom: this.sendAmount
      };
      this.startSwapPolling("refreshMinMax", "get_min_max", data);
    },
    searchCurrency(txt) {
      this.searchTxt = txt;
      if (this.searchTxt) {
        // Name, ticker, or contract address where the provider gives one.
        this.filtercurrency = searchCurrencies(this.currencyList, txt);
      } else {
        this.filtercurrency = this.currencyList;
      }
    },
    keyHandler(evt) {
      if (
        evt.key === "-" ||
        evt.key === "+" ||
        evt.key === "e" ||
        evt.key === "E"
      ) {
        evt.preventDefault();
      }
    },
    // While focused, QInput (type=number) keeps showing what was typed, and
    // the prop may not even change when the value is set to the same number,
    // so write the amount to the native input directly.
    syncSendAmountInput() {
      this.$nextTick(() => {
        const amountInputElement = this.$refs.sendAmountInput?.$refs?.input;
        const amountText = String(this.sendAmount ?? "");
        if (amountInputElement && amountInputElement.value !== amountText) {
          amountInputElement.value = amountText;
        }
      });
    },
    useMinAmount() {
      const min =
        this.exechangeRateType === "float"
          ? this.pairsMinMax?.minAmountFloat
          : this.pairsMinMax?.minAmountFixed;
      this.sendAmount = min;
      // A click isn't typing, so quote right away: run after the sendAmount
      // watcher has scheduled its debounced re-quote, and replace it.
      this.$nextTick(() => this.requoteAmount());
    },
    restartAllIntervals() {
      this.clearAllintervals();
      if (this.isSwapspace) {
        // One offers request covers the quote, the limits and the preview.
        this.startOfferPolling();
        return;
      }
      clearInterval(this.refreshMinMax);
      this.minMaxPair();
      this.getExchangeRate();
      this.validateFixedIsEnabled();
    },
    checkExchangeFallback(newVal) {
      const exchangeType =
        newVal?.exchange_type ||
        this.$store.state.gateway.exchangeAmount?.exchange_type ||
        this.$store.state.gateway.pairsMinMax?.exchange_type ||
        this.$store.state.gateway.fixedExchangeRate?.exchange_type;

      // A late answer for the other tab's provider must not switch providers.
      const isOtherTab =
        (this.swapTab === "swapspace") !== (exchangeType === "swapspace");
      if (exchangeType && !isOtherTab) {
        if (this.currentExchange !== exchangeType) {
          this.currentExchange = exchangeType;
          // Consent was given for the other provider's terms.
          this.agree = "no";
          if (this.routes === "mainPage") {
            this.restartAllIntervals();
          }
        }
      }
    },
    // The network chip only adds information for token networks (e.g. ERC20);
    // a coin whose protocol is just its own symbol shows no chip.
    showProtocol(currency) {
      const protocol = currency && currency.protocol;
      if (!protocol) return false;
      const own = [currency.name, currency.value, currency.ticker]
        .filter(Boolean)
        .map(v => String(v).toLowerCase());
      return !own.includes(String(protocol).toLowerCase());
    },
    sendAmountValidator() {
      this.clearSwapspaceOffers();
      this.refundAddress = { val: "", error: false };
      this.refundDestinationTag = "no";
      this.refundDestinationTagValue = "";
      // Exactly one side must be BDX: pick a non-BDX coin → other side is BDX;
      // pick BDX → other side must not be BDX.
      const sendIsBdx = this.sendAmounType.value === "bdx";
      const receiveIsBdx = this.receiveAmountType.value === "bdx";
      if (!sendIsBdx) {
        this.receiveAmountType = this.bdxCoinDetails;
      } else if (receiveIsBdx) {
        this.receiveAmountType = this.btcCoinDetails;
      }
      this.restartAllIntervals();
      if (
        !this.sendAmounType.fixRateEnabled ||
        !this.receiveAmountType.fixRateEnabled
      ) {
        this.exechangeRateType = "float";
      }
    },
    getAmountValidator() {
      this.clearSwapspaceOffers();
      this.recipientAddress = { val: "", error: false };
      this.refundAddress = { val: "", error: false };
      this.destinationTag = "no";
      this.destinationTagValue = "";

      const sendIsBdx = this.sendAmounType.value === "bdx";
      const receiveIsBdx = this.receiveAmountType.value === "bdx";
      if (!receiveIsBdx) {
        this.sendAmounType = this.bdxCoinDetails;
      } else if (sendIsBdx) {
        this.sendAmounType = this.btcCoinDetails;
      }
      this.restartAllIntervals();
      if (
        !this.sendAmounType.fixRateEnabled ||
        !this.receiveAmountType.fixRateEnabled
      ) {
        this.exechangeRateType = "float";
      }
    },
    swapCurrencyType() {
      [this.sendAmounType, this.receiveAmountType] = [
        this.receiveAmountType,
        this.sendAmounType
      ];
      this.swaploading = true;
      this.clearSwapspaceOffers();
      this.destinationTagValue = "";
      this.refundDestinationTagValue = "";
      this.recipientAddress = { val: "", error: false };
      this.refundAddress = { val: "", error: false };

      this.$store.commit("gateway/set_pairsMinMax", {
        result: [{ from: "", to: "", minAmountFloat: 0, maxAmountFloat: 0 }]
      });
      this.restartAllIntervals();
      if (
        !this.sendAmounType.fixRateEnabled ||
        !this.receiveAmountType.fixRateEnabled
      ) {
        this.exechangeRateType = "float";
      }
    },
    minMaxAmoutValidator(amount) {
      if (this.exchange_amount.hasOwnProperty("error")) {
        this.minMaxWarningContent = "min";
        this.swaploading = false;
      }
      if (this.exechangeRateType === "float") {
        if (
          this.pairsMinMax.minAmountFloat &&
          Number(amount) < Number(this.pairsMinMax.minAmountFloat)
        ) {
          this.minMaxWarningContent = "min";
          this.swaploading = false;
        } else if (
          this.pairsMinMax.maxAmountFloat &&
          Number(amount) > Number(this.pairsMinMax.maxAmountFloat)
        ) {
          this.minMaxWarningContent = "max";
          this.swaploading = false;
        } else {
          this.minMaxWarningContent = "";
        }
      } else {
        if (
          this.pairsMinMax.minAmountFixed &&
          Number(amount) < Number(this.pairsMinMax.minAmountFixed)
        ) {
          this.minMaxWarningContent = "min";
          this.swaploading = false;
        } else if (
          this.pairsMinMax.maxAmountFixed &&
          Number(amount) > Number(this.pairsMinMax.maxAmountFixed)
        ) {
          this.minMaxWarningContent = "max";
          this.swaploading = false;
        } else {
          this.minMaxWarningContent = "";
        }
      }
      this.swaploading = false;
    },
    clearState() {
      this.recipientAddress = { val: "", error: false };
      this.refundAddress.val = "";
      this.agree = "no";
      this.sendAmount = 0.01;
      this.destinationTag = "no";
      this.destinationTagValue = "";
      this.refundDestinationTag = "no";
      this.refundDestinationTagValue = "";
      this.$store.commit("gateway/set_createdTxnDetails", {});
      clearInterval(this.refreshTxnStatus);
      this.clearAllintervals();
      if (this.isSwapspace) {
        // The Exchange tab's quote calls would reach SwapSpace's amounts API.
        this.clearSwapspaceOffers();
        this.restartAllIntervals();
        return;
      }
      this.minMaxPair();
      this.getExchangeRate();
      this.validateFixedIsEnabled();
    },
    fixedCreateTxnValidation() {
      let previousTxnCreatedTime = localStorage.getItem("createdFixedTxnTime");
      if (!previousTxnCreatedTime) {
        return false;
      }
      let pdate = new Date(previousTxnCreatedTime);

      if (moment(pdate).format("L") === moment().format("L")) {
        pdate = pdate.setMinutes(pdate.getMinutes() + 15);
        const currentTime = new Date();
        const sub = pdate > currentTime;

        return sub;
      } else {
        return false;
      }
    },
    disableValidation() {
      let fixed_validation;
      if (this.isRefundAddressAsked()) {
        fixed_validation = this.isValidRefundAddress.result;
      } else {
        fixed_validation = true;
      }

      let receiveFund = "";
      let refundAdd = "";
      if (!this.isRefundAddressAsked()) {
        receiveFund = this.exchange_amount.amountTo;
        refundAdd = true;
      } else {
        refundAdd = this.refundAddress.val;
        receiveFund =
          this.exechangeRateType === "float"
            ? this.exchange_amount.amountTo
            : this.fixedExchangeRate.amountTo;
      }
      let destiniTag;
      if (this.destinationTag === "yes") {
        destiniTag = this.destinationTagValue;
      } else {
        destiniTag = true;
      }
      let refundDestiniTag;
      if (this.refundDestinationTag === "yes") {
        refundDestiniTag = this.refundDestinationTagValue;
      } else {
        refundDestiniTag = true;
      }

      return (
        this.sendAmount > 0 &&
        this.agree === "yes" &&
        receiveFund > 0 &&
        refundAdd &&
        this.recipientAddress.val &&
        this.isValidRecipientAddress.result &&
        fixed_validation &&
        destiniTag &&
        refundDestiniTag
      );
    },
    openExternalLink(url) {
      this.$gateway.send("core", "open_url", { url });
    },
    getExchangeRate() {
      this.$store.commit("gateway/set_exchangeAmount", { result: [] });

      let data = {
        fromDetails: this.sendAmounType,
        toDetails: this.receiveAmountType,
        amountFrom: this.sendAmount,
        privacySwap: this.privacySwap
      };
      this.startSwapPolling(
        "refreshFloatExchangeRate",
        "exchange_amount",
        data
      );
    },
    // Debounced re-quote for the "You send" amount (see the sendAmount
    // watcher), so each keystroke doesn't fire exchange API requests.
    scheduleAmountRequote() {
      this.cancelAmountRequote();
      this.amountRequoteTimer = setTimeout(
        () => {
          this.amountRequoteTimer = null;
          this.requoteAmount();
        },
        this.isSwapspace
          ? SWAPSPACE_REQUOTE_DEBOUNCE_MS
          : AMOUNT_REQUOTE_DEBOUNCE_MS
      );
    },
    requoteAmount() {
      if (this.isSwapspace) {
        this.restartAllIntervals();
        return;
      }
      this.clearAllintervals();
      this.getExchangeRate();
      this.validateFixedIsEnabled();
    },
    cancelAmountRequote() {
      clearTimeout(this.amountRequoteTimer);
      this.amountRequoteTimer = null;
    },
    clearAllintervals() {
      // A pending debounced re-quote would restart the intervals being stopped.
      this.cancelAmountRequote();
      clearInterval(this.refreshFixedExchangeRate);
      clearInterval(this.refreshFloatExchangeRate);
      if (this.routes !== "swapStatus" && this.routes !== "settlement") {
        clearInterval(this.refreshTxnStatus);
        this.refreshTxnStatus = null;
      }
      clearInterval(this.refreshMinMax);
      clearInterval(this.refreshOffers);
      this.refreshOffers = null;
      clearInterval(this.offerRefreshTicker);
      this.offerRefreshTicker = null;
    },

    getFixedExchangeAmount() {
      this.$store.commit("gateway/set_fixedExchangeRate", { result: [] });
      let data = {
        from: this.sendAmounType.value,
        to: this.receiveAmountType.value,
        amountFrom: this.sendAmount,
        privacySwap: this.privacySwap
      };

      this.startSwapPolling(
        "refreshFixedExchangeRate",
        "fixed_exchange_amount",
        data
      );
    },
    validateFixedIsEnabled() {
      if (
        this.sendAmounType.fixRateEnabled &&
        this.receiveAmountType.fixRateEnabled
      ) {
        this.getFixedExchangeAmount();
      }
    },
    exchangeData() {
      let result;
      if (this.exechangeRateType === "float") {
        result = this.exchange_amount;
      } else {
        result = this.fixedExchangeRate;
      }
      return result;
    },

    recipientAddressValidator(val) {
      this.recipientAddress.val = val;
      this.recipientLoader = true;

      this.$store.commit("gateway/set_validateAddress", {
        result: false
      });
      let params = {
        address: this.recipientAddress.val,
        currency: this.receiveAmountType.value,
        currencyNetWork: this.receiveAmountType.protocol,
        privacySwap: this.privacySwap
      };
      if (this.recipientAddress.val) {
        this.$gateway.send("swap", "validate_address", params);
      }
    },
    refundAddressValidator(val) {
      this.refundAddress.val = val;
      this.refundLoader = true;
      this.$store.commit("gateway/set_refundAddressValidation", {
        result: false
      });
      let params = {
        address: this.refundAddress.val,
        currency: this.sendAmounType.value,
        privacySwap: this.privacySwap,
        currencyNetWork: this.sendAmounType.protocol
      };
      if (this.refundAddress.val) {
        this.$gateway.send("swap", "refundAddressValidation", params);
      }
    },
    next() {
      let refundAdderss = this.isRefundAddressAsked()
        ? this.isValidRefundAddress.result
        : true;
      if (
        this.sendAmount > 0 &&
        this.agree === "yes" &&
        this.isValidRecipientAddress.result &&
        refundAdderss
      ) {
        this.routes = "makePayment";
        this.$gateway.send("wallet", "set_stepperPosition", {
          data: 3
        });
      } else {
        this.$q.notify({
          type: "negative",
          timeout: 1000,
          message: this.$t("notification.errors.fillInputs")
        });
      }
    },
    confirmPayment() {
      this.clearAllintervals();
      clearInterval(this.refreshMinMax);
      if (this.isSwapspace) {
        this.requoteBeforeCreate();
        return;
      }
      if (this.exechangeRateType === "float") {
        this.createtxn();
      } else {
        this.create_fixed_transaction();
      }
    },
    createtxn() {
      let data = {
        from: this.sendAmounType.value,
        networkFrom: this.sendAmounType.protocol,
        to: this.receiveAmountType.value,
        networkTo: this.receiveAmountType.protocol,
        address: this.recipientAddress.val,
        amountFrom: this.sendAmount,
        walletAddress: this.info.address,
        privacySwap: this.privacySwap,
        blockchainFrom: this.sendAmounType.blockchain || null,
        blockchainTo: this.receiveAmountType.blockchain || null
      };
      if (this.refundAddress && this.refundAddress.val) {
        data.refundAddress = this.refundAddress.val;
      }
      if (this.destinationTag === "yes") {
        data.extraId = this.destinationTagValue;
      }
      if (this.refundDestinationTag === "yes") {
        data.refundExtraId = this.refundDestinationTagValue;
      }
      this.$gateway.send("swap", "create_transaction", data);
      this.swaploading = true;
      this.navigation("settlement", 3);
    },
    create_fixed_transaction() {
      let data = {
        from: this.sendAmounType.value,
        to: this.receiveAmountType.value,
        address: this.recipientAddress.val,
        amountFrom: this.sendAmount,
        rateId: this.fixedExchangeRate.id,
        id: this.createdTxnDetails?.result?.id,
        privacySwap: this.privacySwap || false,
        walletAddress: this.info.address
      };
      if (this.destinationTag === "yes") {
        data.extraId = this.destinationTagValue;
      }
      if (this.refundDestinationTag === "yes") {
        data.refundExtraId = this.refundDestinationTagValue;
      }
      this.$gateway.send("swap", "create_fixed_transaction", data);
      this.swaploading = true;
      this.navigation("settlement", 3);
      localStorage.setItem("createdFixedTxnTime", new Date());
    },
    get_transaction_status(params) {
      const txnId =
        this.createdTxnDetails?.result?.id ||
        params?.id ||
        this.txnStatus?.result?.[0]?.id;
      if (!txnId) return;
      let data = {
        id: txnId,
        privacySwap: this.privacySwap || params?.privacySwap || false,
        walletAddress: this.info?.address
      };
      if (params?.exchange_type || params?.exchange) {
        data.exchange = params.exchange_type || params.exchange;
      }
      this.startSwapPolling("refreshTxnStatus", "transaction_status", data);
    },
    // Refund address field: Changelly on fixed rate, QuickEx always,
    // SwapSpace when the chosen partner requires one (its own step).
    isRefundAddressAsked() {
      if (this.capabilities.refundRule === "always") return true;
      if (this.capabilities.refundRule === "partner") {
        return this.isSwapspaceRefundRequired;
      }
      return this.exechangeRateType === "fixed";
    },
    // ---- SwapSpace -------------------------------------------------------
    selectSwapTab(tab) {
      if (tab === this.swapTab) return;
      this.swapTab = tab;
      this.underMaintenance = false;
      this.minMaxWarningContent = "";
      // Pair, amount and offer start over for the other provider.
      this.clearAllintervals();
      this.clearSwapspaceOffers();
      this.recipientAddress = { val: "", error: false };
      this.refundAddress = { val: "", error: false };
      this.agree = "no";
      this.sendAmount = 0.01;
      this.exechangeRateType = "float";
      this.swaploading = true;
      this.navigation("mainPage", 1);
      const params = { walletAddress: this.info.address };
      if (tab === "swapspace") {
        this.currentExchange = "swapspace";
        params.exchange = "swapspace";
      }
      this.$gateway.send("swap", "currency_list", params);
    },
    // Default screen: the main exchange form on the first available tab.
    resetToDefaultScreen() {
      const defaultTab =
        this.isSwapspaceEnabled && !this.isExchangeTabAvailable
          ? "swapspace"
          : "exchange";
      this.isPartnerAccepted = false;
      this.isSwapspaceAccepted = false;
      this.isRefundSectionOpen = false;
      this.isAwaitingCreateQuote = false;
      this.hasRetriedRateExpired = false;
      this.exechangeRateType = "float";
      if (defaultTab === "exchange")
        this.currentExchange = getDefaultSwapExchange();
      // selectSwapTab ignores the tab that is already selected.
      this.swapTab = "";
      this.selectSwapTab(defaultTab);
    },
    // Back to the tab the user was on, e.g. from history.
    reselectCurrentTab() {
      const tab = this.swapTab;
      this.swapTab = "";
      this.selectSwapTab(tab);
    },
    swapspaceOfferParams() {
      return {
        fromDetails: this.sendAmounType,
        toDetails: this.receiveAmountType,
        amountFrom: this.sendAmount
      };
    },
    startOfferPolling() {
      if (!this.receiveAmountType.value || !(Number(this.sendAmount) > 0)) {
        return;
      }
      this.startSwapPolling(
        "refreshOffers",
        "offer_list",
        this.swapspaceOfferParams()
      );
      clearInterval(this.offerRefreshTicker);
      this.offerRefreshSecondsLeft = SWAPSPACE_POLL_INTERVAL_MS / 1000;
      this.offerRefreshTicker = setInterval(() => {
        if (this.offerRefreshSecondsLeft > 0) this.offerRefreshSecondsLeft -= 1;
      }, 1000);
    },
    // The pair or amount changed: earlier offers no longer apply.
    clearSwapspaceOffers() {
      if (!this.isSwapspace) return;
      this.$store.commit("gateway/set_swapOffers", {
        status: false,
        result: [],
        pending: true
      });
      this.$store.commit("gateway/set_selectedSwapOffer", null);
    },
    openOffers() {
      this.isCheckoutFromQuickExchange = false;
      this.navigation("offers", 2);
      if (!this.refreshOffers) this.startOfferPolling();
    },
    // Own wallet as the default recipient when receiving BDX.
    prefillOwnRecipient(isForced = false) {
      if (
        this.isReceivingNativeBdx &&
        (isForced || !this.recipientAddress.val)
      ) {
        this.recipientAddressValidator(this.info.address);
      }
    },
    selectSwapspaceOffer(offer) {
      this.$store.commit("gateway/set_selectedSwapOffer", offer);
      this.exechangeRateType = offer.fixed ? "fixed" : "float";
      this.isPartnerAccepted = false;
      this.isSwapspaceAccepted = false;
      this.isRefundSectionOpen = this.isSwapspaceRefundRequired;
      this.clearAllintervals();
      this.prefillOwnRecipient();
      this.navigation("swapspaceAddress", 3);
    },
    // Click on the "Minimum"/"Maximum" error: put that limit into the field.
    useSwapspaceLimit() {
      this.sendAmount = String(this.swapspaceLimitError.amount);
      this.syncSendAmountInput();
      this.$v.sendAmount.$touch();
    },
    openQuickExchange() {
      // Quick exchange has no memo field: such coins go through the offers.
      if (this.receiveAmountType?.extraIdName) {
        this.openOffers();
        return;
      }
      if (!this.bestSwapOffer) {
        this.$q.notify({
          type: "negative",
          timeout: 3000,
          message: this.$t("notification.errors.swapNoOffers")
        });
        return;
      }
      this.$store.commit("gateway/set_selectedSwapOffer", this.bestSwapOffer);
      this.exechangeRateType = this.bestSwapOffer.fixed ? "fixed" : "float";
      // Each opening starts empty: nothing typed on an earlier visit stays.
      this.clearQuickExchangeInputs();
      // The dialog says "own wallet": make that true, whatever was typed before.
      this.prefillOwnRecipient(true);
      this.isQuickExchangeOpen = true;
    },
    clearQuickExchangeInputs() {
      this.recipientAddress = { error: false, val: "" };
      this.refundAddress = { error: false, val: "" };
      this.recipientLoader = false;
      this.refundLoader = false;
      this.isPartnerAccepted = false;
      this.isSwapspaceAccepted = false;
      this.$store.commit("gateway/set_validateAddress", { result: false });
      this.$store.commit("gateway/set_refundAddressValidation", {
        result: false
      });
    },
    // The dialog shows a copy of the offer taken when it opened: swap in the
    // same partner's newly polled quote so the rate and amount really refresh.
    refreshQuickExchangeOffer(offersResponse) {
      if (!this.isQuickExchangeOpen || !this.selectedSwapOffer) return;
      const openedOffer = this.selectedSwapOffer;
      const freshOffer = (offersResponse?.result || []).find(
        offer =>
          offer.available &&
          offer.partner === openedOffer.partner &&
          offer.fixed === openedOffer.fixed
      );
      if (freshOffer) {
        this.$store.commit("gateway/set_selectedSwapOffer", freshOffer);
      }
    },
    quickExchangeSeeAll() {
      this.isQuickExchangeOpen = false;
      this.openOffers();
    },
    quickExchangeContinue() {
      this.isQuickExchangeOpen = false;
      this.isCheckoutFromQuickExchange = true;
      this.clearAllintervals();
      this.navigation("makePayment", 4);
    },
    swapspaceAddressNext() {
      if (!this.canContinueSwapspaceAddress) return;
      this.isCheckoutFromQuickExchange = false;
      this.navigation("makePayment", 4);
    },
    // Back from the confirm-payment screen: return to the exchange screen
    // with the form reset, like the other ways of leaving a swap.
    leaveCheckout() {
      this.isAwaitingCreateQuote = false;
      const cameFromQuickExchange = this.isCheckoutFromQuickExchange;
      this.isCheckoutFromQuickExchange = false;
      // Came from the quick exchange dialog: go back to the exchange screen
      // and reopen the dialog with what the user already entered.
      if (cameFromQuickExchange && this.isSwapspace) {
        this.navigation("mainPage", 1);
        this.isQuickExchangeOpen = true;
        return;
      }
      // Came from the wallet address step: go back to it, keeping the input.
      if (this.isSwapspace && this.selectedSwapOffer) {
        this.navigation("swapspaceAddress", 3);
        return;
      }
      // Default pair is BTC to BDX, set now so the old coins do not show
      // while the currency list reloads (when BDX can be received).
      if (this.bdxCoinDetails.enabledTo && this.btcCoinDetails.value) {
        this.sendAmounType = this.btcCoinDetails;
        this.receiveAmountType = this.bdxCoinDetails;
      }
      // Reloads the currency list, which sets the pair again, and resets the
      // form and offers.
      this.reselectCurrentTab();
    },
    // Right before create: ask again, so a fixed offer's rateId is fresh and
    // the user sees any change in the amount.
    requoteBeforeCreate(isRetry = false) {
      if (!this.selectedSwapOffer) return;
      if (!isRetry) this.hasRetriedRateExpired = false;
      this.isAwaitingCreateQuote = true;
      this.swaploading = true;
      this.$gateway.send("swap", "offer_list", this.swapspaceOfferParams());
    },
    finishCreateRequote(offersResponse) {
      const selectedOffer = this.selectedSwapOffer;
      const freshOffer = (offersResponse?.result || []).find(
        offer =>
          offer.available &&
          offer.partner === selectedOffer?.partner &&
          offer.fixed === selectedOffer?.fixed
      );
      if (!freshOffer) {
        this.swaploading = false;
        this.$q.notify({
          type: "negative",
          timeout: 5000,
          message: this.$t("notification.errors.swapNoOffers")
        });
        this.openOffers();
        return;
      }
      if (freshOffer.amountTo === selectedOffer.amountTo) {
        this.createSwapspaceExchange(freshOffer);
        return;
      }
      this.swaploading = false;
      this.$q
        .dialog({
          component: ConfirmDialog,
          parent: this,
          title: this.$t("titles.swap.rateChangedTitle"),
          message: this.$t("titles.swap.rateChangedConfirm", {
            amount: freshOffer.amountTo,
            coin: this.receiveAmountType.name
          }),
          okLabel: this.$t("dialog.buttons.ok"),
          cancelLabel: this.$t("dialog.buttons.cancel"),
          icon: "warning",
          iconTone: "accent"
        })
        .onOk(() => {
          this.$store.commit("gateway/set_selectedSwapOffer", freshOffer);
          this.createSwapspaceExchange(freshOffer);
        });
    },
    createSwapspaceExchange(offer) {
      const data = {
        exchange_type: "swapspace",
        partner: offer.partner,
        fixed: offer.fixed,
        rateId: offer.rateId,
        from: this.sendAmounType.value,
        networkFrom: this.sendAmounType.protocol,
        to: this.receiveAmountType.value,
        networkTo: this.receiveAmountType.protocol,
        address: this.recipientAddress.val,
        amountFrom: this.sendAmount,
        walletAddress: this.info.address,
        privacySwap: false
      };
      if (this.refundAddress.val) data.refundAddress = this.refundAddress.val;
      if (this.destinationTag === "yes") {
        data.extraId = this.destinationTagValue;
      }
      if (this.refundDestinationTag === "yes") {
        data.refundExtraId = this.refundDestinationTagValue;
      }
      this.$gateway.send("swap", "create_transaction", data);
      this.swaploading = true;
      this.navigation("settlement", 4);
    },
    getFeeAmount() {
      if (this.exchange_amount?.fee) {
        return Number(this.exchange_amount.fee).toFixed(8);
      }

      if (this.exchange_amount?.networkFee) {
        return "0";
      }

      return "--";
    }
  }
};
</script>

<style lang="scss">
// Swap. Legacy rules beaten here live in
// app.styl: `.swap`, `.txn-fee-details`, `.info-wrapper`, `.terms-condition`,
// `.destination-tag-wrapper`, `.box-input`, `.validMinMaxAmount-wrapper`,
// `.dropdown-send-type`, `.swap-btn`.
.beldex-app .swap {
  position: relative;
  // app.styl `.swap { height calc(100vh - 405px); overflow-y auto; card }`
  height: auto;
  min-height: 0 !important; // beats q-page's inline min-height
  padding: 0;
  overflow: visible;
  color: var(--beldex-text);
  background-color: transparent;
  border-radius: 0;
  box-shadow: none;
  // Fill the content area so the absolutely-positioned loading overlay
  // (q-inner-loading) covers the whole screen, not just the content height.
  display: flex;
  flex: 1 0 auto;
  flex-direction: column;

  &__layout {
    display: flex;
    align-items: stretch;
    gap: var(--beldex-space-5);
  }

  // Maintenance: the panel fills the content area.
  &--fill {
    display: flex;
    flex: 1 0 auto;
    flex-direction: column;

    .swap__layout {
      flex: 1 1 auto;
    }

    .swap__main {
      display: flex;
      flex-direction: column;
    }
  }

  // History fills the content area but stops short of the very bottom.
  &--history {
    padding-bottom: 24px;
  }

  &__main {
    flex: 1 1 auto;
    min-width: 0;
    padding: var(--beldex-space-5);
    background-color: var(--beldex-panel-glass);
    border: 1px solid var(--beldex-border);
  }

  &__side {
    position: sticky;
    top: 0;
    flex: 0 0 clamp(320px, 28%, 400px);
    min-width: 0;
    max-width: 400px;
    padding: var(--beldex-space-5);
    background-color: var(--beldex-panel-glass);
    border: 1px solid var(--beldex-border);
  }

  &__side-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: var(--beldex-space-4);
    margin-bottom: var(--beldex-space-3);
    border-bottom: 1px solid var(--beldex-hairline);
  }

  &__side-badge {
    padding: 4px var(--beldex-space-2);
    font-family: var(--beldex-font-mono);
    font-size: var(--beldex-text-xs);
    letter-spacing: 0.5px;
    color: var(--beldex-text-muted);
    text-transform: uppercase;
    background-color: rgba(235, 235, 235, 0.05);
    border: 1px solid var(--beldex-border);
  }

  &__side-title {
    margin: 0;
    font-family: var(--beldex-font-sans);
    font-size: 14px;
    font-weight: 600;
    letter-spacing: -0.35px;
    color: var(--beldex-text-strong);
  }

  &__refresh {
    display: inline-flex;
    align-items: center;
    gap: var(--beldex-space-2);
    margin: 0 var(--beldex-space-4) 0 auto;
    font-family: var(--beldex-font-mono);
    font-size: var(--beldex-text-sm);
    color: var(--beldex-text-muted);
  }

  &__pair {
    display: block;
  }

  &__stepper {
    display: flex;
    align-items: center;
    gap: var(--beldex-space-4);
    padding: var(--beldex-space-3) var(--beldex-space-4);
    margin-bottom: var(--beldex-space-5);
    background-color: rgba(8, 8, 8, 0.8);
    border: 1px solid var(--beldex-hairline);
  }

  &__step {
    display: inline-flex;
    flex: none;
    align-items: center;
    gap: var(--beldex-space-2);
    font-family: var(--beldex-font-mono);
    font-size: var(--beldex-text-sm);
    letter-spacing: 0.5px;
    color: var(--beldex-text-muted);
    text-transform: uppercase;
    white-space: nowrap;

    &--active {
      color: var(--beldex-text);
    }
  }

  &__step-marker {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 20px;
    height: 20px;
    padding: 0 3px;
    font-size: 9px;
    color: var(--beldex-text-muted);
    border: 1px solid var(--beldex-border-strong);
  }

  // Spelled out: `&__a &__b` would repeat the `.beldex-app` prefix.
  .swap__step--active .swap__step-marker {
    font-weight: 700;
    color: #000;
    background-color: var(--beldex-accent);
    border-color: var(--beldex-accent);
  }

  .swap__step--done .swap__step-marker {
    color: var(--beldex-accent);
    background-color: var(--beldex-accent-bg);
    border-color: var(--beldex-accent-border);
  }

  &__step-line {
    flex: 1 1 auto;
    height: 1px;
    background-color: var(--beldex-divider);
  }

  header,
  .text-h6 {
    font-family: var(--beldex-font-sans);
    font-size: 14px;
    font-weight: 600;
    color: var(--beldex-text-strong);
  }

  // Preview list: label left, value right, hairline rows.
  .txn-fee-details {
    width: 100%;
    border: 0;
    border-radius: 0;

    td {
      padding: var(--beldex-space-3) 0;
      font-family: var(--beldex-font-mono);
      font-size: var(--beldex-text-sm);
      color: var(--beldex-text);
      border-bottom: 1px solid var(--beldex-hairline);
    }

    td:nth-child(1) {
      width: auto;
      color: var(--beldex-text-muted);
      text-transform: uppercase;
      border-right: 0;
    }

    // Keep amounts whole ("11064.03 BDX"); a long translated label wraps
    // instead of pushing the value onto a second line mid-word.
    // Very long values (e.g. a pasted 50-digit amount) break anywhere so
    // they cannot widen the side panel.
    td:nth-child(2) {
      text-align: right;
      overflow-wrap: anywhere;
    }

    td:nth-child(1) {
      white-space: nowrap;
    }

    tr:nth-child(1) td {
      padding-top: var(--beldex-space-3);
    }

    tr:last-child td {
      padding-top: var(--beldex-space-5);
      color: var(--beldex-accent);
      font-weight: 700;
      border-top: 0;
      border-bottom: 0;
    }

    tr:last-child td:nth-child(1) {
      color: var(--beldex-text);
      font-weight: 400;
    }

    tr:last-child td:nth-child(2) {
      font-size: var(--beldex-text-lg);
    }

    .fixed-rate-hint {
      color: var(--beldex-text-faint);
    }
  }

  // "Minimum / Maximum amount" warning → red notice.
  .validMinMaxAmount-wrapper {
    width: 100%;
    padding: var(--beldex-space-3) var(--beldex-space-4);
    margin-top: var(--beldex-space-3);
    font-size: var(--beldex-text-sm);
    color: var(--beldex-danger);
    background-color: var(--beldex-danger-wash);
    border: 1px solid var(--beldex-danger-border);
    border-radius: 0;

    .minmax-warning-icon {
      flex: none;
      margin-right: var(--beldex-space-3);
      vertical-align: -3px;
    }
  }

  .swap-btn.q-btn {
    width: 36px;
    height: 36px;
    min-height: 36px;
    padding: 0;
    color: var(--beldex-text) !important;
    background-color: var(--beldex-panel) !important; // beats .bg-accent
    border: 1px solid var(--beldex-border-strong);
    border-radius: 0 !important;
    transition: background-color var(--beldex-hover-transition),
      border-color var(--beldex-hover-transition),
      color var(--beldex-hover-transition);

    &:hover:not(.disabled):not([disabled]) {
      color: var(--beldex-hover-icon) !important;
      background-color: var(--beldex-hover-fill) !important;
      border-color: var(--beldex-hover-border);
    }
  }

  .currency-btn {
    font-size: var(--beldex-text-md);
  }

  // Notes and hints.
  .info-wrapper,
  .destination-tag-wrapper {
    padding: var(--beldex-space-3) var(--beldex-space-4);
    font-size: var(--beldex-text-sm);
    line-height: 17px;
    color: var(--beldex-text-muted);
    border: 1px solid var(--beldex-border);
    border-radius: 0;

    .hint {
      color: var(--beldex-text-muted);
    }
  }

  // Icon + text on one line with a small gap. The template still carries
  // percentage widths for the two cells; `!important` beats those inline
  // styles so the gap no longer grows with the box width.
  .info-wrapper {
    flex-wrap: nowrap;
    align-items: flex-start;
    gap: var(--beldex-space-3);

    > div:first-child {
      flex: none;
      width: auto !important;
      padding-top: 2px !important;
    }

    > div:last-child {
      flex: 1;
      width: auto !important;
    }
  }

  .terms-condition {
    display: flex;
    align-items: center;
    gap: var(--beldex-space-3);
    text-align: left;
    font-family: var(--beldex-font-mono);
    font-size: var(--beldex-text-md);
    color: var(--beldex-text);

    a {
      color: var(--beldex-text);
      text-decoration: underline;
      cursor: pointer;
    }
  }

  // Checkboxes: dark square with a hairline border; selected = green border
  // and a small green square (same mark as .beldex-check--on and the
  // Rate type options), instead of Quasar's filled tick.
  .q-checkbox {
    .q-checkbox__bg {
      background-color: #000;
      border: 1px solid var(--beldex-text-muted);
      border-radius: 0;
    }

    .q-checkbox__svg {
      display: none;
    }

    // Quasar's round hover/focus halo has no place in the square design.
    .q-checkbox__inner::before,
    .q-focus-helper {
      display: none;
    }

    .q-checkbox__inner--truthy .q-checkbox__bg,
    .q-checkbox__inner--indeterminate .q-checkbox__bg {
      background-color: #000 !important; // beats Quasar's filled `currentColor`
      border-color: var(--beldex-accent);

      &::after {
        content: "";
        position: absolute;
        top: 3px;
        right: 3px;
        bottom: 3px;
        left: 3px;
        background-color: var(--beldex-accent);
      }
    }
  }

  // Exchange amounts (You send / You get): large display figures.
  // Uses Conthrax via --beldex-font-display.
  .swap-amount {
    // The amount input shrinks (and scrolls) instead of pushing the
    // currency picker and the preview panel out of place.
    > .content > .q-field {
      flex: 1 1 0;
      min-width: 0;
    }

    .q-field__native {
      min-width: 0;
      text-overflow: ellipsis;
    }

    .q-field__control {
      height: 56px;
      min-height: 56px;
    }

    .q-field__native,
    .q-field__prefix {
      font-family: var(--beldex-font-display);
      font-size: 24px;
      line-height: 1;
      color: var(--beldex-text-strong);
    }

    .q-field__prefix {
      padding-right: var(--beldex-space-2);
    }

    // Placeholder uses the body font at body size, like the other inputs,
    // instead of the large display figure style.
    .q-field__native::placeholder {
      font-family: var(--beldex-font-mono);
      font-size: 14px;
      letter-spacing: 0;
    }

    // The "You get" input is disabled; Quasar dims `.q-field__control > div`
    // to 0.6 with !important, so restore full strength for the figure.
    .q-field--disabled .q-field__control > div {
      opacity: 1 !important;
    }

    .q-field--disabled .q-field__native,
    .q-field--disabled .q-field__prefix {
      opacity: 1;
      color: var(--beldex-text-strong);
    }
  }

  .box-input {
    padding: 0 var(--beldex-space-3);
    background-color: var(--beldex-input-bg);
    border: 0;
    border-bottom: 1px solid var(--beldex-border);
    border-radius: 0;
  }

  .address-wrapper .proto {
    padding: 2px var(--beldex-space-2);
    font-family: var(--beldex-font-mono);
    font-size: 10px;
    color: var(--beldex-text);
    background-color: var(--beldex-panel-raised);
    border-radius: 0;
  }

  // Currency picker trigger and list.
  .swap-amount .dropdown {
    display: flex;
    align-self: stretch;
  }

  .dropdown-send-type {
    gap: var(--beldex-space-3);
    height: 100%;
    min-height: 56px;
    padding: 0 var(--beldex-space-4);
    background-color: transparent;
    border-left: 1px solid var(--beldex-border);
    border-radius: 0;
    color: var(--beldex-text);

    .current-name {
      display: flex;
      align-items: center;
      gap: var(--beldex-space-3);
    }

    .currency-name {
      color: var(--beldex-text-muted) !important; // beats app.styl rule
    }

    .currency-coin {
      flex: none;
      width: 24px;
      height: 24px;
      border-radius: 50%;
      object-fit: cover;
    }

    // Monogram disc; background colour is set per coin by the component.
    .currency-coin--letter {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-family: var(--beldex-font-mono);
      font-size: 12px;
      font-weight: 700;
      color: #fff;
    }
  }

  .optionView .innerWrapper {
    background-color: var(--beldex-panel-raised);
    border: 1px solid var(--beldex-border);
    border-radius: 0;
  }

  .search-input {
    background-color: transparent;
  }

  .q-btn.privacy-btn,
  .privacySwap {
    color: var(--beldex-text-muted);
  }

  // ---- Buttons in all swap pages: primary = white, secondary/accent = ghost.
  // Beats Quasar's `.bg-primary` / `.bg-accent` / `.bg-secondary` colours.
  .q-btn.bg-primary {
    color: var(--beldex-btn-primary-text) !important;
    background-color: var(--beldex-btn-primary-bg) !important;
    border-radius: 0 !important;
    box-shadow: none;
  }

  .q-btn.bg-accent,
  .q-btn.bg-secondary {
    color: var(--beldex-text) !important;
    background-color: var(--beldex-panel) !important;
    border: 1px solid var(--beldex-border);
    border-radius: 0 !important;
  }

  .q-btn:before {
    box-shadow: none !important;
  }

  // app.styl `.q-btn__content .block { color white !important }`
  .q-btn__content .block {
    color: inherit !important;
  }

  .q-btn__content {
    font-family: var(--beldex-font-mono);
    font-size: var(--beldex-text-md);
    text-transform: none;
  }

  // ---- Checkout
  .confirmPayment {
    padding: 0;

    &__head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--beldex-space-4);
      padding-bottom: var(--beldex-space-4);
      border-bottom: 1px solid var(--beldex-hairline);
    }

    &__title-wrap {
      display: flex;
      align-items: center;
      gap: var(--beldex-space-3);
    }

    &__title {
      margin: 0;
      font-family: var(--beldex-font-sans);
      font-size: var(--beldex-text-base);
      font-weight: 500;
      color: var(--beldex-text-strong);
    }

    &__badge {
      padding: 4px var(--beldex-space-2);
      font-family: var(--beldex-font-mono);
      font-size: var(--beldex-text-xs);
      letter-spacing: 0.5px;
      color: var(--beldex-warning);
      text-transform: uppercase;
      background-color: var(--beldex-warning-wash);
      border: 1px solid var(--beldex-warning-border);
    }

    &__body {
      padding-top: var(--beldex-space-5);
    }

    &__grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: var(--beldex-space-4);
      margin-bottom: var(--beldex-space-5);
    }

    &__card,
    &__address,
    &__row {
      background-color: rgba(8, 8, 8, 0.8);
      border: 1px solid var(--beldex-hairline);
    }

    &__card {
      padding: var(--beldex-space-4);
    }

    &__label {
      font-family: var(--beldex-font-mono);
      font-size: var(--beldex-text-xs);
      letter-spacing: 0.5px;
      color: var(--beldex-text-muted);
      text-transform: uppercase;
    }

    &__amount {
      margin: var(--beldex-space-2) 0;
      font-family: var(--beldex-font-display);
      font-size: 28px;
      line-height: 1.1;
      color: var(--beldex-text-strong);
      word-break: break-all;

      &--get {
        color: var(--beldex-accent);
      }
    }

    &__value {
      margin: var(--beldex-space-2) 0;
      font-family: var(--beldex-font-mono);
      font-size: var(--beldex-text-md);
      font-weight: 700;
      color: var(--beldex-text-strong);
    }

    &__meta {
      font-family: var(--beldex-font-mono);
      font-size: var(--beldex-text-sm);
      color: var(--beldex-text-muted);
    }

    &__field {
      margin-bottom: var(--beldex-space-4);
    }

    &__address {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--beldex-space-3);
      padding: var(--beldex-space-3) var(--beldex-space-4);
      margin-top: var(--beldex-space-2);
      font-family: var(--beldex-font-mono);
      font-size: var(--beldex-text-md);
      color: var(--beldex-text);
      word-break: break-all;
    }

    &__copy.q-btn {
      flex: none;
      align-self: center;
      width: 28px;
      height: 28px;
      min-height: 28px;
      padding: 0;
      border-radius: 0;
      color: var(--beldex-accent);

      .q-focus-helper {
        display: none;
      }

      .q-icon {
        font-size: 14px;
      }

      border: 1px solid transparent;
      transition: background-color var(--beldex-hover-transition),
        border-color var(--beldex-hover-transition),
        color var(--beldex-hover-transition);

      &:hover,
      &:focus-visible {
        background-color: var(--beldex-hover-fill);
        border-color: var(--beldex-hover-border);
      }
    }

    &__row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--beldex-space-4);
      padding: var(--beldex-space-3) var(--beldex-space-4);
      margin-bottom: var(--beldex-space-4);

      .confirmPayment__value {
        margin: 0;
      }
    }

    &__actions {
      display: flex;
      justify-content: flex-end;
      gap: var(--beldex-space-3);
      margin-top: var(--beldex-space-8);
    }
  }

  // ---- Checkout: settlement + waiting-history (send funds to address)
  // app.styl `.txnSettlement .txn-fee-details` paints a navy block and
  // `.header-pair` / `.timer-wrapper` / `.warning-wrapper` use the old palette.
  .txnSettlement {
    padding: 0;
    color: var(--beldex-text);

    .header-txt {
      font-size: 14px;
      color: var(--beldex-text-strong);
    }

    .header-pair {
      background-color: var(--beldex-warning-wash);
      border: 1px solid var(--beldex-warning-border);
      border-radius: 0;
    }

    .fund-details-wrapper {
      .amount-wrapper {
        border-left-color: var(--beldex-hairline);
      }

      .label,
      .title {
        color: var(--beldex-text-muted);
      }

      .timer-wrapper {
        background-color: rgba(8, 8, 8, 0.8);
        border: 1px solid var(--beldex-hairline);
        border-radius: 0;

        .time-icon {
          color: var(--beldex-text-muted);
        }

        .hr-seperator {
          display: block;
          background-color: var(--beldex-hairline);
        }
      }
    }

    .recipt-address-wrapper .label {
      color: var(--beldex-text-muted);
    }

    .warning-wrapper {
      color: var(--beldex-warning);
      background-color: var(--beldex-warning-wash);
      border: 1px solid var(--beldex-warning-border);
      border-radius: 0;
    }

    .txn-fee-details {
      background-color: transparent;
      border: 1px solid var(--beldex-hairline);

      td {
        padding: var(--beldex-space-3) var(--beldex-space-4);
      }

      tr:nth-child(1) td {
        padding-top: var(--beldex-space-3);
      }

      tr:last-child td {
        border-bottom: 0;
      }
    }
  }

  // ---- Payment – awaiting deposit
  .swapPayment {
    &__head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--beldex-space-4);
      padding-bottom: var(--beldex-space-4);
      border-bottom: 1px solid var(--beldex-hairline);
    }

    &__title-wrap {
      display: flex;
      align-items: center;
      gap: var(--beldex-space-3);
    }

    &__title {
      margin: 0;
      font-family: var(--beldex-font-sans);
      font-size: var(--beldex-text-base);
      font-weight: 600;
      color: var(--beldex-text-strong);
    }

    &__timer {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px var(--beldex-space-3);
      font-family: var(--beldex-font-mono);
      font-size: var(--beldex-text-md);
      font-weight: 600;
      color: var(--beldex-warning);
      background-color: var(--beldex-warning-wash);
      border: 1px solid var(--beldex-warning-border);

      img {
        flex: none;
        display: block;
      }

      &.is-expired {
        color: var(--beldex-danger);
        background-color: var(--beldex-danger-wash);
        border-color: var(--beldex-danger-border);
      }
    }

    &__expired {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--beldex-space-4);
      padding: var(--beldex-space-3) var(--beldex-space-4);
      margin-top: var(--beldex-space-4);
      font-size: var(--beldex-text-md);
      color: var(--beldex-danger);
      background-color: var(--beldex-danger-wash);
      border: 1px solid var(--beldex-danger-border);
    }

    &__body {
      display: flex;
      align-items: flex-start;
      gap: var(--beldex-space-6);
      padding: var(--beldex-space-8) 0 var(--beldex-space-6);
    }

    // QR stays dark-on-light so it scans.
    &__qr {
      flex: none;
      padding: var(--beldex-space-2); // quiet zone, QR needs a light margin
      line-height: 0;
      background-color: #fff;
    }

    &__info {
      flex: 1 1 auto;
      min-width: 0;
    }

    &__facts {
      display: flex;
      flex-wrap: wrap;
      gap: var(--beldex-space-3) var(--beldex-space-8);
      margin-bottom: var(--beldex-space-4);
    }

    // Fixed-width first column so the Transaction ID always starts at the same x.
    &__fact:first-child {
      min-width: 280px;
    }

    &__label {
      font-family: var(--beldex-font-mono);
      font-size: var(--beldex-text-xs);
      line-height: 1.2;
      letter-spacing: 0.5px;
      color: var(--beldex-text-muted);
      text-transform: uppercase;
    }

    &__amount {
      margin-top: var(--beldex-space-1);
      font-family: var(--beldex-font-display);
      font-size: 28px;
      line-height: 1.1;
      color: var(--beldex-text-strong);
    }

    &__id,
    &__value {
      display: flex;
      align-items: center;
      gap: var(--beldex-space-1);
      margin-top: 1px;
      font-family: var(--beldex-font-mono);
      font-size: var(--beldex-text-md);
      font-weight: 700;
      line-height: 1.2;
      color: var(--beldex-text);
      word-break: break-all;
    }

    // Compact icon-only button so it doesn't make the ID row taller than its text.
    &__id-copy.q-btn {
      width: 24px;
      height: 24px;
      min-width: 0;
      min-height: 0;
      padding: 0;
      border-radius: 0;
      color: var(--beldex-accent);

      .q-btn__wrapper {
        min-width: 0;
        min-height: 0;
        padding: 0;
        border-radius: 0;
      }

      .q-focus-helper {
        display: none;
      }

      border: 1px solid transparent;
      transition: background-color var(--beldex-hover-transition),
        border-color var(--beldex-hover-transition);

      // app.styl `.q-btn--flat:hover { background ... !important }` paints a
      // grey-purple wash; the shared hover fill must beat it.
      &:hover {
        background: var(--beldex-hover-fill) !important;
        border-color: var(--beldex-hover-border);
      }

      .q-icon {
        font-size: 14px;
      }
    }

    &__address {
      margin: var(--beldex-space-2) 0 var(--beldex-space-4);
      font-family: var(--beldex-font-mono);
      font-size: var(--beldex-text-md);
      color: var(--beldex-text);
      word-break: break-all;
    }

    &__actions {
      display: flex;
      flex-wrap: wrap;
      gap: var(--beldex-space-3);
    }

    &__copy.q-btn {
      padding: 0 var(--beldex-space-4);
      min-height: 36px;

      .q-icon {
        font-size: 14px;
      }
    }

    &__warning {
      display: flex;
      align-items: center;
      padding: var(--beldex-space-3) var(--beldex-space-4);
      margin-top: var(--beldex-space-3);
    }

    &__status {
      display: flex;
      align-items: center;
      gap: var(--beldex-space-2);
      padding: var(--beldex-space-4);
      margin-top: var(--beldex-space-6);
      font-family: var(--beldex-font-mono);
      font-size: var(--beldex-text-sm);
      color: var(--beldex-text-muted);
      background-color: rgba(8, 8, 8, 0.8);
      border: 1px solid var(--beldex-hairline);
    }

    &__status-checked {
      margin-left: auto;
      color: var(--beldex-text-muted);
    }

    // Waiting text: a narrow white band sweeps left to right across muted text.
    &__status-text {
      color: transparent;
      background-image: linear-gradient(
        90deg,
        var(--beldex-text-muted) 0%,
        var(--beldex-text-muted) 44%,
        #ffffff 50%,
        var(--beldex-text-muted) 56%,
        var(--beldex-text-muted) 100%
      );
      background-size: 400% 100%;
      background-position: 100% 0;
      background-clip: text;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      animation: swapStatusShimmer 2.4s linear infinite;
    }

    &__status-dot {
      width: 6px;
      height: 6px;
      border-radius: 3px;
      background-color: var(--beldex-warning);
    }
  }

  // ---- History
  // app.styl `.swapTxnHistory` sets th/td fonts, per-column widths and padding.
  .swapTxnHistory {
    // Stretch to the bottom of the content area (swap--fill) so the box ends
    // level with the sidebar's exit icon; the table area absorbs the slack.
    display: flex;
    flex: 1 1 auto;
    flex-direction: column;

    .swapHistory__head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--beldex-space-4);
      padding-bottom: var(--beldex-space-4);
      border-bottom: 1px solid var(--beldex-hairline);
    }

    .swapHistory__title-wrap,
    .swapHistory__actions {
      display: flex;
      align-items: center;
      gap: var(--beldex-space-3);
    }

    .swapHistory__title {
      margin: 0;
      font-family: var(--beldex-font-sans);
      font-size: var(--beldex-text-base);
      font-weight: 500;
      color: var(--beldex-text-strong);
    }

    .swapHistory__count {
      padding: 3px var(--beldex-space-2);
      font-family: var(--beldex-font-mono);
      font-size: var(--beldex-text-xs);
      letter-spacing: 0.5px;
      color: var(--beldex-text-muted);
      text-transform: uppercase;
      border: 1px solid var(--beldex-border);
    }

    .swapHistory__empty {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 420px;
      text-align: center;
    }

    .swapHistory__empty-art {
      width: 200px;
      height: 140px;
      margin-bottom: var(--beldex-space-5);
    }

    .swapHistory__empty-title {
      margin: 0 0 10px;
      font-family: var(--beldex-font-sans);
      font-size: var(--beldex-text-base);
      font-weight: 600;
      line-height: 20px;
      color: var(--beldex-text);
    }

    .swapHistory__empty-hint {
      max-width: 380px;
      margin: 0 0 22px;
      font-family: var(--beldex-font-mono);
      font-size: var(--beldex-text-md);
      line-height: 18px;
      color: var(--beldex-text-muted);
    }

    .swapHistory__empty-btn {
      display: inline-flex;
      align-items: center;
      gap: var(--beldex-space-2);
      height: 32px;
      padding: 0 var(--beldex-space-3);
      font-family: var(--beldex-font-mono);
      font-size: var(--beldex-text-md);
      font-weight: 700;
      line-height: 16px;
      color: var(--beldex-text);
      background-color: var(--beldex-panel);
      border: 1px solid var(--beldex-border);
      cursor: pointer;

      &:hover {
        border-color: var(--beldex-border-strong);
      }

      img {
        width: 14px;
        height: 14px;
      }
    }

    .swapHistory__filter.q-btn {
      min-height: 42px;
      padding: 0 var(--beldex-space-4);
      font-family: var(--beldex-font-mono);

      // The funnel art is 14px; a 16px box would add 2px of dead space
      // between the icon and the label.
      .q-icon {
        width: 14px;
        height: 14px;
        font-size: 14px;
        margin-right: 6px;
      }

      &.swapHistory__filter--active {
        color: var(--beldex-text);
        background-color: var(--beldex-accent-bg);
        border-color: var(--beldex-accent-border);
      }
    }

    .swapHistory__filter-art {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 46px;
      height: 46px;
      margin-bottom: var(--beldex-space-5);
      color: var(--beldex-text-muted);
      background-color: var(--beldex-panel);
      border: 1px solid var(--beldex-border);
    }

    .swapHistory__csv.q-btn {
      min-height: 42px;
      padding: 0 var(--beldex-space-4);

      .q-icon {
        font-size: 16px;
      }
    }

    .txn-details-wrapper {
      border-collapse: collapse;

      th {
        padding: var(--beldex-space-4) var(--beldex-space-3);
        font-family: var(--beldex-font-mono) !important; // beats app.styl
        font-size: var(--beldex-text-xs);
        font-weight: 400;
        letter-spacing: 0.5px;
        color: var(--beldex-text-muted);
        text-transform: uppercase;
        border-bottom: 1px solid var(--beldex-divider);
      }

      td,
      td:nth-child(n) {
        width: auto;
        padding: 0 var(--beldex-space-3);
        height: 54px;
        font-family: var(--beldex-font-mono);
        font-size: var(--beldex-text-md);
        color: var(--beldex-text);
        border-bottom: 1px solid var(--beldex-hairline);
      }

      // Beats the generic td colour above and legacy app.styl nth-child colours.
      td.swapHistory__muted {
        color: var(--beldex-text-muted);
      }

      td.swapHistory__muted--accent {
        color: var(--beldex-accent);
      }

      tr:hover td {
        background-color: rgba(235, 235, 235, 0.03);
      }
    }

    .swapHistory__muted {
      color: var(--beldex-text-muted);
    }

    .swapHistory__muted--accent {
      color: var(--beldex-accent);
    }

    td.swapHistory__strong,
    td.swapHistory__muted {
      font-weight: 400;
    }

    td.swapHistory__strong {
      font-weight: 700;
      color: var(--beldex-text-strong);
    }

    td.swapHistory__strong--done {
      color: var(--beldex-accent);
    }

    td.swapHistory__chevron {
      width: 32px;
      color: var(--beldex-text-muted);
      text-align: right;
    }

    .swapHistory__status {
      display: inline-block;
      padding: 3px var(--beldex-space-2);
      font-family: var(--beldex-font-mono);
      font-size: var(--beldex-text-xs);
      letter-spacing: 0.5px;
      text-transform: uppercase;
      border: 1px solid;

      &--done {
        color: var(--beldex-accent);
        background-color: var(--beldex-accent-bg);
        border-color: var(--beldex-accent-border-soft);
      }

      &--warn {
        color: var(--beldex-warning);
        background-color: var(--beldex-warning-wash);
        border-color: var(--beldex-warning-border);
      }

      &--danger {
        color: var(--beldex-danger);
        background-color: var(--beldex-danger-wash);
        border-color: var(--beldex-danger-border);
      }

      &--muted {
        color: var(--beldex-text-muted);
        background-color: rgba(235, 235, 235, 0.05);
        border-color: var(--beldex-border);
      }
    }

    // Never shorter than header (46) + 7 rows (7 x 54) + pager (gap 20 + 36),
    // and grows to fill the box, so a short last page doesn't shrink it and
    // the pager stays at the bottom.
    .swapHistory__table-wrap {
      display: flex;
      flex: 1 1 auto;
      flex-direction: column;
      min-height: 480px;
    }

    .swapHistory__pager {
      justify-content: flex-end;
      margin-top: auto;
      padding-top: var(--beldex-space-5);
    }

    .page-btn {
      width: 36px;
      min-width: 36px;
      height: 36px;
      font-family: var(--beldex-font-mono);
      font-size: var(--beldex-text-md);
      color: var(--beldex-text);
      background: var(--beldex-panel);
      border: 1px solid var(--beldex-border);
      border-radius: 0;

      // Prev / Next labels are localised ("Anterior", "SIGUIENTE"), so
      // size to the label instead of a fixed width, which overflowed.
      &.nav-btn {
        width: auto;
        min-width: 56px;
        padding: 0 14px;
        white-space: nowrap;
      }

      &.active {
        color: #000 !important;
        background: var(--beldex-accent) !important;
        border-color: var(--beldex-accent);
      }

      &.q-btn--disabled {
        background: var(--beldex-panel);
      }

      // Global `.q-btn--flat:hover` rounds to a pill and tints the
      // background (Prev / Next); keep the square shape on hover.
      &:hover:not(.active):not(.q-btn--disabled) {
        background: var(--beldex-panel) !important;
        border-radius: 0 !important;
        border-color: var(--beldex-border-strong);
      }

      &.q-btn--flat:hover {
        border-radius: 0 !important;
      }
    }
  }

  // ---- Status and details
  .swapStatus,
  .swapTxnDetails {
    color: var(--beldex-text);

    .header-txt,
    .paid-status {
      font-size: 14px;
      color: var(--beldex-text-strong);
    }

    .txn-id-wrapper,
    .warning-wrapper {
      border-radius: 0;
    }

    .txn-id-wrapper {
      background-color: rgba(8, 8, 8, 0.8);
      border: 1px solid var(--beldex-hairline);
    }

    .warning-wrapper {
      color: var(--beldex-warning);
      background-color: var(--beldex-warning-wash);
      border: 1px solid var(--beldex-warning-border);
    }

    .hr-seperator {
      background-color: var(--beldex-hairline);
    }
  }

  .swapDetails {
    &__head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--beldex-space-4);
      padding-bottom: var(--beldex-space-4);
      margin-bottom: var(--beldex-space-5);
      border-bottom: 1px solid var(--beldex-hairline);
    }

    &__title-wrap {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--beldex-space-3);
      min-width: 0;
    }

    &__back.q-btn {
      color: var(--beldex-text-strong);
    }

    &__title {
      margin: 0;
      font-size: var(--beldex-text-base);
      font-weight: 600;
      color: var(--beldex-text-strong);
    }

    &__id {
      display: inline-flex;
      align-items: center;
      gap: var(--beldex-space-2);
      font-family: var(--beldex-font-mono);
      font-size: var(--beldex-text-sm);
      color: var(--beldex-text-muted);
    }

    &__id-value {
      color: var(--beldex-text-strong);
      font-weight: 600;
    }

    &__id-copy.q-btn {
      flex-shrink: 0;
      width: 32px;
      height: 32px;
      min-width: 0;
      min-height: 0;
      padding: 0;
      border-radius: 0 !important;
      color: var(--beldex-accent);

      .q-btn__wrapper {
        min-width: 0;
        min-height: 0;
        padding: 0;
        border-radius: 0;
      }

      border: 1px solid transparent;
      transition: background-color var(--beldex-hover-transition),
        border-color var(--beldex-hover-transition);

      // Beats app.styl `.q-btn--flat:hover { background ... !important }`.
      &:hover {
        background: var(--beldex-hover-fill) !important;
        border-color: var(--beldex-hover-border);
      }

      .q-focus-helper {
        display: none;
      }

      .q-icon {
        font-size: 16px;
      }
    }

    &__status {
      display: flex;
      align-items: center;
      gap: var(--beldex-space-3);
      padding: var(--beldex-space-3) var(--beldex-space-4);
      margin-bottom: var(--beldex-space-5);
      background-color: rgba(8, 8, 8, 0.8);
      border: 1px solid var(--beldex-hairline);
    }

    &__status-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      width: 40px;
      height: 40px;
      color: var(--beldex-danger, #ff5a5a);
      background-color: rgba(242, 102, 102, 0.06);
      border: 1px solid rgba(242, 102, 102, 0.25);

      img {
        width: 18px;
        height: 18px;
      }
    }

    &__status-title {
      font-size: var(--beldex-text-base);
      font-weight: 600;
      color: var(--beldex-text-strong);
    }

    &__status-desc {
      margin-top: 6px;
      font-family: var(--beldex-font-mono);
      font-size: var(--beldex-text-sm);
      color: var(--beldex-text-muted);
    }

    &__amounts {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: var(--beldex-space-4);
      margin-bottom: var(--beldex-space-5);
    }

    &__tile {
      padding: var(--beldex-space-4);
      background-color: rgba(8, 8, 8, 0.8);
      border: 1px solid var(--beldex-hairline);
    }

    &__label {
      font-family: var(--beldex-font-mono);
      font-size: var(--beldex-text-xs);
      letter-spacing: 0.5px;
      color: var(--beldex-text-muted);
      text-transform: uppercase;
    }

    &__amount {
      margin-top: var(--beldex-space-1);
      font-family: var(--beldex-font-display);
      font-size: 24px;
      line-height: 1.2;
      color: var(--beldex-text-strong);
      word-break: break-all;

      &--accent {
        color: var(--beldex-accent);
      }
    }

    &__value {
      margin-top: var(--beldex-space-1);
      font-family: var(--beldex-font-mono);
      font-size: var(--beldex-text-md);
      color: var(--beldex-text);
      word-break: break-all;
    }

    &__row {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: var(--beldex-space-4);
    }

    &__hashes {
      display: flex;
      gap: var(--beldex-space-3);
    }

    &__hash.q-btn {
      color: var(--beldex-text-muted);
      border-color: var(--beldex-hairline);

      .q-icon {
        font-size: 16px;
        transition: color var(--beldex-transition);
      }

      // The muted colour/border above outrank the ghost button's own
      // :hover, so restate the hover here.
      &:hover,
      &:focus-visible {
        color: var(--beldex-text-strong);
        background-color: var(--beldex-panel-raised);
        border-color: var(--beldex-border-strong);

        .q-icon {
          color: var(--beldex-accent);
        }
      }
    }

    &__status-icon--ok {
      color: var(--beldex-accent);
      background-color: var(--beldex-accent-bg);
      border-color: var(--beldex-accent-border-soft);
    }

    &__address {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--beldex-space-3);
      padding: var(--beldex-space-3) var(--beldex-space-4);
      margin-top: var(--beldex-space-2);
      font-family: var(--beldex-font-mono);
      font-size: var(--beldex-text-md);
      color: var(--beldex-text);
      word-break: break-all;
      background-color: rgba(8, 8, 8, 0.8);
      border: 1px solid var(--beldex-hairline);
    }

    &__warning {
      display: flex;
      align-items: center;
      padding: var(--beldex-space-3) var(--beldex-space-4);
      margin-top: var(--beldex-space-4);
    }

    &__actions {
      display: flex;
      justify-content: flex-end;
      gap: var(--beldex-space-3);
      margin-top: var(--beldex-space-6);

      &--split {
        justify-content: space-between;
      }
    }
  }

  .swapStatus {
    &__head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--beldex-space-4);
      padding-bottom: var(--beldex-space-4);
      margin-bottom: var(--beldex-space-5);
      border-bottom: 1px solid var(--beldex-hairline);
    }

    &__title-wrap {
      display: flex;
      align-items: center;
      gap: var(--beldex-space-3);
    }

    &__title {
      margin: 0;
      font-size: var(--beldex-text-base);
      font-weight: 600;
      color: var(--beldex-text-strong);
    }

    &__badge {
      display: inline-flex;
      align-items: center;
      gap: var(--beldex-space-2);
      padding: 2px var(--beldex-space-2);
      font-family: var(--beldex-font-mono);
      font-size: var(--beldex-text-xs);
      text-transform: uppercase;
      color: var(--beldex-warning);
      background-color: var(--beldex-warning-wash);
      border: 1px solid var(--beldex-warning-border);
    }

    &__badge-dot {
      width: 6px;
      height: 6px;
      background-color: var(--beldex-warning);
    }

    &__steps {
      position: relative;
      padding: 0;
      margin: 0;
      list-style: none;
    }

    &__step {
      position: relative;
      display: flex;
      gap: var(--beldex-space-4);
      padding-bottom: var(--beldex-space-5);

      // Connector to the next stage.
      &:not(:last-child)::before {
        content: "";
        position: absolute;
        top: 32px;
        bottom: 4px;
        left: 13px;
        width: 1px;
        background-color: var(--beldex-border-strong);
      }

      &--done:not(:last-child)::before {
        background-color: var(--beldex-accent-border);
      }
    }

    &__marker {
      display: flex;
      flex: none;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 28px;
      color: var(--beldex-text-muted);
      background-color: var(--beldex-bg-tile);
      border: 1px solid var(--beldex-border);
    }

    .swapStatus__step--done .swapStatus__marker {
      color: var(--beldex-accent);
      background-color: var(--beldex-accent-bg-strong);
      border-color: var(--beldex-accent-border-soft);
    }

    .swapStatus__step--active .swapStatus__marker {
      color: var(--beldex-accent);
      background-color: var(--beldex-accent-bg);
      border-color: var(--beldex-accent);
    }

    &__step-title {
      font-size: var(--beldex-text-base);
      font-weight: 600;
      color: var(--beldex-text-strong);
    }

    .swapStatus__step--pending .swapStatus__step-title {
      color: var(--beldex-text-secondary);
    }

    &__step-desc {
      margin-top: 2px;
      font-family: var(--beldex-font-mono);
      font-size: var(--beldex-text-sm);
      color: var(--beldex-text-muted);
    }

    &__link {
      display: inline-flex;
      align-items: center;
      gap: var(--beldex-space-1);
      margin-top: var(--beldex-space-3);
      font-size: var(--beldex-text-sm);
      color: var(--beldex-text-secondary);
      cursor: pointer;

      &:hover {
        color: var(--beldex-text-strong);
      }
    }

    &__note {
      display: flex;
      align-items: flex-start;
      gap: var(--beldex-space-3);
      padding: var(--beldex-space-3) var(--beldex-space-4);
      margin-top: var(--beldex-space-4);
      font-family: var(--beldex-font-mono);
      font-size: var(--beldex-text-sm);
      color: var(--beldex-text-secondary);
      background-color: var(--beldex-accent-bg);
      border: 1px solid var(--beldex-accent-border-soft);

      strong {
        color: var(--beldex-text-strong);
      }

      .q-icon {
        flex: none;
        margin-top: 1px;
      }

      .history-tag {
        color: var(--beldex-text);
        text-decoration: underline;
        cursor: pointer;
      }
    }

    &__actions {
      display: flex;
      justify-content: flex-end;
      gap: var(--beldex-space-3);
      margin-top: var(--beldex-space-6);
    }
  }

  // Order summary in the side panel while a swap is in flight.
  .swap__order {
    margin: 0;

    &-row {
      display: flex;
      justify-content: space-between;
      gap: var(--beldex-space-4);
      padding: var(--beldex-space-3) 0;
      font-family: var(--beldex-font-mono);
      font-size: var(--beldex-text-sm);
      border-bottom: 1px solid var(--beldex-hairline);

      dt {
        flex: none;
        font-weight: 400;
        text-transform: uppercase;
        color: var(--beldex-text-muted);
      }

      dd {
        min-width: 0;
        margin: 0;
        text-align: right;
        color: var(--beldex-text);
        overflow-wrap: anywhere;
      }

      &--stack {
        flex-direction: column;
        gap: var(--beldex-space-1);

        dd {
          text-align: left;
        }
      }

      &--total {
        padding-top: var(--beldex-space-5);
        border-bottom: 0;

        dt {
          color: var(--beldex-text);
        }

        dd {
          font-size: var(--beldex-text-lg);
          font-weight: 700;
          color: var(--beldex-accent);
        }
      }
    }
  }

  .SwapTxnCompeleted {
    color: var(--beldex-text);

    .header-txt {
      font-size: var(--beldex-text-base);
      color: var(--beldex-accent);
    }

    .header-pair {
      background-color: var(--beldex-warning-wash);
      border: 1px solid var(--beldex-warning-border);
      border-radius: 0;
    }

    .txn-id-wrapper {
      background-color: rgba(8, 8, 8, 0.8);
      border: 1px solid var(--beldex-hairline);
      border-radius: 0;
    }

    .receipt-wrapper .hr-seperator {
      background-color: var(--beldex-hairline);
    }

    .hash-btn,
    .action-btn {
      font-family: var(--beldex-font-mono) !important; // beats app.styl
      font-size: var(--beldex-text-md);
      border-radius: 0;
    }
  }

  .q-btn[disabled] {
    opacity: 0.5;
  }

  // SwapSpace: the aggregator badge, the minimum line, the home block and
  // the address step.
  .swap__aggregator {
    align-self: center;
    padding: 2px 8px;
    border: 1px solid var(--beldex-accent-border-soft);
    background-color: var(--beldex-accent-bg);
    color: var(--beldex-accent);
    font-size: var(--beldex-text-xs, 11px);
    text-transform: uppercase;
  }

  .swap__minimum {
    display: block;
    margin-top: 6px;
    padding: 0;
    background: transparent;
    border: 0;
    color: var(--beldex-text-subtle);
    font-family: var(--beldex-font-mono);
    font-size: 11px;
    text-align: left;
    cursor: pointer;

    span {
      color: var(--beldex-text-strong);
    }

    // The amount is under the minimum: show it in red.
    &--below,
    &--below span {
      color: var(--beldex-danger);
    }

    &:hover span {
      text-decoration: underline;
    }
  }

  .swapspace-home {
    display: flex;
    flex-direction: column;
    gap: 20px;

    &__notice {
      display: flex;
      align-items: center;
    }

    // Figma "inset": one 42px row, hint on the left, best offer on the right.
    &__inset {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      min-height: 42px;
      padding: 12px 16px;
      border: 1px solid rgba(235, 235, 235, 0.05);
      background-color: rgba(8, 8, 8, 0.8);
      color: var(--beldex-text);
      font-family: var(--beldex-font-mono);
      font-size: 12px;
      line-height: 16px;
    }

    &__hint {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: var(--beldex-text-subtle);
      font-size: 11px;
    }

    &__accent {
      color: var(--beldex-accent);
      margin-right: 8px;
    }

    &__actions {
      display: flex;
      gap: 12px;

      .q-btn {
        flex: 1 1 0;
        min-height: 48px;
        padding: 0 20px;
        font-family: var(--beldex-font-sans);
        font-size: 12px;
        font-weight: 600;
        letter-spacing: 0.3px;
        text-transform: none;
      }
    }

    // Green outlined "Quick exchange" button.
    &__quick.q-btn {
      color: var(--beldex-accent);
      background-color: rgba(0, 191, 10, 0.06);
      border-color: var(--beldex-accent);

      &:hover {
        background-color: rgba(0, 191, 10, 0.12);
        border-color: var(--beldex-accent);
      }
    }

    &__note {
      margin: 0;
      color: var(--beldex-text-subtle);
      font-family: var(--beldex-font-mono);
      font-size: 11px;
      line-height: normal;
    }
  }

  .swapspace-address {
    &__head {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    &__title {
      margin: 0;
      font-size: 18px;
      color: var(--beldex-text-strong);
    }

    &__toggle {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 0;
      border: 0;
      background: transparent;
      color: var(--beldex-accent);
      cursor: pointer;
    }

    &__foot {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    &__partner {
      color: var(--beldex-text-secondary);
      font-size: 13px;
    }
  }
}

@keyframes swapStatusShimmer {
  0% {
    background-position: 100% 0;
  }
  75%,
  100% {
    background-position: 0% 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .swapPayment__status-text {
    animation: none;
    -webkit-text-fill-color: var(--beldex-text-muted);
  }
}
</style>
