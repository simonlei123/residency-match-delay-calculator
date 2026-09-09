import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";

import { CALCULATOR_COPY, fillTemplate, localizedSpecialty } from "../lib/calculator-content.ts";
import { COPY, type InterfaceLocale } from "../lib/copy.ts";
import { SPECIALTIES } from "../lib/specialties.ts";

const LOCALES = ["en", "zh", "zhTW", "zhHK", "hi", "ur"] as const satisfies readonly InterfaceLocale[];
const EXPECTED_SPECIALTY_IDS = [
  "internal-medicine", "family-medicine", "psychiatry", "general-surgery", "anesthesiology",
  "radiology", "orthopaedic-surgery", "plastic-surgery", "urology", "dermatology",
  "pathology", "obstetrics-gynecology", "pediatrics",
].sort();

type LocalizedSpecialty = { label: string; path: string };
type LocaleArtifact = {
  copy: Record<string, string>;
  specialties?: Record<string, LocalizedSpecialty>;
};

function readLocale(locale: InterfaceLocale): LocaleArtifact {
  const content = JSON.parse(readFileSync(new URL(`../lib/calculator-locales/${locale}.json`, import.meta.url), "utf8"));
  return locale === "en" || locale === "zh" ? { copy: content } : content;
}

function placeholders(value: string): string[] {
  return [...value.matchAll(/\{([A-Za-z][A-Za-z0-9]*)\}/g)].map((match) => match[1]).sort();
}

describe("global calculator localization contract", () => {
  it("exports exactly all six interface languages without a missing or extra locale", () => {
    assert.deepEqual(Object.keys(CALCULATOR_COPY).sort(), [...LOCALES].sort());
    assert.deepEqual(Object.keys(COPY).sort(), [...LOCALES].sort());
  });

  it("gives every language the full English key set, nonempty prose, and matching placeholder multiplicity", () => {
    const reference = readLocale("en").copy;
    const expectedKeys = Object.keys(reference).sort();
    // These cover the new hero, dynamic boundary notices, Roth formula, and source scope.
    for (const required of ["impactTitle", "baselineTitle", "wageLoss", "rothLoss", "rothFormula", "shortRoth", "clippedTraining", "salarySourceNote", "statusResult"]) {
      assert.ok(required in reference, `English reference contains ${required}`);
    }
    for (const locale of LOCALES) {
      const artifact = readLocale(locale).copy;
      assert.deepEqual(Object.keys(artifact).sort(), expectedKeys, `${locale} JSON key coverage`);
      assert.deepEqual(Object.keys(CALCULATOR_COPY[locale]).sort(), expectedKeys, `${locale} runtime key coverage`);
      assert.deepEqual(CALCULATOR_COPY[locale], artifact, `${locale} runtime uses its complete locale artifact`);
      for (const key of expectedKeys) {
        const value = artifact[key];
        assert.equal(typeof value, "string", `${locale}.${key} is a string`);
        assert.ok(value.trim(), `${locale}.${key} is not blank`);
        assert.deepEqual(placeholders(value), placeholders(reference[key]), `${locale}.${key} placeholder occurrences`);
        const sampleValues = Object.fromEntries(placeholders(reference[key]).map((name) => [name, `VALUE_${name}`]));
        const rendered = fillTemplate(value, sampleValues);
        assert.deepEqual(placeholders(rendered), [], `${locale}.${key} leaves no unresolved placeholders`);
        for (const name of new Set(placeholders(reference[key]))) {
          assert.ok(rendered.includes(`VALUE_${name}`), `${locale}.${key} includes substituted ${name}`);
        }
      }
    }
  });

  it("stores exactly the 13 known specialties and returns the correct locale-specific content", () => {
    assert.deepEqual(SPECIALTIES.map((item) => item.id).sort(), EXPECTED_SPECIALTY_IDS);
    for (const locale of LOCALES) {
      const artifact = readLocale(locale);
      if (locale === "en" || locale === "zh") {
        for (const specialty of SPECIALTIES) {
          assert.deepEqual(localizedSpecialty(specialty, locale), {
            label: specialty.labels[locale],
            path: specialty.attendingPaths[locale],
          }, `${locale}.${specialty.id} preserves the original source path`);
        }
        continue;
      }
      assert.ok(artifact.specialties, `${locale} includes specialty translations`);
      assert.deepEqual(Object.keys(artifact.specialties).sort(), EXPECTED_SPECIALTY_IDS, `${locale} specialty ID coverage`);
      for (const specialty of SPECIALTIES) {
        const entry = artifact.specialties[specialty.id];
        assert.deepEqual(Object.keys(entry).sort(), ["label", "path"], `${locale}.${specialty.id} shape`);
        assert.equal(typeof entry.label, "string");
        assert.equal(typeof entry.path, "string");
        assert.ok(entry.label.trim());
        assert.ok(entry.path.trim());
        assert.deepEqual(localizedSpecialty(specialty, locale), entry, `${locale}.${specialty.id} does not fall back to another language`);
      }
    }
  });

  it("substitutes repeated numeric and currency placeholders without interpreting replacement metacharacters", () => {
    assert.equal(fillTemplate("{years}/{years}; {amount}; {growth}", {
      years: 3, amount: "$339,274", growth: "$& $1 $$",
    }), "3/3; $339,274; $& $1 $$");
  });
});
