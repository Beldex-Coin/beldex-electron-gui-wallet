// SwapSpace API v2 adapter (exchange aggregator). Returns the same
// {status, method, result, error} envelopes as the Changelly and QuickEx
// adapters. Mapping lives in swapspace_mappers.js.
//
// Never log the API key, request config/headers or addresses: log the
// method and the API errorCode/message only.
import axios from "axios";
import dotenv from "dotenv";
import { app } from "electron";
import {
  normalizeSwapspaceCurrencyList,
  normalizeSwapspacePartners,
  normalizeSwapspaceOffers,
  pickBestOffer,
  toPairsMinMax,
  normalizeSwapspaceExchange,
  validateWithRegexp
} from "./swapspace_mappers.js";

dotenv.config();

// Requests go to our own swapspace-proxy, which holds the SwapSpace API key.
// The app only holds the proxy's app token and sends it in the X-Api-Token header.
const REQUEST_TIMEOUT_MS = 15000;
// Currencies and partners change rarely; the API key's rate limit is shared
// by every install (250 requests per endpoint per 5 minutes).
const LIST_CACHE_MS = 10 * 60 * 1000;
// After a 429, stop calling the API for a while instead of adding to it.
const RATE_LIMIT_BACKOFF_MS = 60 * 1000;

const PROVIDER_UNAVAILABLE = "notification.errors.swapProviderUnavailable";

let currencyCache = null;
let partnerCache = null;
let lastOffers = { pairKey: "", offers: [] };
let rateLimitedUntil = 0;

function getProxyUrl() {
  const configuredUrl = (process.env.SWAPSPACE_PROXY_URL || "").trim();
  return configuredUrl.replace(/\/+$/, "");
}

// For tests: forget cached lists, offers and any rate-limit back-off.
export function clearSwapspaceCache() {
  currencyCache = null;
  partnerCache = null;
  lastOffers = { pairKey: "", offers: [] };
  rateLimitedUntil = 0;
}

function getRequestConfig() {
  return {
    timeout: REQUEST_TIMEOUT_MS,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      "X-Api-Token": process.env.SWAPSPACE_PROXY_APP_TOKEN || ""
    }
  };
}

function isRateLimited() {
  return Date.now() < rateLimitedUntil;
}

function getProviderUnavailableResult(method) {
  return {
    status: false,
    method,
    error: {
      message: "SwapSpace is unavailable",
      i18n: PROVIDER_UNAVAILABLE
    }
  };
}

async function requestApi(httpMethod, path, body) {
  const url = `${getProxyUrl()}${path}`;
  const requestConfig = getRequestConfig();
  if (httpMethod === "post") {
    return axios.post(url, body, requestConfig);
  }
  return axios.get(url, requestConfig);
}

function getCurrencyCode(details, fallback) {
  return String(details?.value || fallback || "").toLowerCase();
}

function getNetworkCode(details, fallback) {
  return String(details?.protocol || fallback || "").toLowerCase();
}

function buildPairQuery(params) {
  return {
    fromCurrency: getCurrencyCode(params?.fromDetails, params?.from),
    fromNetwork: getNetworkCode(params?.fromDetails, params?.networkFrom),
    toCurrency: getCurrencyCode(params?.toDetails, params?.to),
    toNetwork: getNetworkCode(params?.toDetails, params?.networkTo)
  };
}

function getPairKey(pairQuery) {
  return [
    pairQuery.fromCurrency,
    pairQuery.fromNetwork,
    pairQuery.toCurrency,
    pairQuery.toNetwork
  ].join("|");
}

function getAmountFrom(params) {
  return Number(params?.amountFrom || params?.amount) || 0;
}

function getMinMaxHint(pairQuery) {
  if (lastOffers.pairKey !== getPairKey(pairQuery)) return null;
  if (lastOffers.offers.length === 0) return null;
  return toPairsMinMax(
    lastOffers.offers,
    pairQuery.fromCurrency,
    pairQuery.toCurrency
  )[0];
}

function handleError(method, requestError, pairQuery) {
  const httpStatus = requestError?.response?.status;
  const responseData = requestError?.response?.data || {};
  // swapspace-proxy wraps SwapSpace's error body as { error, details }.
  const errorData =
    responseData.details && typeof responseData.details === "object"
      ? responseData.details
      : responseData;
  const errorCode = errorData.errorCode || "";
  const errorMessage =
    errorData.message ||
    responseData.error ||
    requestError?.message ||
    "Unknown error";

  if (errorCode === "validation_error") {
    // The values can hold addresses: log property names only.
    const properties = (errorData.validationErrors || [])
      .map(validationError => validationError?.property)
      .filter(Boolean);
    console.error(
      "[swapspace_adapter] error:",
      method,
      errorCode,
      properties.join(",")
    );
  } else {
    console.error(
      "[swapspace_adapter] error:",
      method,
      httpStatus || "",
      errorCode,
      errorMessage
    );
  }

  const fail = i18n => ({
    status: false,
    method,
    error: { message: errorMessage, ...(i18n ? { i18n } : {}) }
  });

  if (httpStatus === 429) {
    rateLimitedUntil = Date.now() + RATE_LIMIT_BACKOFF_MS;
    return fail(PROVIDER_UNAVAILABLE);
  }
  if (
    httpStatus === 401 ||
    errorCode === "api_key_invalid" ||
    errorCode === "api_key_not_passed"
  ) {
    return fail(PROVIDER_UNAVAILABLE);
  }
  if (errorCode === "forbidden_country" || errorCode === "forbidden_address") {
    return fail("notification.errors.swapForbidden");
  }
  if (errorCode === "expired_fixed_rate" || errorCode === "invalid_rate_id") {
    return fail("notification.errors.swapRateExpired");
  }
  // /amounts/best answers 404 "No offer found" without an errorCode.
  if (errorCode === "entity_not_found" || (httpStatus === 404 && !errorCode)) {
    return fail("notification.errors.swapNoOffers");
  }
  if (
    errorCode === "invalid_amount" ||
    errorCode === "invalid_maximum_amount"
  ) {
    const minMaxHint = pairQuery ? getMinMaxHint(pairQuery) : null;
    const expectedAmount =
      errorCode === "invalid_amount"
        ? minMaxHint?.minAmountFloat
        : minMaxHint?.maxAmountFloat;
    return {
      status: false,
      method,
      error: {
        message: errorMessage,
        i18n: [
          "notification.errors.swapExpectedAmount",
          { error: errorMessage, amount: expectedAmount ?? "" }
        ]
      },
      ...(minMaxHint ? { minMaxHint } : {})
    };
  }
  return fail();
}

async function loadCurrencies() {
  if (currencyCache && Date.now() - currencyCache.fetchedAt < LIST_CACHE_MS) {
    return currencyCache.currencies;
  }
  const response = await requestApi("get", "/currencies");
  const currencies = normalizeSwapspaceCurrencyList(response.data);
  currencyCache = { currencies, fetchedAt: Date.now() };
  return currencies;
}

async function loadOffers(params, extraQuery = {}) {
  const pairQuery = buildPairQuery(params);
  const amountFrom = getAmountFrom(params);
  const query = new URLSearchParams({
    ...pairQuery,
    amount: String(params?.amountFrom || params?.amount || ""),
    ...extraQuery
  });
  const response = await requestApi("get", `/amounts?${query.toString()}`);
  const offers = normalizeSwapspaceOffers(response.data, amountFrom);
  if (Object.keys(extraQuery).length === 0) {
    lastOffers = { pairKey: getPairKey(pairQuery), offers };
  }
  return offers;
}

// ---------------------------------------------------------------------------
// Exported API functions
// ---------------------------------------------------------------------------

/** All SwapSpace currencies, cached for 10 minutes. */
export async function getCurrenciesFull() {
  const method = "getCurrenciesFull";
  if (isRateLimited()) return getProviderUnavailableResult(method);
  try {
    const result = await loadCurrencies();
    return { status: true, method, result };
  } catch (requestError) {
    return handleError(method, requestError);
  }
}

/** Partners keyed by path, cached for 10 minutes. */
export async function getPartners() {
  const method = "getPartners";
  if (partnerCache && Date.now() - partnerCache.fetchedAt < LIST_CACHE_MS) {
    return { status: true, method, result: partnerCache.partners };
  }
  if (isRateLimited()) return getProviderUnavailableResult(method);
  try {
    const response = await requestApi("get", "/partners");
    const partners = normalizeSwapspacePartners(response.data);
    partnerCache = { partners, fetchedAt: Date.now() };
    return { status: true, method, result: partners };
  } catch (requestError) {
    return handleError(method, requestError);
  }
}

/** Every partner's offer for the pair and amount, best first. */
export async function getOffers(params) {
  const method = "getOffers";
  if (isRateLimited()) return getProviderUnavailableResult(method);
  try {
    const result = await loadOffers(params);
    return { status: true, method, result };
  } catch (requestError) {
    return handleError(method, requestError, buildPairQuery(params));
  }
}

/** The best floating or fixed offer, in the normalizeExchangeAmount shape. */
export async function getExchangeAmount(params) {
  const method = "getExchangeAmount";
  if (isRateLimited()) return getProviderUnavailableResult(method);
  const pairQuery = buildPairQuery(params);
  try {
    const query = new URLSearchParams({
      ...pairQuery,
      amount: String(params?.amountFrom || params?.amount || "")
    });
    const response = await requestApi(
      "get",
      `/amounts/best?${query.toString()}`
    );
    const amountFrom = getAmountFrom(params);
    const [offer] = normalizeSwapspaceOffers([response.data], amountFrom);
    return {
      status: true,
      method,
      result: [
        {
          from: pairQuery.fromCurrency.toUpperCase(),
          to: pairQuery.toCurrency.toUpperCase(),
          amountFrom,
          amountTo: offer.amountTo,
          networkFee: 0,
          rate: offer.rate,
          result: offer.amountTo,
          partner: offer.partner
        }
      ]
    };
  } catch (requestError) {
    return handleError(method, requestError, pairQuery);
  }
}

/** The best fixed-rate offer for the amount. */
export async function getFixRateForAmount(params) {
  const method = "getFixRateForAmount";
  if (isRateLimited()) return getProviderUnavailableResult(method);
  try {
    const offers = await loadOffers(params, { fixed: "true" });
    const offer = pickBestOffer(offers, "fixed");
    if (!offer) {
      return {
        status: false,
        method,
        error: {
          message: "No fixed-rate offer",
          i18n: "notification.errors.swapNoOffers"
        }
      };
    }
    return {
      status: true,
      method,
      result: [
        {
          id: offer.rateId,
          partner: offer.partner,
          amountTo: offer.amountTo,
          result: offer.rate
        }
      ]
    };
  } catch (requestError) {
    return handleError(method, requestError, buildPairQuery(params));
  }
}

/** Min/max per rate type, taken from all offers for the pair. */
export async function getPairsParams(params) {
  const method = "getPairsParams";
  if (isRateLimited()) return getProviderUnavailableResult(method);
  if (!getAmountFrom(params)) {
    return { status: false, method, error: { message: "No amount" } };
  }
  const pairQuery = buildPairQuery(params);
  try {
    const offers = await loadOffers(params);
    return {
      status: true,
      method,
      result: toPairsMinMax(
        offers,
        pairQuery.fromCurrency,
        pairQuery.toCurrency
      )
    };
  } catch (requestError) {
    return handleError(method, requestError, pairQuery);
  }
}

/**
 * Checks an address against SwapSpace's regexp for the currency.
 * result.result is null when there is no regexp to check against; the API's
 * invalid_address error decides at create time.
 */
export async function validateAddress(params) {
  const method = "validateAddress";
  try {
    const currencies = isRateLimited()
      ? currencyCache?.currencies || []
      : await loadCurrencies();
    const ticker = String(params?.currency || "").toLowerCase();
    const network = String(params?.currencyNetWork || "").toLowerCase();
    const currency = currencies.find(
      item => item.ticker === ticker && item.network === network
    );
    const validity = currency
      ? validateWithRegexp(params?.address, currency.validationRegexp)
      : null;
    return { status: true, method, result: { result: validity } };
  } catch (requestError) {
    return handleError(method, requestError);
  }
}

function buildCreateBody(params) {
  const body = {
    partner: params.partner,
    fromCurrency: String(params.from || "").toLowerCase(),
    fromNetwork: String(params.networkFrom || "").toLowerCase(),
    toCurrency: String(params.to || "").toLowerCase(),
    toNetwork: String(params.networkTo || "").toLowerCase(),
    amount: String(params.amountFrom),
    // The proxy validates addressTo but forwards the body unchanged, and
    // SwapSpace reads address, so both carry the same value.
    addressTo: params.address,
    address: params.address,
    fixed: Boolean(params.fixed),
    direction: "direct",
    routingType: "public",
    userAgent: `BeldexElectronWallet/${app.getVersion()}`,
    userTimezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    userAcceptLanguage: app.getLocale()
  };
  // The refund field is SwapSpace's own name, refund: the proxy ignores refundAddress.
  // An extraId the partner doesn't need fails with no_extra_id_needed, so
  // optional fields go in only when they have a value.
  if (params.rateId) body.rateId = params.rateId;
  if (params.extraId) {
    body.extraIdTo = params.extraId;
    body.extraId = params.extraId;
  }
  if (params.refundAddress) body.refund = params.refundAddress;
  if (params.refundExtraId) body.refundExtraId = params.refundExtraId;
  return body;
}

/** Creates a SwapSpace exchange; `fixed` picks floating or fixed rate. */
export async function createTransaction(params) {
  const method = "createTransaction";
  if (isRateLimited()) return getProviderUnavailableResult(method);
  const pairQuery = buildPairQuery(params);
  try {
    const response = await requestApi(
      "post",
      "/exchange",
      buildCreateBody(params)
    );
    const result = normalizeSwapspaceExchange(response.data);
    // The order screen shows the partner; fall back to the one the user picked.
    if (!result.partner) result.partner = params.partner || "";
    if (params.refundAddress) result.refundAddress = params.refundAddress;
    if (params.refundExtraId) result.refundExtraId = params.refundExtraId;
    return { status: true, method, result };
  } catch (requestError) {
    return handleError(method, requestError, pairQuery);
  }
}

// One endpoint for both rate types; the body's `fixed` decides.
export { createTransaction as createFixTransaction };

/** Current state of one exchange. */
export async function getTransactionStatus(params) {
  const method = "getTransactionStatus";
  const exchangeId = Array.isArray(params?.id) ? params.id[0] : params?.id;
  if (!exchangeId) return { status: false, method };
  if (isRateLimited()) return getProviderUnavailableResult(method);
  try {
    const response = await requestApi(
      "get",
      `/exchange/${encodeURIComponent(exchangeId)}`
    );
    return {
      status: true,
      method,
      result: [normalizeSwapspaceExchange(response.data)]
    };
  } catch (requestError) {
    return handleError(method, requestError);
  }
}
