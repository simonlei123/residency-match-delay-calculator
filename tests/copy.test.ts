import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { CURRENCIES } from "../lib/currency.ts";
import { COPY, localeForCurrency, sentenceEndFor } from "../lib/copy.ts";

describe("currency-driven copy", () => {
  it("uses English for USD and Simplified Chinese for RMB", () => {
    assert.equal(localeForCurrency(CURRENCIES.USD), "en");
    assert.equal(localeForCurrency(CURRENCIES.CNY), "zh");
    assert.equal(COPY.en.title, "Residency Match Delay Income Calculator");
    assert.equal(COPY.zh.title, "住院医 Match 延迟收入计算器");
  });

  it("keeps the currency switch labels compact", () => {
    assert.deepEqual(COPY.en.currencyLabels, ["USD", "人民币"]);
    assert.deepEqual(COPY.zh.currencyLabels, ["USD", "人民币"]);
  });

  it("keeps the educational disclaimer available in the collapsed footer", () => {
    assert.equal(
      COPY.en.footerSummaryDisclaimer,
      "Educational estimate only. This calculator counts income only. It does not count the economic cost of an additional year before Match (living expenses) or the non-financial costs: continued visa and status uncertainty, another full cycle of exams and applications, and personal and family plans placed on hold.",
    );

    assert.equal(
      COPY.zh.footerSummaryDisclaimer,
      "仅作教育性估算。本计算器只计算收入，不计算 Match 延迟一年的经济成本(生活费)和非经济成本：签证和身份不确定性延续、又一整轮考试与申请、以及个人和家庭计划被推迟。",
    );
  });

  it("only adds a sentence ending when copied path text lacks one", () => {
    assert.equal(sentenceEndFor("group or solo-practice dermatology roles.", "en"), "");
    assert.equal(sentenceEndFor("group or solo-practice dermatology roles", "en"), ".");
    assert.equal(sentenceEndFor("个人诊所等岗位独立执业", "zh"), "。");
    assert.equal(sentenceEndFor("个人诊所等岗位独立执业。", "zh"), "");
  });
});
