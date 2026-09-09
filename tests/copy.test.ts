import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { CURRENCIES } from "../lib/currency.ts";
import { COPY, localeForCurrency, sentenceEndFor } from "../lib/copy.ts";

describe("currency-driven copy", () => {
  it("routes each currency to its local interface language", () => {
    assert.equal(localeForCurrency(CURRENCIES.USD), "en");
    assert.equal(localeForCurrency(CURRENCIES.CAD), "en");
    assert.equal(localeForCurrency(CURRENCIES.CNY), "zh");
    assert.equal(localeForCurrency(CURRENCIES.PKR), "ur");
    assert.equal(localeForCurrency(CURRENCIES.TWD), "zhTW");
    assert.equal(localeForCurrency(CURRENCIES.HKD), "zhHK");
    assert.equal(localeForCurrency(CURRENCIES.INR), "hi");
    assert.equal(COPY.en.title, "Residency Match Delay Income Calculator");
    assert.equal(COPY.zh.title, "住院医 Match 延迟收入计算器");
    assert.equal(COPY.ur.title, "ریزیڈنسی Match تاخیر آمدنی کیلکولیٹر");
    assert.equal(COPY.zhTW.title, "住院醫師 Match 延遲收入計算器");
    assert.equal(COPY.zhHK.title, "住院醫 Match 遲咗收入計算器");
    assert.equal(COPY.hi.title, "रेज़िडेंसी Match देरी आय कैलकुलेटर");
    assert.equal(COPY.ur.calculate, "حساب کریں");
    assert.equal(COPY.zhTW.calculate, "計算");
    assert.equal(COPY.zhHK.calculate, "計數");
    assert.equal(COPY.hi.calculate, "गणना करें");
  });

  it("keeps the currency selector labels local", () => {
    const expectedLabels = [
      "USD",
      "人民币 RMB",
      "Canadian dollar CAD",
      "پاکستانی روپیہ PKR",
      "新臺幣 TWD",
      "港幣 HKD",
      "भारतीय रुपया INR",
    ];

    assert.deepEqual(COPY.en.currencyLabels, expectedLabels);
    assert.deepEqual(COPY.zh.currencyLabels, expectedLabels);
  });

  it("distinguishes earnings from Roth in the educational disclaimer", () => {
    assert.match(COPY.en.footerSummaryDisclaimer, /pre-tax earnings and after-tax-funded Roth/);
    assert.match(COPY.en.footerSummaryDisclaimer, /living expenses/);
    assert.match(COPY.zh.footerSummaryDisclaimer, /税前(收入|工资)/);
    assert.match(COPY.zh.footerSummaryDisclaimer, /Roth/);
    assert.match(COPY.zh.footerSummaryDisclaimer, /生活费/);
  });

  it("localizes Model 2.0, fixed pay, limits, scope and boundary explanations in every language", () => {
    for (const [locale, copy] of Object.entries(COPY)) {
      assert.deepEqual(Object.keys(copy).sort(), Object.keys(COPY.en).sort(), locale);
      assert.match(copy.footerTitle, /2\.0/);
      assert.match(copy.footerSummary, /2\.0/);
      assert.match(copy.salaryScope, /Doximity/);
      assert.match(copy.salaryScope, /2026/);
      assert.match(copy.salaryScope, /2025/);
      assert.match(copy.salaryScope, /fellowship/);
      assert.match(copy.yearCounting, /67/);
      assert.match(copy.residentSalary, /70,000/);
      assert.match(copy.fixedAttendingPay("$339,274"), /\$339,274/);
      assert.match(copy.paidYears(3, 27, 2056), /3.*27.*2056/);
      assert.ok(copy.modelLimitations && copy.modelFormula && copy.incompleteTraining && copy.noAttendingYears);
      assert.notEqual(copy.generatedState, copy.idleState);
    }
    assert.match(COPY.en.modelLimitations, /Neither amount is a discounted net present value/);
    assert.match(COPY.zh.modelLimitations, /不计通胀、年度涨薪或投资收益/);
    assert.match(COPY.zh.footerSummary, /不再模拟前三年的阶梯薪资或每年 3% 的增长/);
    assert.match(COPY.en.modelFormula, /earlier-Match total income − delayed-Match total income/);
  });

  it("only adds a sentence ending when copied path text lacks one", () => {
    assert.equal(sentenceEndFor("group or solo-practice dermatology roles.", "en"), "");
    assert.equal(sentenceEndFor("group or solo-practice dermatology roles", "en"), ".");
    assert.equal(sentenceEndFor("个人诊所等岗位独立执业", "zh"), "。");
    assert.equal(sentenceEndFor("个人诊所等岗位独立执业。", "zh"), "");
  });

  it("uses the attending path argument in Hindi and Urdu scenario summaries", () => {
    const hindiSummary = COPY.hi.scenarioSummary(
      3,
      "Internal Medicine",
      "custom group practice।",
    );
    const urduSummary = COPY.ur.scenarioSummary(
      3,
      "Internal Medicine",
      "custom group practice۔",
    );

    assert.match(hindiSummary, /custom group practice। Fellowship/);
    assert.doesNotMatch(hindiSummary, /custom group practice।।/);
    assert.match(urduSummary, /custom group practice۔ Fellowship/);
    assert.doesNotMatch(urduSummary, /custom group practice۔۔/);
  });
});
