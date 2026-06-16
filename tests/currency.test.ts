import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  CURRENCIES,
  formatCurrency,
  formatPrimaryCurrency,
  formatSecondaryCurrency,
} from "../lib/currency.ts";

describe("formatCurrency", () => {
  it("keeps USD output identical to the version 4 formatter", () => {
    assert.equal(formatCurrency(14_771_748, CURRENCIES.USD), "$14,771,748");
    assert.equal(formatCurrency(355_123, CURRENCIES.USD), "$355,123");
  });

  it("formats CNY as compact approximate RMB using the fixed 6.8 rate", () => {
    assert.equal(formatCurrency(14_771_748, CURRENCIES.CNY), "约人民币 1.0 亿");
    assert.equal(formatCurrency(355_123, CURRENCIES.CNY), "约人民币 241 万");
  });

  it("keeps USD as the primary amount in both currency modes", () => {
    assert.equal(
      formatPrimaryCurrency(14_771_748, CURRENCIES.USD),
      "$14,771,748",
    );
    assert.equal(
      formatPrimaryCurrency(14_771_748, CURRENCIES.CNY),
      "$14,771,748",
    );
  });

  it("only shows approximate RMB as secondary copy in RMB mode", () => {
    assert.equal(formatSecondaryCurrency(14_771_748, CURRENCIES.USD), null);
    assert.equal(
      formatSecondaryCurrency(14_771_748, CURRENCIES.CNY),
      "约人民币 1.0 亿",
    );
  });
});
