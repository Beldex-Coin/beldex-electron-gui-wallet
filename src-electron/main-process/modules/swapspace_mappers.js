// Pure mapping for SwapSpace API v2 responses (https://api.swapspace.co/api/v2).
// No I/O here, so test/swapspace-mappers.test.mjs can cover all of it.
import { toMsEpoch } from "../../utils.js";

const SWAPSPACE_STATUSES = new Set([
  "waiting",
  "confirming",
  "exchanging",
  "sending",
  "finished",
  "failed",
  "refunded",
  "expired",
  "verifying"
]);

// "expired" and "failed" can still change for 3 hours after creation [API doc].
const SWAPSPACE_STATUS_SETTLE_MS = 3 * 3600 * 1000;

// SwapSpace sends CoinMarketCap icon URLs. Only https on this host is passed
// on; it must match the img-src host in electron-main.js.
const SWAPSPACE_ICON_HOST = "s2.coinmarketcap.com";

function toTrustedIconUrl(iconUrl) {
  try {
    const parsedUrl = new URL(iconUrl);
    return parsedUrl.protocol === "https:" &&
      parsedUrl.hostname === SWAPSPACE_ICON_HOST
      ? parsedUrl.href
      : "";
  } catch (parseError) {
    return "";
  }
}

export function normalizeSwapspaceCurrencyList(rawCurrencies) {
  if (!Array.isArray(rawCurrencies)) return [];

  return rawCurrencies.map(currency => {
    const code = currency.code || "";
    return {
      name: code.toUpperCase(),
      ticker: code.toLowerCase(),
      fullName: currency.name || code.toUpperCase(),
      enabled: Boolean(currency.deposit || currency.withdrawal),
      enabledFrom: Boolean(currency.deposit),
      enabledTo: Boolean(currency.withdrawal),
      // Fixed-rate availability comes from each offer, not the currency.
      fixRateEnabled: true,
      payinConfirmations: 0,
      extraIdName: currency.hasExtraId ? currency.extraIdName || null : null,
      // Bundled icons win in the UI; this is the fallback for other tokens.
      image: toTrustedIconUrl(currency.icon),
      protocol: currency.network || "",
      blockchain: null,
      network: currency.network || "",
      networkName: currency.networkName || "",
      validationRegexp: currency.validationRegexp || "",
      contractAddress: currency.contractAddress || ""
    };
  });
}

export function normalizeSwapspacePartners(rawPartners) {
  const partners = {};
  if (!Array.isArray(rawPartners)) return partners;

  for (const partner of rawPartners) {
    if (!partner?.path) continue;
    partners[partner.path] = {
      name: partner.name || partner.path,
      fixed: Boolean(partner.fixed),
      float: Boolean(partner.float),
      reqFixedRefund: Boolean(partner.reqFixedRefund),
      reqFloatRefund: Boolean(partner.reqFloatRefund),
      prohibitedCountries: Array.isArray(partner.prohibitedCountries)
        ? partner.prohibitedCountries
        : []
    };
  }
  return partners;
}

function getUnavailableReason(amountFrom, amountTo, min, max) {
  if (amountFrom < min) return "belowMin";
  // max 0 means no upper limit [API doc].
  if (max !== 0 && amountFrom > max) return "aboveMax";
  if (!(amountTo > 0)) return "noQuote";
  return null;
}

export function normalizeSwapspaceOffers(rawOffers, amountFrom) {
  if (!Array.isArray(rawOffers)) return [];

  const offers = rawOffers.map(rawOffer => {
    const amountTo = Number(rawOffer.toAmount) || 0;
    const min = Number(rawOffer.min) || 0;
    const max = Number(rawOffer.max) || 0;
    // `exists` is deprecated (always true) and ignored on purpose.
    const unavailableReason = getUnavailableReason(
      amountFrom,
      amountTo,
      min,
      max
    );
    return {
      rateId: rawOffer.id || "",
      partner: rawOffer.partner || "",
      fixed: Boolean(rawOffer.fixed),
      amountFrom,
      amountTo,
      rate: amountFrom > 0 ? amountTo / amountFrom : 0,
      min,
      max,
      eta: rawOffer.duration || "",
      supportRate: Number(rawOffer.supportRate) || 0,
      available: unavailableReason === null,
      unavailableReason
    };
  });

  // The API sends the best offer first; keep that order, unavailable last.
  return [
    ...offers.filter(offer => offer.available),
    ...offers.filter(offer => !offer.available)
  ];
}

function matchesRateFilter(offer, rateFilter) {
  if (rateFilter === "fixed") return offer.fixed;
  if (rateFilter === "float") return !offer.fixed;
  return true;
}

export function pickBestOffer(offers, rateFilter) {
  if (!Array.isArray(offers)) return null;
  return (
    offers.find(
      offer => offer.available && matchesRateFilter(offer, rateFilter)
    ) || null
  );
}

function getRateTypeLimits(offers) {
  if (offers.length === 0) return { min: 0, max: 0 };
  const min = Math.min(...offers.map(offer => offer.min));
  // Any offer without an upper limit (max 0) lifts the limit for that type.
  const max = offers.some(offer => offer.max === 0)
    ? 0
    : Math.max(...offers.map(offer => offer.max));
  return { min, max };
}

export function toPairsMinMax(offers, from, to) {
  const offerList = Array.isArray(offers) ? offers : [];
  const floatLimits = getRateTypeLimits(
    offerList.filter(offer => !offer.fixed)
  );
  const fixedLimits = getRateTypeLimits(offerList.filter(offer => offer.fixed));
  return [
    {
      from: (from || "").toUpperCase(),
      to: (to || "").toUpperCase(),
      minAmountFloat: floatLimits.min,
      maxAmountFloat: floatLimits.max,
      minAmountFixed: fixedLimits.min,
      maxAmountFixed: fixedLimits.max
    }
  ];
}

export function isRefundRequired(partnerInfo, fixed) {
  if (!partnerInfo) return false;
  return Boolean(
    fixed ? partnerInfo.reqFixedRefund : partnerInfo.reqFloatRefund
  );
}

export function mapSwapspaceStatus(status) {
  if (SWAPSPACE_STATUSES.has(status)) return status;
  console.warn("SwapSpace: unknown exchange status, shown as waiting");
  return "waiting";
}

export function isSwapspaceStatusFinal(status, createdAtMs, nowMs) {
  if (status === "finished" || status === "refunded") return true;
  if (status === "expired" || status === "failed") {
    return nowMs - createdAtMs >= SWAPSPACE_STATUS_SETTLE_MS;
  }
  return false;
}

export function normalizeSwapspaceExchange(exchange) {
  const from = exchange?.from || {};
  const to = exchange?.to || {};
  const timestamps = exchange?.timestamps || {};
  const createdAt = toMsEpoch(timestamps.createdAt);
  return {
    id: exchange?.id,
    partner: exchange?.partner || "",
    type: exchange?.fixed ? "fixed" : "float",
    // toAmount already includes every fee [API doc], and no affiliate fee is sent.
    networkFee: 0,
    platformFee: 0,
    apiExtraFee: 0,
    payinAddress: from.address || "",
    payinExtraId: from.extraId || "",
    payoutAddress: to.address || "",
    payoutExtraId: to.extraId || null,
    refundAddress: "",
    refundExtraId: null,
    amountExpectedFrom: from.preciseAmount,
    amountExpectedTo: to.preciseAmount,
    amountTo: to.preciseAmount,
    rate: exchange?.rate || 0,
    status: mapSwapspaceStatus(exchange?.status),
    currencyFrom: (from.code || "").toLowerCase(),
    currencyTo: (to.code || "").toLowerCase(),
    networkFrom: from.network || "",
    networkTo: to.network || "",
    blockchainFrom: null,
    blockchainTo: null,
    payTill: timestamps.expiresAt,
    createdAt,
    created_at: createdAt,
    payinHash: from.transactionHash || "",
    payoutHash: to.transactionHash || "",
    payoutHashLink: exchange?.blockExplorerTransactionUrl?.to || "",
    payinWarning: exchange?.warnings?.from || "",
    payoutWarning: exchange?.warnings?.to || "",
    raw_response: exchange
  };
}

// null means "can't check here": SwapSpace has no regexp for the currency
// (or it doesn't compile), so the API's invalid_address error decides.
export function validateWithRegexp(address, validationRegexp) {
  if (!validationRegexp) return null;
  let pattern;
  try {
    pattern = new RegExp(validationRegexp);
  } catch (regexpError) {
    return null;
  }
  return pattern.test(String(address || ""));
}
