/* global globalThis */
// Swap routing tests for SwapSpace: WS methods, the Swapspace tab's currency
// list, the status method picker and the history mapper. The adapters and the
// history store are stubbed. Run: npm test

import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { readFileSync } from "node:fs";

const adapterStubSource = exchangeName => `
  const reply = method => async params => {
    globalThis.__adapterCalls.push({ exchange: "${exchangeName}", method, params });
    return globalThis.__adapterReplies?.["${exchangeName}"]?.[method]?.(params) ??
      { status: true, method, result: [] };
  };
  export const getCurrenciesFull = reply("getCurrenciesFull");
  export const getExchangeAmount = reply("getExchangeAmount");
  export const getTransactions = reply("getTransactions");
  export const getTransactionStatus = reply("getTransactionStatus");
  export const getOffers = reply("getOffers");
  export const getPartners = reply("getPartners");`;

const STUB_SOURCES = {
  "stub:utils":
    "export const isWithin3Hours = () => true;" +
    "export const toMsEpoch = value => new Date(value).getTime();",
  "stub:config":
    "export const swapExchangeList = { changelly: true, swapspace: true, quickex: true };" +
    'export const getDefaultSwapExchange = () => "changelly";',
  "stub:changelly": adapterStubSource("changelly"),
  "stub:quickex": adapterStubSource("quickex"),
  "stub:swapspace": adapterStubSource("swapspace"),
  "stub:history": `
    export class SwapTxnHistory {
      constructor() { this.dbManager = null; this.updates = []; }
      async migrateSwapHistory() {}
      getPaginatedOrderHistory() {
        return { transactions: globalThis.__historyRows, totalCount: globalThis.__historyRows.length };
      }
      getTotalOrderCount() { return globalThis.__historyRows.length; }
      getTxnExchange() { return globalThis.__txnExchange; }
      updateTransactionDetails(...args) { this.updates.push(args); }
      updateTransactionStatus() {}
    }`
};
const STUBBED_SPECIFIERS = {
  "../../utils.js": "stub:utils",
  "../config/config.js": "stub:config",
  "./changelly_adapter.js": "stub:changelly",
  "./quickex_adapter.js": "stub:quickex",
  "./swapspace_adapter.js": "stub:swapspace",
  "./swap_transaction_history.js": "stub:history"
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

const { Swap } = await import("../src-electron/main-process/modules/swap.js");

const exchangeFixtureS2 = JSON.parse(
  readFileSync(
    new URL("./fixtures/swapspace/exchange-s2.json", import.meta.url)
  )
);

const bdxCurrency = { ticker: "bdx", protocol: "bdx", enabled: true };
const bep20BdxCurrency = { ticker: "bdx", protocol: "bnb", enabled: true };

let sentMessages;
let swap;
beforeEach(() => {
  sentMessages = [];
  globalThis.__adapterCalls = [];
  globalThis.__adapterReplies = {};
  globalThis.__historyRows = [];
  globalThis.__txnExchange = undefined;
  swap = new Swap({
    send: (method, data) => sentMessages.push({ method, data })
  });
});

test("currency_list {exchange:'swapspace'} uses SwapSpace", async () => {
  globalThis.__adapterReplies.swapspace = {
    getCurrenciesFull: () => ({ status: true, result: [bdxCurrency] })
  };
  await swap.handle({
    method: "currency_list",
    data: { exchange: "swapspace" }
  });
  assert.deepEqual(
    sentMessages.map(message => message.method),
    ["set_activeExchange", "set_currencyList"]
  );
  assert.equal(sentMessages[0].data, "swapspace");
  assert.equal(sentMessages[1].data.status, true);
  assert.equal(sentMessages[1].data.exchange_type, "swapspace");
  assert.equal(swap.activeExchange, "swapspace");
});

test("SwapSpace without native BDX shows maintenance", async () => {
  globalThis.__adapterReplies.swapspace = {
    getCurrenciesFull: () => ({ status: true, result: [bep20BdxCurrency] })
  };
  await swap.handle({
    method: "currency_list",
    data: { exchange: "swapspace" }
  });
  assert.equal(sentMessages[1].data.status, false);
  assert.equal(sentMessages[1].data.maintenance, true);
});

test("currency_list {} never picks SwapSpace", async () => {
  globalThis.__adapterReplies.quickex = {
    getCurrenciesFull: () => ({ status: true, result: [bdxCurrency] })
  };
  await swap.handle({ method: "currency_list", data: {} });
  assert.equal(sentMessages[0].data, "quickex");
  assert.ok(
    globalThis.__adapterCalls.every(call => call.exchange !== "swapspace")
  );
});

test("calls follow the active exchange", async () => {
  swap.activeExchange = "swapspace";
  await swap.handle({ method: "exchange_amount", data: { amountFrom: 1 } });
  assert.equal(globalThis.__adapterCalls[0].exchange, "swapspace");
});

test("offer_list and partner_list", async () => {
  globalThis.__adapterReplies.swapspace = {
    getOffers: () => ({ status: true, result: [{ partner: "exolix" }] }),
    getPartners: () => ({
      status: true,
      result: { exolix: { name: "Exolix" } }
    })
  };
  await swap.handle({ method: "offer_list", data: { amountFrom: 10 } });
  await swap.handle({ method: "partner_list", data: {} });
  assert.equal(sentMessages[0].method, "set_swapOffers");
  assert.equal(sentMessages[0].data.exchange_type, "swapspace");
  assert.equal(sentMessages[0].data.result[0].partner, "exolix");
  assert.equal(sentMessages[1].method, "set_swapPartners");
  assert.equal(sentMessages[1].data.result.exolix.name, "Exolix");
});

test("status method: getTransactions only for Changelly", async () => {
  for (const [exchange, expectedMethod] of [
    ["swapspace", "getTransactionStatus"],
    ["quickex", "getTransactionStatus"],
    ["changelly", "getTransactions"]
  ]) {
    globalThis.__adapterCalls = [];
    await swap.handle({
      method: "transaction_status",
      data: { id: "abc", exchange_type: exchange, walletAddress: "bx1" }
    });
    assert.equal(globalThis.__adapterCalls[0].method, expectedMethod);
    assert.equal(globalThis.__adapterCalls[0].exchange, exchange);
  }
});

test("history row for SwapSpace", async () => {
  const rawWithHashes = {
    ...exchangeFixtureS2,
    from: { ...exchangeFixtureS2.from, transactionHash: "0xpayin" },
    to: { ...exchangeFixtureS2.to, transactionHash: "payout-hash" },
    blockExplorerTransactionUrl: {
      from: "",
      to: "https://explorer.beldex.io/tx/payout-hash"
    }
  };
  globalThis.__historyRows = [
    {
      txn_id: "ThmyZ7bHLfMc",
      exchange: "swapspace",
      txn_status: "waiting",
      amount_from: 100,
      amount_to: 610937.29163952,
      created_at: Date.parse("2026-12-16T11:59:52.963Z"),
      raw_response: JSON.stringify(rawWithHashes)
    }
  ];
  await swap.handle({
    method: "transaction_history",
    data: { walletAddress: "bx1" }
  });
  const [row] = sentMessages.find(
    message => message.method === "set_txnHistory"
  ).data;
  assert.equal(row.exchange_type, "swapspace");
  assert.equal(row.partner, "exolix");
  assert.equal(row.payinHash, "0xpayin");
  assert.equal(row.payoutHash, "payout-hash");
  assert.equal(row.payoutHashLink, "https://explorer.beldex.io/tx/payout-hash");
});

test("history row prefers the stored partner column", async () => {
  globalThis.__historyRows = [
    {
      txn_id: "x",
      exchange: "swapspace",
      partner: "kucoin",
      created_at: 1,
      raw_response: JSON.stringify(exchangeFixtureS2)
    }
  ];
  await swap.handle({
    method: "transaction_history",
    data: { walletAddress: "bx1" }
  });
  const [row] = sentMessages.find(
    message => message.method === "set_txnHistory"
  ).data;
  assert.equal(row.partner, "kucoin");
});
