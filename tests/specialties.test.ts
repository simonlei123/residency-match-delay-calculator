import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { SPECIALTIES } from "../lib/specialties.ts";
import { localizedSpecialty } from "../lib/calculator-content.ts";

// Independently transcribed from the Doximity 2026 Compensation by Specialty table.
const EXPECTED = [
  ["internal-medicine", 3, 339274], ["family-medicine", 3, 325040],
  ["psychiatry", 4, 350786], ["general-surgery", 5, 501003],
  ["anesthesiology", 4, 557131], ["radiology", 5, 609684],
  ["orthopaedic-surgery", 5, 696852], ["plastic-surgery", 6, 625757],
  ["urology", 5, 566740], ["dermatology", 4, 497509],
  ["pathology", 4, 410039], ["obstetrics-gynecology", 4, 420859],
  ["pediatrics", 3, 273665],
];

describe("verified specialty data", () => {
  it("retains all 13 training durations and uses exact 2026 report averages", () => {
    assert.deepEqual(SPECIALTIES.map((s) => [s.id, s.residencyYears, s.attendingAnnualPay]), EXPECTED);
    for (const s of SPECIALTIES) {
      assert.equal(s.salarySource.reportYear, 2026);
      assert.equal(s.salarySource.dataYear, 2025);
      assert.equal(s.salarySource.specialty, s.labels.en);
      assert.equal(s.salarySource.href, "https://www.doximity.com/reports/physician-compensation-report/2026");
      assert.ok(s.labels.zh && s.labels.en && s.trainingSource.href.startsWith("https://"));
    }
  });

  it("provides a localized label and actual attending path for all 13 specialties in every language", () => {
    for (const locale of ["en", "zh", "zhTW", "zhHK", "hi", "ur"] as const) {
      for (const specialty of SPECIALTIES) {
        const content = localizedSpecialty(specialty, locale);
        assert.equal(typeof content.label, "string", `${locale}.${specialty.id}.label`);
        assert.equal(typeof content.path, "string", `${locale}.${specialty.id}.path`);
        assert.ok(content.label.trim().length > 0, `${locale}.${specialty.id}.label`);
        assert.ok(content.path.trim().length > 20, `${locale}.${specialty.id}.path`);
        const expectedScript = locale === "hi" ? /[\u0900-\u097f]/
          : locale === "ur" ? /[\u0600-\u06ff]/
          : locale === "en" ? /[A-Za-z]/ : /[\u3400-\u9fff]/;
        assert.match(content.label, expectedScript, `${locale}.${specialty.id}.label is localized`);
        assert.match(content.path, expectedScript, `${locale}.${specialty.id}.path is localized`);
      }
    }
  });

  it("names the actual integrated, AP/CP, generalist and diagnostic paths", () => {
    const byId = Object.fromEntries(SPECIALTIES.map((s) => [s.id, s]));
    assert.match(byId["internal-medicine"].attendingPaths.en, /general internist/);
    assert.match(byId["radiology"].attendingPaths.en, /one clinical year and four Diagnostic Radiology years/);
    assert.equal(byId["radiology"].salarySource.specialty, "Radiology");
    assert.match(byId["plastic-surgery"].attendingPaths.en, /six-year integrated/);
    assert.match(byId["orthopaedic-surgery"].attendingPaths.en, /general orthopaedic surgeon/);
    assert.match(byId["pathology"].attendingPaths.en, /AP\/CP/);
    assert.match(byId["urology"].attendingPaths.en, /five-year minimum/);
    assert.equal(byId["urology"].trainingSource.href, "https://abu.org/residency-requirements/");
  });

  it("removes obsolete pay models from all shipped source files", () => {
    for (const file of ["app/page.tsx", "lib/model.ts", "lib/specialties.ts", "lib/copy.ts", "lib/calculator-content.ts", "README.md"]) {
      const source = readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
      assert.doesNotMatch(source, /ANNUAL_GROWTH|BASE_YEAR|attendingRampBasePay|compensationForYear|matureAttendingPay|conservative employed-style|Marit|BLS Employment Cost Index/);
    }
  });
});
