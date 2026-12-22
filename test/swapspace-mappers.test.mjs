// SwapSpace mapper tests. Fixtures are real API responses: the *-s2.json files
// come from the team API doc, the others from a read-only live call.
// Run: npm test

import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { readFileSync } from "node:fs";

// swapspace_mappers.js imports src-electron/utils.js, which mixes
// require/import and pulls in dotenv, so stub that one module.
registerHooks({
  resolve(specifier, context, next) {
    if (specifier === "../../utils.js") {
      return { url: "stub:utils", shortCircuit: true };
    }
    return next(specifier, context);
  },
  load(url, context, next) {
    if (url === "stub:utils") {
      return {
        format: "module",
        source:
          "export const isWithin3Hours = () => true;" +
          "export const toMsEpoch = value => new Date(value).getTime();",
        shortCircuit: true
      };
    }
    return next(url, context);
  }
});

const {
  normalizeSwapspaceCurrencyList,
  normalizeSwapspacePartners,
  normalizeSwapspaceOffers,
  pickBestOffer,
  toPairsMinMax,
  isRefundRequired,
  normalizeSwapspaceExchange,
  mapSwapspaceStatus,
  isSwapspaceStatusFinal,
  validateWithRegexp
} = await import("../src-electron/main-process/modules/swapspace_mappers.js");

const readFixture = fileName =>
  JSON.parse(
    readFileSync(new URL(`./fixtures/swapspace/${fileName}`, import.meta.url))
  );

const currenciesFixture = readFixture("currencies.json");
const partnersFixture = readFixture("partners.json");
const amountsFixtureS2 = readFixture("amounts-bnb-bdx-10-s2.json");
const amountsEthBdxTiny = readFixture("amounts-eth-bdx-tiny.json");
const amountsBdxUsdt = readFixture("amounts-bdx-usdt-10000.json");
const createResponseS2 = readFixture("exchange-s2.json");

const findCurrency = (code, network) =>
  currenciesFixture.find(
    currency => currency.code === code && currency.network === network
  );
const bdxNative = findCurrency("bdx", "bdx");
const bdxBep20 = findCurrency("bdx", "bnb");
const akash = findCurrency("akt", "akt");

describe("normalizeSwapspaceCurrencyList", () => {
  test("BDX native and BEP20 stay distinct", () => {
    const bdxEntries = normalizeSwapspaceCurrencyList([
      bdxNative,
      bdxBep20
    ]).filter(item => item.ticker === "bdx");
    assert.deepEqual(
      bdxEntries.map(item => item.protocol),
      ["bdx", "bnb"]
    );
    assert.equal(bdxEntries[0].validationRegexp, "^[1-9A-Za-z]{95,106}$");
    assert.equal(bdxEntries[0].networkName, "Beldex");
    assert.equal(bdxEntries[1].contractAddress, bdxBep20.contractAddress);
  });

  test("hasExtraId keeps the label", () => {
    assert.equal(normalizeSwapspaceCurrencyList([akash])[0].extraIdName, "Tag");
    assert.equal(
      normalizeSwapspaceCurrencyList([bdxNative])[0].extraIdName,
      null
    );
  });

  test("uses the shared currency keys", () => {
    const [currency] = normalizeSwapspaceCurrencyList([
      { ...bdxNative, deposit: true, withdrawal: false }
    ]);
    assert.equal(currency.name, "BDX");
    assert.equal(currency.ticker, "bdx");
    assert.equal(currency.fullName, "Beldex");
    assert.equal(currency.enabledFrom, true);
    assert.equal(currency.enabledTo, false);
    assert.equal(currency.fixRateEnabled, true);
    assert.equal(currency.image, bdxNative.icon);
    assert.equal(currency.network, "bdx");
  });

  test("passes on only https icons from the allowed host", () => {
    const iconFor = icon =>
      normalizeSwapspaceCurrencyList([{ ...bdxNative, icon }])[0].image;
    assert.equal(iconFor("http://s2.coinmarketcap.com/a.png"), "");
    assert.equal(iconFor("https://evil.example/a.png"), "");
    assert.equal(
      iconFor("https://s2.coinmarketcap.com.evil.example/a.png"),
      ""
    );
    assert.equal(iconFor("not a url"), "");
    assert.equal(iconFor(undefined), "");
  });

  test("non-array input gives an empty list", () => {
    assert.deepEqual(normalizeSwapspaceCurrencyList(null), []);
  });
});

describe("normalizeSwapspacePartners", () => {
  test("keyed by path with the refund flags", () => {
    const partners = normalizeSwapspacePartners(partnersFixture);
    assert.equal(partners.changelly.name, "Changelly");
    assert.equal(partners.changelly.reqFixedRefund, true);
    assert.equal(partners.changelly.reqFloatRefund, false);
    assert.ok(Array.isArray(partners.changelly.prohibitedCountries));
    assert.equal(Object.keys(partners).length, partnersFixture.length);
  });
});

describe("normalizeSwapspaceOffers", () => {
  const offers = normalizeSwapspaceOffers(amountsFixtureS2, 10);

  test("offer availability uses min/max, max 0 = unlimited, ignores exists", () => {
    assert.equal(offers[0].partner, "exolix");
    assert.equal(offers[0].amountTo, 61320.07117828908);
    assert.equal(offers[0].available, true);
    assert.equal(offers[0].eta, "15-40");
    assert.equal(
      offers.find(offer => offer.partner === "swft").unavailableReason,
      "aboveMax"
    ); // max 0.46173798
    const unlimited = normalizeSwapspaceOffers(
      [{ ...amountsFixtureS2[0], max: 0 }],
      10_000
    )[0];
    assert.equal(unlimited.available, true);
    const notExisting = normalizeSwapspaceOffers(
      [{ ...amountsFixtureS2[0], exists: false }],
      10
    )[0];
    assert.equal(notExisting.available, true);
  });

  test("below min and no quote", () => {
    const tiny = normalizeSwapspaceOffers(amountsEthBdxTiny, 0.0000001);
    assert.ok(tiny.length > 0);
    assert.ok(tiny.every(offer => offer.unavailableReason === "belowMin"));
    const noQuote = normalizeSwapspaceOffers(
      [{ ...amountsFixtureS2[0], toAmount: 0 }],
      10
    )[0];
    assert.equal(noQuote.available, false);
    assert.equal(noQuote.unavailableReason, "noQuote");
  });

  test("available offers first, API order kept", () => {
    const shuffled = normalizeSwapspaceOffers(
      [amountsFixtureS2[3], amountsFixtureS2[0], amountsFixtureS2[1]],
      10
    );
    assert.deepEqual(
      shuffled.map(offer => [offer.partner, offer.fixed]),
      [
        ["exolix", false],
        ["exolix", true],
        ["swft", false]
      ]
    );
  });

  test("rate and rateId", () => {
    assert.equal(offers[0].rate, 61320.07117828908 / 10);
    assert.equal(offers[0].rateId, "");
    const withId = normalizeSwapspaceOffers(
      [{ ...amountsFixtureS2[0], id: "rate-1" }],
      10
    )[0];
    assert.equal(withId.rateId, "rate-1");
  });

  test("BDX as the source currency", () => {
    const bdxOffers = normalizeSwapspaceOffers(amountsBdxUsdt, 10000);
    assert.ok(bdxOffers.some(offer => offer.available));
  });

  test("pickBestOffer", () => {
    assert.equal(pickBestOffer(offers, "fixed").amountTo, 58722.8046875);
    assert.equal(pickBestOffer(offers, "float").amountTo, 61320.07117828908);
    assert.equal(pickBestOffer(offers, "all").amountTo, 61320.07117828908);
    assert.equal(
      pickBestOffer(
        normalizeSwapspaceOffers(amountsEthBdxTiny, 0.0000001),
        "all"
      ),
      null
    );
  });

  test("toPairsMinMax", () => {
    const [limits] = toPairsMinMax(offers, "BNB", "BDX");
    assert.equal(limits.from, "BNB");
    assert.equal(limits.to, "BDX");
    assert.equal(limits.minAmountFloat, 0.0293832);
    assert.equal(limits.maxAmountFloat, 217.0114676334);
    assert.equal(limits.minAmountFixed, 0.12244155);
    assert.equal(limits.maxAmountFixed, 217.0114676334);
    const [unlimited] = toPairsMinMax(
      normalizeSwapspaceOffers([{ ...amountsFixtureS2[1], max: 0 }], 10),
      "BNB",
      "BDX"
    );
    assert.equal(unlimited.maxAmountFixed, 0);
  });
});

test("isRefundRequired", () => {
  assert.equal(
    isRefundRequired({ reqFixedRefund: true, reqFloatRefund: false }, true),
    true
  );
  assert.equal(
    isRefundRequired({ reqFixedRefund: true, reqFloatRefund: false }, false),
    false
  );
  assert.equal(isRefundRequired(undefined, true), false);
});

test("exchange mapping uses from.* as deposit and preciseAmount", () => {
  const details = normalizeSwapspaceExchange(createResponseS2);
  assert.equal(details.id, "ThmyZ7bHLfMc");
  assert.equal(
    details.payinAddress,
    "0x8b322F1Af0bb2420c5bcB54C2e8C638f0A480A7b"
  );
  assert.equal(details.amountExpectedFrom, "100");
  assert.equal(details.amountExpectedTo, "610937.29163952");
  assert.equal(details.payTill, "2026-12-16T12:24:52.929Z");
  assert.equal(details.type, "float");
  assert.equal(details.partner, "exolix");
  assert.equal(details.payoutAddress, createResponseS2.to.address);
  assert.equal(details.createdAt, Date.parse("2026-12-16T11:59:52.963Z"));
  assert.equal(details.status, "waiting");
  assert.equal(details.currencyFrom, "bnb");
  assert.equal(details.currencyTo, "bdx");
  assert.equal(details.raw_response, createResponseS2);
});

test("status finality: expired is not final within 3h", () => {
  const created = Date.parse("2026-12-16T11:59:52.963Z");
  assert.equal(
    isSwapspaceStatusFinal("expired", created, created + 3600e3),
    false
  );
  assert.equal(
    isSwapspaceStatusFinal("expired", created, created + 3 * 3600e3),
    true
  );
  assert.equal(isSwapspaceStatusFinal("failed", created, created), false);
  assert.equal(isSwapspaceStatusFinal("refunded", created, created), true);
  assert.equal(isSwapspaceStatusFinal("finished", created, created), true);
  assert.equal(
    isSwapspaceStatusFinal("verifying", created, created + 9e9),
    false
  );
  assert.equal(mapSwapspaceStatus("verifying"), "verifying");
  assert.equal(mapSwapspaceStatus("sending"), "sending");
  assert.equal(mapSwapspaceStatus("brand-new"), "waiting");
});

test("validateWithRegexp", () => {
  assert.equal(
    validateWithRegexp(
      "0x8125b0462b054f21af4f54F8F9e34Ea9706Ab148",
      "^(0x)[0-9A-Fa-f]{40}$"
    ),
    true
  );
  assert.equal(validateWithRegexp("0x123", "^(0x)[0-9A-Fa-f]{40}$"), false);
  assert.equal(validateWithRegexp("anything", ""), null);
  assert.equal(validateWithRegexp("anything", "([unclosed"), null);
});
