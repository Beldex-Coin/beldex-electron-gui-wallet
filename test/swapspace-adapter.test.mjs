/* global globalThis */
// SwapSpace adapter tests. axios, electron, os and dotenv are stubbed, so no
// request leaves the machine. Run: npm test

import { test, describe, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { readFileSync } from "node:fs";

const STUB_SOURCES = {
  "stub:utils":
    "export const isWithin3Hours = () => true;" +
    "export const toMsEpoch = value => new Date(value).getTime();",
  "stub:axios": `
    const axiosStub = {
      get: (url, config) => globalThis.__axiosStub.handle("get", url, undefined, config),
      post: (url, body, config) => globalThis.__axiosStub.handle("post", url, body, config)
    };
    export default axiosStub;`,
  "stub:electron": `
    export const app = { getVersion: () => "7.1.1", getLocale: () => "en-US" };`,
  "stub:dotenv": "export default { config: () => ({}) };"
};
const STUBBED_SPECIFIERS = {
  "../../utils.js": "stub:utils",
  axios: "stub:axios",
  electron: "stub:electron",
  dotenv: "stub:dotenv"
};
registerHooks({
  resolve(specifier, context, next) {
    if (STUBBED_SPECIFIERS[specifier]) {
      return { url: STUBBED_SPECIFIERS[specifier], shortCircuit: true };
    }
    return next(specifier, context);
  },
  load(url, context, next) {
    if (STUB_SOURCES[url]) {
      return {
        format: "module",
        source: STUB_SOURCES[url],
        shortCircuit: true
      };
    }
    return next(url, context);
  }
});

const TEST_API_KEY = "test-api-key-9f8e7d";
const API_URL = "https://api.swapspace.co/api/v2";
const IP_LOOKUP_URL = "https://ip-lookup.example.test";
const TEST_PUBLIC_IP = "203.0.113.7";
process.env.SWAPSPACE_AUTH_KEY = TEST_API_KEY;
process.env.SWAPSPACE_BASE_URL = API_URL;
process.env.IP_LOOKUP_URL = IP_LOOKUP_URL;

const readFixture = fileName =>
  JSON.parse(
    readFileSync(new URL(`./fixtures/swapspace/${fileName}`, import.meta.url))
  );
const amountsFixtureS2 = readFixture("amounts-bnb-bdx-10-s2.json");
const exchangeFixtureS2 = readFixture("exchange-s2.json");
const currenciesFixture = readFixture("currencies.json");
const partnersFixture = readFixture("partners.json");

// Each test sets `routes`: a function from (httpMethod, path) to a response
// ({data}) or a thrown API error ({status, data}).
const requests = [];
// The public IP lookup is a different service, so it is recorded on its own.
const ipLookups = [];
let ipLookupReply = () => ({ ip: TEST_PUBLIC_IP });
let routes = () => ({ data: [] });
globalThis.__axiosStub = {
  async handle(httpMethod, url, body, config) {
    if (url === IP_LOOKUP_URL) {
      ipLookups.push({ httpMethod, url, config });
      return { status: 200, data: ipLookupReply() };
    }
    requests.push({ httpMethod, url, body, config });
    const path = url.replace(API_URL, "");
    const reply = routes(httpMethod, path, body);
    if (reply.status && reply.status >= 400) {
      const requestError = new Error(`Request failed with ${reply.status}`);
      requestError.response = { status: reply.status, data: reply.data };
      requestError.config = config;
      throw requestError;
    }
    return { status: 200, data: reply.data };
  }
};

const consoleArguments = [];
for (const level of ["log", "warn", "error", "info", "debug"]) {
  const original = console[level];
  console[level] = (...args) => {
    consoleArguments.push(args);
    if (process.env.SHOW_ADAPTER_LOGS) original(...args);
  };
}

const swapspaceAdapter = await import(
  "../src-electron/main-process/modules/swapspace_adapter.js"
);

const bnbDetails = { value: "bnb", protocol: "bnb", name: "BNB" };
const bdxDetails = { value: "bdx", protocol: "bdx", name: "BDX" };
const createParams = {
  partner: "exolix",
  fixed: false,
  rateId: "",
  from: "bnb",
  networkFrom: "bnb",
  to: "bdx",
  networkTo: "bdx",
  amountFrom: 100,
  address: exchangeFixtureS2.to.address,
  extraId: "",
  refundAddress: "",
  refundExtraId: ""
};
const USER_FIELDS = [
  "userIp",
  "userAgent",
  "userTimezone",
  "userAcceptLanguage"
];

beforeEach(() => {
  requests.length = 0;
  ipLookups.length = 0;
  ipLookupReply = () => ({ ip: TEST_PUBLIC_IP });
  swapspaceAdapter.clearSwapspaceCache();
  routes = (httpMethod, path) => {
    if (path.startsWith("/amounts/best")) return { data: amountsFixtureS2[0] };
    if (path.startsWith("/amounts")) return { data: amountsFixtureS2 };
    if (path.startsWith("/currencies")) return { data: currenciesFixture };
    if (path.startsWith("/partners")) return { data: partnersFixture };
    if (path.startsWith("/exchange")) return { data: exchangeFixtureS2 };
    return { status: 404, data: {} };
  };
});

describe("requests", () => {
  test("getOffers builds the /amounts URL", async () => {
    const response = await swapspaceAdapter.getOffers({
      fromDetails: bnbDetails,
      toDetails: bdxDetails,
      amountFrom: 10
    });
    assert.equal(response.status, true);
    assert.equal(
      requests[0].url,
      `${API_URL}/amounts?fromCurrency=bnb&fromNetwork=bnb&toCurrency=bdx&toNetwork=bdx&amount=10`
    );
    assert.equal(response.result[0].partner, "exolix");
    assert.equal(response.result[0].available, true);
  });

  test("every request carries the API key", async () => {
    await swapspaceAdapter.getCurrenciesFull();
    await swapspaceAdapter.getPartners();
    await swapspaceAdapter.getOffers({
      fromDetails: bnbDetails,
      toDetails: bdxDetails,
      amountFrom: 10
    });
    await swapspaceAdapter.getExchangeAmount({
      fromDetails: bnbDetails,
      toDetails: bdxDetails,
      amountFrom: 10
    });
    await swapspaceAdapter.getTransactionStatus({ id: "ThmyZ7bHLfMc" });
    await swapspaceAdapter.createTransaction(createParams);
    assert.equal(requests.length, 6);
    for (const request of requests) {
      assert.equal(request.config.headers.Authorization, TEST_API_KEY);
      assert.equal(request.config.timeout, 15000);
    }
  });

  test("GET requests carry no user fields and no affiliateFee", async () => {
    await swapspaceAdapter.getOffers({
      fromDetails: bnbDetails,
      toDetails: bdxDetails,
      amountFrom: 10
    });
    await swapspaceAdapter.getExchangeAmount({
      fromDetails: bnbDetails,
      toDetails: bdxDetails,
      amountFrom: 10
    });
    await swapspaceAdapter.getFixRateForAmount({
      fromDetails: bnbDetails,
      toDetails: bdxDetails,
      amountFrom: 10
    });
    for (const request of requests) {
      assert.equal(request.httpMethod, "get");
      for (const field of [...USER_FIELDS, "affiliateFee"]) {
        assert.ok(!request.url.includes(field), `${field} in ${request.url}`);
        assert.ok(!JSON.stringify(request.config).includes(field));
      }
    }
  });

  test("currencies and partners are cached", async () => {
    await swapspaceAdapter.getCurrenciesFull();
    await swapspaceAdapter.getCurrenciesFull();
    await swapspaceAdapter.getPartners();
    await swapspaceAdapter.getPartners();
    assert.equal(requests.length, 2);
  });

  test("getExchangeAmount uses /amounts/best", async () => {
    const response = await swapspaceAdapter.getExchangeAmount({
      fromDetails: bnbDetails,
      toDetails: bdxDetails,
      amountFrom: 10
    });
    assert.ok(requests[0].url.includes("/amounts/best?"));
    assert.equal(response.result[0].amountTo, 61320.07117828908);
    assert.equal(response.result[0].from, "BNB");
    assert.equal(response.result[0].to, "BDX");
  });

  test("getFixRateForAmount picks the best fixed offer", async () => {
    const response = await swapspaceAdapter.getFixRateForAmount({
      fromDetails: bnbDetails,
      toDetails: bdxDetails,
      amountFrom: 10
    });
    assert.ok(requests[0].url.includes("fixed=true"));
    assert.equal(response.result[0].amountTo, 58722.8046875);
    assert.equal(response.result[0].partner, "exolix");
    assert.equal(response.result[0].id, "");
  });

  test("getPairsParams returns limits from the offers", async () => {
    const response = await swapspaceAdapter.getPairsParams({
      fromDetails: bnbDetails,
      toDetails: bdxDetails,
      amountFrom: 10
    });
    assert.equal(response.result[0].minAmountFloat, 0.0293832);
    assert.equal(response.result[0].minAmountFixed, 0.12244155);
  });

  test("validateAddress uses the cached regexp", async () => {
    const valid = await swapspaceAdapter.validateAddress({
      currency: "bdx",
      currencyNetWork: "bdx",
      address: exchangeFixtureS2.to.address
    });
    assert.equal(valid.result.result, true);
    const invalid = await swapspaceAdapter.validateAddress({
      currency: "bdx",
      currencyNetWork: "bnb",
      address: exchangeFixtureS2.to.address
    });
    assert.equal(invalid.result.result, false);
    const unknown = await swapspaceAdapter.validateAddress({
      currency: "nope",
      currencyNetWork: "nope",
      address: "x"
    });
    assert.equal(unknown.result.result, null);
  });

  test("getTransactionStatus encodes the id", async () => {
    const response = await swapspaceAdapter.getTransactionStatus({
      id: "a/b c"
    });
    assert.ok(requests[0].url.endsWith("/exchange/a%2Fb%20c"));
    assert.equal(response.result[0].id, "ThmyZ7bHLfMc");
    assert.equal(response.result[0].partner, "exolix");
  });
});

describe("create", () => {
  test("body has the required fields; empty optionals left out", async () => {
    const response = await swapspaceAdapter.createTransaction(createParams);
    assert.equal(response.status, true);
    assert.equal(response.result.payinAddress, exchangeFixtureS2.from.address);
    const [request] = requests;
    assert.equal(request.httpMethod, "post");
    assert.ok(request.url.endsWith("/exchange"));
    const body = request.body;
    for (const field of [
      "partner",
      "fromCurrency",
      "fromNetwork",
      "toCurrency",
      "toNetwork",
      "amount",
      "address",
      "userIp",
      "fixed"
    ]) {
      assert.ok(field in body, `missing ${field}`);
    }
    assert.equal(body.amount, "100");
    assert.equal(body.fixed, false);
    assert.equal(body.userAgent, "BeldexElectronWallet/7.1.1");
    assert.equal(body.userAcceptLanguage, "en-US");
    assert.equal(typeof body.userTimezone, "string");
    assert.equal(body.direction, "direct");
    assert.equal(body.routingType, "public");
    for (const field of [
      "rateId",
      "addressTo",
      "extraIdTo",
      "extraId",
      "refund",
      "refundExtraId",
      "affiliateFee"
    ]) {
      assert.ok(!(field in body), `${field} should be left out`);
    }
  });

  test("non-empty optionals are sent", async () => {
    await swapspaceAdapter.createFixTransaction({
      ...createParams,
      fixed: true,
      rateId: "rate-1",
      extraId: "123",
      refundAddress: "0x8125b0462b054f21af4f54F8F9e34Ea9706Ab148",
      refundExtraId: "9"
    });
    const body = requests[0].body;
    assert.equal(body.fixed, true);
    assert.equal(body.rateId, "rate-1");
    assert.equal(body.extraId, "123");
    assert.equal(body.refund, "0x8125b0462b054f21af4f54F8F9e34Ea9706Ab148");
    assert.equal(body.refundExtraId, "9");
  });
});

describe("user IP", () => {
  test("create sends the looked-up public IP", async () => {
    await swapspaceAdapter.createTransaction(createParams);
    assert.equal(requests[0].body.userIp, TEST_PUBLIC_IP);
    // The lookup service must not see the API key.
    assert.equal(ipLookups[0].config.headers, undefined);
  });

  test("only create looks the IP up", async () => {
    await swapspaceAdapter.getPartners();
    await swapspaceAdapter.getTransactionStatus({ id: "ThmyZ7bHLfMc" });
    assert.equal(ipLookups.length, 0);
  });

  test("no usable IP: fails without creating an exchange", async () => {
    for (const reply of [
      () => ({}),
      () => ({ ip: "<html>" }),
      () => {
        throw new Error("offline");
      }
    ]) {
      ipLookupReply = reply;
      const response = await swapspaceAdapter.createTransaction(createParams);
      assert.equal(response.status, false);
      assert.equal(
        response.error.i18n,
        "notification.errors.swapProviderUnavailable"
      );
    }
    assert.equal(requests.length, 0);
  });
});

describe("errors", () => {
  const failWith = (status, data) => {
    routes = () => ({ status, data });
  };
  const offerParams = {
    fromDetails: bnbDetails,
    toDetails: bdxDetails,
    amountFrom: 10
  };

  const cases = [
    [401, { errorCode: "api_key_not_passed" }, "swapProviderUnavailable"],
    [401, { errorCode: "api_key_invalid" }, "swapProviderUnavailable"],
    [429, { message: "Too Many Requests" }, "swapProviderUnavailable"],
    [403, { errorCode: "forbidden_country" }, "swapForbidden"],
    [403, { errorCode: "forbidden_address" }, "swapForbidden"],
    [404, { statusCode: 404, message: "No offer found" }, "swapNoOffers"],
    [404, { errorCode: "entity_not_found", message: "x" }, "swapNoOffers"],
    [422, { errorCode: "expired_fixed_rate" }, "swapRateExpired"],
    [422, { errorCode: "invalid_rate_id" }, "swapRateExpired"]
  ];
  for (const [status, data, i18nKey] of cases) {
    test(`${status} ${data.errorCode ||
      data.message} → ${i18nKey}`, async () => {
      failWith(status, data);
      const response = await swapspaceAdapter.createTransaction(createParams);
      assert.equal(response.status, false);
      assert.equal(response.error.i18n, `notification.errors.${i18nKey}`);
    });
  }

  test("invalid_amount maps to swapExpectedAmount with a hint", async () => {
    await swapspaceAdapter.getOffers(offerParams);
    for (const errorCode of ["invalid_amount", "invalid_maximum_amount"]) {
      failWith(422, { errorCode, message: "Amount is out of range" });
      const response = await swapspaceAdapter.createTransaction({
        ...createParams,
        amountFrom: 10
      });
      assert.equal(
        response.error.i18n[0],
        "notification.errors.swapExpectedAmount"
      );
      assert.equal(response.minMaxHint.minAmountFloat, 0.0293832);
    }
  });

  test("other errors use the API message", async () => {
    failWith(422, { errorCode: "invalid_address", message: "Invalid address" });
    const response = await swapspaceAdapter.createTransaction(createParams);
    assert.equal(response.error.message, "Invalid address");
    assert.equal(response.error.i18n, undefined);
  });

  test("429 backs off without calling the API again", async () => {
    failWith(429, {});
    await swapspaceAdapter.getOffers(offerParams);
    const callsAfterLimit = requests.length;
    const response = await swapspaceAdapter.getOffers(offerParams);
    assert.equal(requests.length, callsAfterLimit);
    assert.equal(
      response.error.i18n,
      "notification.errors.swapProviderUnavailable"
    );
  });

  test("validation_error logs property names only", async () => {
    consoleArguments.length = 0;
    failWith(400, {
      errorCode: "validation_error",
      message: "address is not valid",
      validationErrors: [
        { property: "address", value: "2001:db8::77", constraints: {} }
      ]
    });
    await swapspaceAdapter.createTransaction(createParams);
    const logged = JSON.stringify(consoleArguments);
    assert.ok(logged.includes("address"));
    assert.ok(!logged.includes("2001:db8::77"));
  });

  test("no console output contains the key", async () => {
    consoleArguments.length = 0;
    failWith(401, { errorCode: "api_key_invalid", message: "bad key" });
    await swapspaceAdapter.getOffers(offerParams);
    swapspaceAdapter.clearSwapspaceCache();
    failWith(500, { message: "boom" });
    await swapspaceAdapter.createTransaction(createParams);
    const logged = JSON.stringify(consoleArguments);
    assert.ok(consoleArguments.length > 0);
    assert.ok(!logged.includes(TEST_API_KEY));
  });
});
