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

  it("localizes expanded footer copy for regional currency modes", () => {
    assert.equal(
      COPY.zhTW.footerSummary,
      "本模型採用最保守、最快進入獨立執業的路徑：假設不讀 fellowship，並把 2025 年主治醫師收入輸入值設在全國薪資調查基準的保守位置。",
    );
    assert.equal(
      COPY.zhHK.footerSummary,
      "呢個模型採用最保守、最快可以獨立執業嘅路徑：假設唔讀 fellowship，並將 2025 年主診醫生收入輸入值放喺全國薪酬調查基準入面較保守嘅位置。",
    );
    assert.equal(
      COPY.hi.footerSummary,
      "यह मॉडल practice शुरू करने का सबसे conservative और सबसे तेज़ रास्ता मानता है: कोई fellowship नहीं, और 2025 attending pay inputs को national salary survey benchmarks के conservative स्तर पर रखता है।",
    );
    assert.equal(
      COPY.ur.footerSummary,
      "یہ model practice شروع کرنے کا سب سے conservative اور تیز راستہ مانتا ہے: fellowship شامل نہیں، اور 2025 attending pay inputs کو national salary survey benchmarks کے conservative درجے پر رکھتا ہے۔",
    );
    assert.equal(COPY.zhTW.compensationDefaults, "薪酬預設值");
    assert.equal(COPY.zhHK.compensationDefaults, "薪酬預設值");
    assert.equal(COPY.hi.compensationDefaults, "मुआवज़े की default values");
    assert.equal(COPY.ur.compensationDefaults, "معاوضے کی default values");
    assert.doesNotMatch(COPY.zhTW.footerSummary, /采用|进入|独立执业|薪资/);
    assert.doesNotMatch(COPY.zhHK.footerSummary, /采用|进入|独立执业|薪资/);
    assert.doesNotMatch(
      `${COPY.hi.footerTitle} ${COPY.hi.compensationDefaults}`,
      /Data sources|model assumptions|Compensation defaults/,
    );
    assert.doesNotMatch(
      `${COPY.ur.footerTitle} ${COPY.ur.compensationDefaults}`,
      /model assumptions|Compensation defaults/,
    );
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
