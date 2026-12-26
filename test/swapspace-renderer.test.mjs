// Renderer-side SwapSpace helpers (src/utils/swapspaceOffers.js).
// Run: npm test

import { test } from "node:test";
import assert from "node:assert/strict";
import {
  pickBestOffer,
  isRefundRequired,
  isSwapspaceStatusFinal,
  getEtaLowerBound,
  pickFastestOffer,
  filterOffersByRate,
  sortOffers,
  getLowestMinimum,
  getHighestMaximum,
  matchesNetworkChip,
  isNativeBdx,
  searchCurrencies,
  shortenContractAddress
} from "../src/utils/swapspaceOffers.js";

const makeOffer = (partner, fixed, amountTo, eta, available = true) => ({
  partner,
  fixed,
  amountTo,
  eta,
  min: 0.1,
  max: 0,
  available,
  unavailableReason: available ? null : "aboveMax"
});

const offers = [
  makeOffer("exolix", false, 100, "15-40"),
  makeOffer("kucoin", false, 98, "5-30"),
  makeOffer("exolix", true, 95, "15-40"),
  makeOffer("swft", false, 0, "5", false)
];

test("pickBestOffer by filter", () => {
  assert.equal(pickBestOffer(offers, "all").partner, "exolix");
  assert.equal(pickBestOffer(offers, "fixed").amountTo, 95);
  assert.equal(pickBestOffer(offers, "float").amountTo, 100);
  assert.equal(pickBestOffer([], "all"), null);
});

test("filterOffersByRate keeps unavailable offers last", () => {
  assert.deepEqual(
    filterOffersByRate(offers, "float").map(offer => offer.partner),
    ["exolix", "kucoin", "swft"]
  );
  assert.equal(filterOffersByRate(offers, "fixed").length, 1);
});

test("ETA lower bound and fastest offer", () => {
  assert.equal(getEtaLowerBound("15-40"), 15);
  assert.equal(getEtaLowerBound("5"), 5);
  assert.equal(getEtaLowerBound(""), Infinity);
  assert.equal(pickFastestOffer(offers).partner, "kucoin");
});

test("sortOffers: fastest keeps unavailable last", () => {
  assert.deepEqual(
    sortOffers(offers, "fastest").map(offer => offer.partner),
    ["kucoin", "exolix", "exolix", "swft"]
  );
  assert.equal(sortOffers(offers, "bestRate"), offers);
});

test("getLowestMinimum", () => {
  assert.equal(
    getLowestMinimum([
      { min: 0.3 },
      { min: 0.0089 },
      { min: 0 }
    ]),
    0.0089
  );
  assert.equal(getLowestMinimum([]), null);
});

test("getHighestMaximum", () => {
  assert.equal(getHighestMaximum([{ max: 5 }, { max: 9 }]), 9);
  // One partner without an upper limit (max 0) lifts the limit.
  assert.equal(getHighestMaximum([{ max: 5 }, { max: 0 }]), null);
  assert.equal(getHighestMaximum([]), null);
});

test("isRefundRequired", () => {
  const partner = { reqFixedRefund: true, reqFloatRefund: false };
  assert.equal(isRefundRequired(partner, true), true);
  assert.equal(isRefundRequired(partner, false), false);
  assert.equal(isRefundRequired(undefined, true), false);
});

test("isSwapspaceStatusFinal", () => {
  const createdAt = 1_000_000;
  assert.equal(isSwapspaceStatusFinal("failed", createdAt, createdAt + 1), false);
  assert.equal(
    isSwapspaceStatusFinal("failed", createdAt, createdAt + 3 * 3600e3),
    true
  );
  assert.equal(isSwapspaceStatusFinal("finished", createdAt, createdAt), true);
  assert.equal(isSwapspaceStatusFinal("verifying", createdAt, 9e15), false);
});

test("matchesNetworkChip per provider", () => {
  assert.equal(matchesNetworkChip({ protocol: "bnb" }, "bnb", "swapspace"), true);
  assert.equal(matchesNetworkChip({ protocol: "BSC" }, "bnb", "quickex"), true);
  assert.equal(matchesNetworkChip({ protocol: "ASSETHUB" }, "eth", "quickex"), false);
  assert.equal(matchesNetworkChip({ protocol: "eth" }, "eth", "changelly"), false);
  assert.equal(matchesNetworkChip({ protocol: "anything" }, "all", "changelly"), true);
});

test("isNativeBdx", () => {
  assert.equal(isNativeBdx({ ticker: "bdx", protocol: "bdx" }), true);
  assert.equal(isNativeBdx({ ticker: "bdx", protocol: "bnb" }), false);
  assert.equal(isNativeBdx({ value: "bdx", protocol: "BELDEX" }), true);
});

test("searchCurrencies matches name, ticker and contract", () => {
  const currencies = [
    { name: "USDT", ticker: "usdt", fullName: "Tether USDt", contractAddress: "0xdAC17F958D2ee523a2206206994597C13D831ec7" },
    { name: "BDX", ticker: "bdx", fullName: "Beldex", contractAddress: "" }
  ];
  assert.equal(searchCurrencies(currencies, "tether").length, 1);
  assert.equal(searchCurrencies(currencies, "BDX")[0].ticker, "bdx");
  assert.equal(searchCurrencies(currencies, "0xdac17f")[0].ticker, "usdt");
  assert.equal(searchCurrencies(currencies, "").length, 2);
});

test("shortenContractAddress", () => {
  assert.equal(
    shortenContractAddress("0xdAC17F958D2ee523a2206206994597C13D831ec7"),
    "0xdA…1ec7"
  );
  assert.equal(shortenContractAddress(""), "");
});
