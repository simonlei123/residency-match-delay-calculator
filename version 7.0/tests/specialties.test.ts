import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";

const pageSource = readFileSync(new URL("../app/page.tsx", import.meta.url), {
  encoding: "utf8",
});

describe("specialty data", () => {
  it("adds Dermatology with bilingual labels and source-backed assumptions", () => {
    assert.match(pageSource, /id: "dermatology"/);
    assert.match(pageSource, /en: "Dermatology"/);
    assert.match(pageSource, /zh: "皮肤科"/);
    assert.match(pageSource, /residencyYears: 4/);
    assert.match(pageSource, /American Board of Dermatology/);
    assert.match(pageSource, /Doximity 2025/);
    assert.match(pageSource, /\$508,401/);
    assert.match(pageSource, /Medscape 2025/);
    assert.match(pageSource, /\$454,000/);
    assert.match(pageSource, /MGMA 2025/);
    assert.match(pageSource, /\$530,700/);
    assert.match(pageSource, /Marit Dermatologist salary data/);
  });

  it("explains dermatology clinic ownership upside in English and Chinese", () => {
    assert.match(pageSource, /open or buy a solo practice/);
    assert.match(pageSource, /conservative employed-style/);
    assert.match(pageSource, /自己开设或买入诊所/);
    assert.match(pageSource, /保守的雇佣制/);
  });

  it("adds Pathology with bilingual labels, 4-year AP/CP path, and verifiable benchmarks", () => {
    assert.match(pageSource, /id: "pathology"/);
    assert.match(pageSource, /en: "Pathology"/);
    assert.match(pageSource, /zh: "病理科"/);
    assert.match(pageSource, /American Board of Pathology AP\/CP/);
    assert.match(pageSource, /Marit Pathologist salary data/);
    assert.match(pageSource, /\$373,384/);
    assert.match(pageSource, /\$388,000/);
    assert.match(pageSource, /\$370,000 average/);
  });

  it("explains pathology fellowship majority in English and Chinese", () => {
    assert.match(pageSource, /fellowship uptake is very high/);
    assert.match(pageSource, /95% planned one or more subspecialty fellowships/);
    assert.match(pageSource, /读 fellowship 的比例非常高/);
    assert.match(pageSource, /住院医结束后立即执业/);
  });

  it("adds Obstetrics & Gynecology with bilingual labels and verifiable benchmarks", () => {
    assert.match(pageSource, /id: "obstetrics-gynecology"/);
    assert.match(pageSource, /en: "Obstetrics & Gynecology"/);
    assert.match(pageSource, /zh: "妇产科"/);
    assert.match(pageSource, /ABOG residency eligibility requirements/);
    assert.match(pageSource, /Marit OB-GYN salary data/);
    assert.match(pageSource, /\$389,566/);
    assert.match(pageSource, /\$372,000/);
    assert.match(pageSource, /\$408,272 average/);
  });

  it("adds Pediatrics with a 3-year path and honest low-pay benchmarks", () => {
    assert.match(pageSource, /id: "pediatrics"/);
    assert.match(pageSource, /en: "Pediatrics"/);
    assert.match(pageSource, /zh: "儿科"/);
    assert.match(pageSource, /American Board of Pediatrics admission requirements/);
    assert.match(pageSource, /Marit Pediatrician salary data/);
    assert.match(pageSource, /\$265,230/);
    assert.match(pageSource, /\$263,923 average/);
  });

  it("keeps the bilingual residency-year counts for the new specialties", () => {
    // Pathology and OB-GYN are 4-year paths; Pediatrics is a 3-year path.
    assert.match(pageSource, /id: "pediatrics",[\s\S]*?residencyYears: 3/);
    assert.match(pageSource, /id: "pathology",[\s\S]*?residencyYears: 4/);
    assert.match(pageSource, /id: "obstetrics-gynecology",[\s\S]*?residencyYears: 4/);
  });
});
