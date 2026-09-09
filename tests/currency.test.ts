import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";

import {
  CURRENCIES,
  formatCurrency,
  formatPrimaryCurrency,
  formatSecondaryCurrency,
  formatUsdWan,
} from "../lib/currency.ts";

const readmeSource = readFileSync(new URL("../README.md", import.meta.url), {
  encoding: "utf8",
});
const normalizedReadme = readmeSource.replace(/\s+/g, " ");

describe("formatCurrency", () => {
  it("formats Chinese IM differences in ten-thousands without changing the underlying values", () => {
    const values = [339274, 678548, 1017822, 160615.49, 310024.18, 449010.43, 70000, 0];
    const snapshot = [...values];
    assert.deepEqual(values.map(formatUsdWan), ["33.9", "67.9", "101.8", "16.1", "31", "44.9", "7", "0"]);
    assert.deepEqual(values, snapshot);
    assert.equal(formatUsdWan(24499.999), "2.4");
    assert.equal(formatUsdWan(24500), "2.5");
    assert.equal(formatCurrency(339274, CURRENCIES.CNY), "约人民币 231 万");
  });

  it("keeps USD output identical to the version 4 formatter", () => {
    assert.equal(formatCurrency(14_771_748, CURRENCIES.USD), "$14,771,748");
    assert.equal(formatCurrency(355_123, CURRENCIES.USD), "$355,123");
  });

  it("formats CNY as compact approximate RMB using the fixed 6.8 rate", () => {
    assert.equal(formatCurrency(14_771_748, CURRENCIES.CNY), "约人民币 1.0 亿");
    assert.equal(formatCurrency(355_123, CURRENCIES.CNY), "约人民币 241 万");
  });

  it("formats new local currency modes with local language and scale", () => {
    assert.equal(
      formatCurrency(14_771_748, CURRENCIES.CAD),
      "about CA$21.0 million",
    );
    assert.equal(
      formatCurrency(355_123, CURRENCIES.CAD),
      "about CA$504,275",
    );
    assert.equal(
      formatCurrency(14_771_748, CURRENCIES.PKR),
      "تقریباً 4.1 ارب پاکستانی روپیہ",
    );
    assert.equal(
      formatCurrency(355_123, CURRENCIES.PKR),
      "تقریباً 9.9 کروڑ پاکستانی روپیہ",
    );
    assert.equal(
      formatCurrency(14_771_748, CURRENCIES.TWD),
      "約新臺幣 4.7 億元",
    );
    assert.equal(
      formatCurrency(355_123, CURRENCIES.TWD),
      "約新臺幣 1,126 萬元",
    );
    assert.equal(
      formatCurrency(14_771_748, CURRENCIES.HKD),
      "約港幣 1.2 億元",
    );
    assert.equal(
      formatCurrency(355_123, CURRENCIES.HKD),
      "約港幣 278 萬元",
    );
    assert.equal(
      formatCurrency(14_771_748, CURRENCIES.INR),
      "लगभग ₹140.0 करोड़",
    );
    assert.equal(
      formatCurrency(355_123, CURRENCIES.INR),
      "लगभग ₹3.4 करोड़",
    );
  });

  it("keeps USD as the primary amount and documents every currency mode", () => {
    for (const currency of Object.values(CURRENCIES)) {
      assert.equal(
        formatPrimaryCurrency(14_771_748, currency),
        "$14,771,748",
      );
    }

    assert.match(
      normalizedReadme,
      /Internal Medicine, Family Medicine, Psychiatry, General Surgery, Anesthesiology, Radiology, Orthopaedic Surgery, Plastic Surgery, Urology, Dermatology, Pathology, Obstetrics & Gynecology, and Pediatrics/,
    );
    assert.match(readmeSource, /USD primary/);
    assert.match(readmeSource, /CNY, CAD, PKR, TWD, HKD, and INR/);
    assert.match(readmeSource, /RMB 6\.8/);
    assert.match(readmeSource, /CA\$1\.42/);
    assert.match(readmeSource, /₨278\.5/);
    assert.match(readmeSource, /NT\$31\.7/);
    assert.match(readmeSource, /HK\$7\.84/);
    assert.match(readmeSource, /₹94\.8/);
    assert.match(readmeSource, /Each non-USD currency also switches the interface language/);
    assert.match(readmeSource, /ExchangeRate-API USD reference rates/);
    assert.doesNotMatch(readmeSource, /CFETS USD\/CNY reference rate context/);
  });

  it("only hides secondary copy in USD mode", () => {
    assert.equal(formatSecondaryCurrency(14_771_748, CURRENCIES.USD), null);
    assert.equal(
      formatSecondaryCurrency(14_771_748, CURRENCIES.CNY),
      "约人民币 1.0 亿",
    );
    assert.equal(
      formatSecondaryCurrency(14_771_748, CURRENCIES.CAD),
      "about CA$21.0 million",
    );
    assert.equal(
      formatSecondaryCurrency(14_771_748, CURRENCIES.PKR),
      "تقریباً 4.1 ارب پاکستانی روپیہ",
    );
    assert.equal(
      formatSecondaryCurrency(14_771_748, CURRENCIES.TWD),
      "約新臺幣 4.7 億元",
    );
    assert.equal(
      formatSecondaryCurrency(14_771_748, CURRENCIES.HKD),
      "約港幣 1.2 億元",
    );
    assert.equal(
      formatSecondaryCurrency(14_771_748, CURRENCIES.INR),
      "लगभग ₹140.0 करोड़",
    );
  });
});
