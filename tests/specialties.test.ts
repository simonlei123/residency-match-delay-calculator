import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";

const pageSource = readFileSync(new URL("../app/page.tsx", import.meta.url), {
  encoding: "utf8",
});

function localizedAttendingPathIdsFor(locale: "hi" | "ur") {
  const localizedPathsBlock = pageSource.match(
    /const LOCALIZED_ATTENDING_PATHS[\s\S]*?const TRADITIONAL_MEDICAL_REPLACEMENTS/,
  )?.[0];
  assert.ok(localizedPathsBlock, "LOCALIZED_ATTENDING_PATHS block exists");

  const localeBlock = localizedPathsBlock.match(
    new RegExp(`\\b${locale}: \\{([\\s\\S]*?)\\n  \\},`),
  )?.[1];
  assert.ok(localeBlock, `${locale} attending-path block exists`);

  return [...localeBlock.matchAll(/(?:"([^"]+)"|([a-z][a-z-]*)):\s*"/g)]
    .map((match) => match[1] ?? match[2])
    .sort();
}

describe("specialty data", () => {
  it("keeps Hindi and Urdu attending-path coverage in parity with every specialty", () => {
    const specialtyIds = [...pageSource.matchAll(/\bid: "([^"]+)"/g)]
      .map((match) => match[1])
      .sort();

    assert.equal(specialtyIds.length, 13);
    assert.deepEqual(localizedAttendingPathIdsFor("hi"), specialtyIds);
    assert.deepEqual(localizedAttendingPathIdsFor("ur"), specialtyIds);
  });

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
    assert.match(pageSource, /Panacea Financial 2025/);
    assert.match(pageSource, /\$530,700/);
    assert.match(pageSource, /median total comp, citing MGMA/);
    assert.match(pageSource, /总薪酬中位数，引用 MGMA/);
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

  it("adds Orthopaedic Surgery with bilingual labels, 5-year training, and conservative high-pay benchmarks", () => {
    assert.match(pageSource, /id: "orthopaedic-surgery"/);
    assert.match(pageSource, /en: "Orthopaedic Surgery"/);
    assert.match(pageSource, /zh: "骨科"/);
    assert.match(pageSource, /id: "orthopaedic-surgery",[\s\S]*?residencyYears: 5/);
    assert.match(pageSource, /ABOS Part I certification eligibility/);
    assert.match(pageSource, /Marit Orthopedic Surgeon salary data/);
    assert.match(pageSource, /\$786,345 average \/ \$730,000 median/);
    assert.match(pageSource, /\$626,975 25th percentile/);
    assert.match(pageSource, /fellowship or subspecialty practice can raise compensation/);
    assert.match(pageSource, /fellowship 或亚专科执业会提高收入/);
  });

  it("adds Plastic Surgery with bilingual labels, 6-year integrated path, and practice-model caveat", () => {
    assert.match(pageSource, /id: "plastic-surgery"/);
    assert.match(pageSource, /en: "Plastic Surgery"/);
    assert.match(pageSource, /zh: "整形外科"/);
    assert.match(pageSource, /id: "plastic-surgery",[\s\S]*?residencyYears: 6/);
    assert.match(pageSource, /ABPS training requirements/);
    assert.match(pageSource, /Marit Plastic Surgeon salary data/);
    assert.match(pageSource, /\$741,841 average \/ \$704,454 median/);
    assert.match(pageSource, /\$489,032 25th percentile/);
    assert.match(pageSource, /cosmetic case mix, ownership, and private-practice economics/);
    assert.match(pageSource, /美容项目组合、诊所所有权和私营执业经济模式/);
  });

  it("adds Urology with bilingual labels, 5-year path, and source-backed compensation", () => {
    assert.match(pageSource, /id: "urology"/);
    assert.match(pageSource, /en: "Urology"/);
    assert.match(pageSource, /zh: "泌尿科"/);
    assert.match(pageSource, /id: "urology",[\s\S]*?residencyYears: 5/);
    assert.match(pageSource, /AMA residency training length table/);
    assert.match(pageSource, /Marit Urologist salary data/);
    assert.match(pageSource, /\$620,000 model benchmark/);
    assert.match(pageSource, /robotics, oncology, stones, infertility, and high-volume procedural practice/);
    assert.match(pageSource, /机器人手术、肿瘤、结石、不孕不育和高量操作型执业/);
  });

  it("adds Radiology with a 5-year path and cross-checked compensation", () => {
    const radiologyBlock = pageSource.match(
      /id: "radiology",[\s\S]*?\n  \},\n  \{\n    id: "orthopaedic-surgery"/,
    )?.[0];
    assert.ok(radiologyBlock);

    assert.match(radiologyBlock, /en: "Radiology"/);
    assert.match(radiologyBlock, /zh: "放射科"/);
    assert.match(radiologyBlock, /residencyYears: 5/);
    assert.match(radiologyBlock, /ABR Diagnostic Radiology certification requirements/);
    assert.match(radiologyBlock, /https:\/\/www\.theabr\.org\/get-certified\/diagnostic-radiology\//);
    assert.match(radiologyBlock, /Marit Radiologist salary data/);
    assert.match(radiologyBlock, /https:\/\/www\.marithealth\.com\/o\/-\/radiologist\/salary/);
    assert.match(radiologyBlock, /attendingRampBasePay: \[450_000, 500_000, 550_000\]/);
    assert.match(radiologyBlock, /\$571,749/);
    assert.match(radiologyBlock, /\$526,000/);
    assert.match(radiologyBlock, /\$695,627 average \/ \$661,833 median/);
    assert.match(radiologyBlock, /294 salaries; \$550,020 25th percentile/);
  });

  it("explains Radiology fellowship uptake in English and Chinese", () => {
    assert.match(pageSource, /fellowship uptake is very high/);
    assert.match(pageSource, /five postgraduate years in this model/);
    assert.match(pageSource, /fellowship 的比例很高/);
    assert.match(pageSource, /1 年临床基础训练加 4 年诊断放射科训练/);
    assert.match(pageSource, /Hicks et al\. 2024 fellowship survey/);
    assert.match(pageSource, /https:\/\/pubmed\.ncbi\.nlm\.nih\.gov\/38302302\//);
  });
});
