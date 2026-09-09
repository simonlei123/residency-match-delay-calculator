import assert from "node:assert/strict";
import { it } from "node:test";
import { calculatorUnit, formatCalculatorAmount, formatCalculatorNumber, HTML_LANGUAGES } from "../lib/calculator-format.ts";
import { CURRENCIES } from "../lib/currency.ts";
import { localeForCurrency } from "../lib/copy.ts";

it("uses one consistent primary USD scale for each locale and every currency", () => {
  for (const currency of Object.values(CURRENCIES)) {
    const locale = localeForCurrency(currency);
    const chinese = ["zh", "zhTW", "zhHK"].includes(locale);
    assert.equal(formatCalculatorNumber(339274, locale), chinese ? "33.9" : "339,274");
    assert.equal(formatCalculatorNumber(160615.49, locale), chinese ? "16.1" : "160,615");
    assert.equal(calculatorUnit(locale), locale === "zh" ? "万美元" : chinese ? "萬美元" : "USD");
    assert.equal(formatCalculatorAmount(339274, locale), chinese ? `$33.9${calculatorUnit(locale)}` : "$339,274");
    assert.equal(formatCalculatorNumber(0, locale), "0");
    assert.ok(HTML_LANGUAGES[locale]);
  }
});

it("rounds only the displayed number at the chosen scale", () => {
  assert.equal(formatCalculatorNumber(339274.51, "en"), "339,275");
  assert.equal(formatCalculatorNumber(339499.99, "zh"), "33.9");
  assert.equal(formatCalculatorNumber(339500.01, "zh"), "34");
  assert.equal(formatCalculatorNumber(1017822, "zhTW"), "101.8");
});
