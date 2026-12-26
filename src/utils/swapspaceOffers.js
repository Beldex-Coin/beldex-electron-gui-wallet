// Renderer-side helpers for the swap screens (SwapSpace offers, the shared
// coin picker). Kept free of Vue/webpack imports so they can be unit-tested
// with plain Node (see test/swapspace-renderer.test.mjs). The main process has
// its own copy of the offer rules in swapspace_mappers.js.

// "expired" and "failed" can still change for 3 hours after creation.
const SWAPSPACE_STATUS_SETTLE_MS = 3 * 3600 * 1000;

// Network chips of the shared coin picker, mapped to each provider's own
// network value. Every value was read from a live currency list on
// 2026-12-17; a provider with no verified value for a chip doesn't show it
// (Changelly's list could not be fetched, so it has none).
export const NETWORK_CHIPS = ["eth", "bnb", "sol", "trx", "pol", "btc", "xmr"];
const CHIP_NETWORKS = {
  swapspace: {
    eth: ["eth"],
    bnb: ["bnb"],
    sol: ["sol"],
    trx: ["trx"],
    pol: ["pol"],
    btc: ["btc"],
    xmr: ["xmr"]
  },
  quickex: {
    eth: ["ETH"],
    bnb: ["BSC"],
    sol: ["SOL"],
    trx: ["TRON"],
    pol: ["POLYGON"],
    btc: ["BTC"],
    xmr: ["MONERO"]
  },
  changelly: {}
};

// "Most popular" in the coin picker: a fixed list from the design (SwapSpace's
// `popular` flag is deprecated and always false). [ticker, network chip].
export const POPULAR_COINS = [
  ["sol", "sol"],
  ["xmr", "xmr"],
  ["eth", "eth"],
  ["usdt", "bnb"],
  ["usdt", "trx"],
  ["bdx", "bdx"]
];

function matchesRateFilter(offer, rateFilter) {
  if (rateFilter === "fixed") return offer.fixed;
  if (rateFilter === "float") return !offer.fixed;
  return true;
}

export function filterOffersByRate(offers, rateFilter) {
  const matching = (offers || []).filter(offer =>
    matchesRateFilter(offer, rateFilter)
  );
  return [
    ...matching.filter(offer => offer.available),
    ...matching.filter(offer => !offer.available)
  ];
}

export function pickBestOffer(offers, rateFilter) {
  return (
    (offers || []).find(
      offer => offer.available && matchesRateFilter(offer, rateFilter)
    ) || null
  );
}

// "15-40" → 15, "5" → 5; unknown durations sort last.
export function getEtaLowerBound(eta) {
  const lowerBound = parseFloat(String(eta || "").split("-")[0]);
  return Number.isFinite(lowerBound) ? lowerBound : Infinity;
}

export function pickFastestOffer(offers) {
  let fastestOffer = null;
  for (const offer of offers || []) {
    if (!offer.available) continue;
    if (
      !fastestOffer ||
      getEtaLowerBound(offer.eta) < getEtaLowerBound(fastestOffer.eta)
    ) {
      fastestOffer = offer;
    }
  }
  return fastestOffer;
}

// "bestRate" keeps the API order (best amount first).
export function sortOffers(offers, sortOrder) {
  if (sortOrder !== "fastest") return offers;
  const available = offers.filter(offer => offer.available);
  const unavailable = offers.filter(offer => !offer.available);
  const byEta = [...available].sort(
    (first, second) =>
      getEtaLowerBound(first.eta) - getEtaLowerBound(second.eta)
  );
  return [...byEta, ...unavailable];
}

// The smallest amount any partner accepts ("Minimum: …" under You send).
export function getLowestMinimum(offers) {
  const minimums = (offers || [])
    .map(offer => Number(offer.min))
    .filter(minimum => minimum > 0);
  return minimums.length ? Math.min(...minimums) : null;
}

// The largest amount any partner accepts. A partner without an upper limit
// (max 0) lifts the limit, so there is no maximum to show (null).
export function getHighestMaximum(offers) {
  const list = offers || [];
  if (list.length === 0 || list.some(offer => !(Number(offer.max) > 0))) {
    return null;
  }
  return Math.max(...list.map(offer => Number(offer.max)));
}

export function isRefundRequired(partnerInfo, fixed) {
  if (!partnerInfo) return false;
  return Boolean(
    fixed ? partnerInfo.reqFixedRefund : partnerInfo.reqFloatRefund
  );
}

export function isSwapspaceStatusFinal(status, createdAtMs, nowMs) {
  if (status === "finished" || status === "refunded") return true;
  if (status === "expired" || status === "failed") {
    return nowMs - createdAtMs >= SWAPSPACE_STATUS_SETTLE_MS;
  }
  return false;
}

export function matchesNetworkChip(currency, chip, exchange) {
  if (chip === "all") return true;
  const networks = CHIP_NETWORKS[exchange]?.[chip] || [];
  return networks.includes(String(currency?.protocol || ""));
}

export function hasNetworkChip(chip, exchange) {
  return Boolean(CHIP_NETWORKS[exchange]?.[chip]);
}

// The wallet side of a swap must be native BDX, never a BDX token.
export function isNativeBdx(currency) {
  const ticker = String(
    currency?.ticker || currency?.value || ""
  ).toLowerCase();
  const network = String(currency?.protocol || "").toLowerCase();
  return ticker === "bdx" && ["bdx", "beldex"].includes(network);
}

export function searchCurrencies(currencies, searchText) {
  const query = String(searchText || "")
    .trim()
    .toLowerCase();
  if (!query) return currencies || [];
  return (currencies || []).filter(currency =>
    [
      currency.name,
      currency.ticker,
      currency.value,
      currency.fullName,
      currency.contractAddress
    ].some(field =>
      String(field || "")
        .toLowerCase()
        .includes(query)
    )
  );
}

// "0xdAC17F958D2ee523a2206206994597C13D831ec7" → "0xdA…1ec7"
export function shortenContractAddress(contractAddress) {
  const address = String(contractAddress || "");
  if (address.length <= 10) return address;
  return `${address.slice(0, 4)}…${address.slice(-4)}`;
}

// Category chips of the coin picker. No provider sends a category, so these
// are curated ticker lists (edit them here); a coin is matched by ticker on
// any network.
export const CATEGORY_CHIPS = ["rwa", "private", "hot"];
const CATEGORY_TICKERS = {
  rwa: ["paxg", "xaut", "ondo", "polyx", "cfg", "mpl", "om", "tru"],
  private: [
    "xmr",
    "zec",
    "bdx",
    "dash",
    "firo",
    "scrt",
    "arrr",
    "beam",
    "zano",
    "pivx"
  ],
  hot: ["sol", "ton", "sui", "trx", "doge", "xrp", "pepe", "hype", "bnb", "btc"]
};

export function matchesCategoryChip(currency, category) {
  if (category === "all") return true;
  const ticker = String(
    currency?.ticker || currency?.value || ""
  ).toLowerCase();
  return (CATEGORY_TICKERS[category] || []).includes(ticker);
}
