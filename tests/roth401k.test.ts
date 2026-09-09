import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { buildScenarios } from "../lib/model.ts";
import { buildRothScenarios, rothContributionForAge } from "../lib/roth401k.ts";
import { SPECIALTIES } from "../lib/specialties.ts";
import { CURRENCIES, convertUsd, formatUsd } from "../lib/currency.ts";

const internist = SPECIALTIES.find((s) => s.id === "internal-medicine")!;
const scenarios = (birth: number, match = 2026) => buildRothScenarios(buildScenarios(match, birth, internist), birth);
const close = (actual: number, expected: number) => assert.ok(Math.abs(actual - expected) < 0.000001, `${actual} != ${expected}`);

describe("Roth 401(k) across all specialties", () => {
  it("reproduces the approved 2000 birth / 2026 IM / age 67 example", () => {
    const results = scenarios(2000);
    assert.deepEqual(results.map((s) => s.contributionYears), [38, 37, 36, 35]);
    assert.deepEqual(results.map((s) => s.firstContributionYear), [2029, 2030, 2031, 2032]);
    assert.deepEqual(results.map((s) => s.finalWorkingYear), [2066, 2066, 2066, 2066]);
    assert.deepEqual(results.map((s) => s.totalContributions), [1080000, 1055500, 1031000, 1006500]);
    const balances = [5050117.904657449, 4694257.833158706, 4363225.208508713, 4055287.883252905];
    const losses = [0, 355860.071498743, 686892.696148736, 994830.021404544];
    results.forEach((s, index) => {
      close(s.retirementBalance, balances[index]);
      close(s.loss, losses[index]);
      close(s.investmentGrowth + s.totalContributions, s.retirementBalance);
      assert.equal(s.meetsFiveTaxYears, true);
      assert.equal(s.retirementYear, 2067);
    });
    assert.deepEqual(results.map((s) => formatUsd(s.loss)), ["$0", "$355,860", "$686,893", "$994,830"]);
    assert.ok(results[2].loss < results[1].loss * 2);
    assert.ok(results[3].loss < results[1].loss * 3);
  });

  it("uses year-end age catch-up thresholds without stacking the two catch-ups", () => {
    assert.deepEqual([29, 49, 50, 59, 60, 63, 64, 66].map(rothContributionForAge),
      [24500, 24500, 32500, 32500, 35750, 35750, 32500, 32500]);
  });

  it("clips to the retirement boundary and does not grow the final contribution", () => {
    const one = scenarios(1963);
    assert.deepEqual(one.map((s) => s.contributionYears), [1, 0, 0, 0]);
    assert.deepEqual(one.map((s) => s.retirementBalance), [32500, 0, 0, 0]);
    assert.deepEqual(one.map((s) => s.loss), [0, 32500, 32500, 32500]);
    close(scenarios(1964)[0].retirementBalance, 32500 * 1.075 + 32500);
    for (const birth of [1958, 1961, 1962]) {
      for (const s of scenarios(birth)) {
        assert.equal(s.contributionYears, 0);
        assert.equal(s.firstContributionYear, null);
        assert.equal(s.totalContributions, 0);
        assert.equal(s.investmentGrowth, 0);
        assert.equal(s.retirementBalance, 0);
        assert.equal(s.loss, 0);
        assert.equal(s.meetsFiveTaxYears, false);
      }
    }
  });

  it("requires five tax years at retirement, including delayed scenarios", () => {
    for (let years = 1; years <= 4; years++) {
      const s = scenarios(1962 + years)[0];
      assert.equal(s.contributionYears, years);
      assert.equal(s.meetsFiveTaxYears, false);
    }
    const five = scenarios(1967);
    assert.deepEqual(five.map((s) => s.contributionYears), [5, 4, 3, 2]);
    assert.deepEqual(five.map((s) => s.meetsFiveTaxYears), [true, false, false, false]);
    close(scenarios(1966)[0].retirementBalance, 149407.42578125);
    close(five[0].retirementBalance, 197150.44755859375);
  });

  it("matches an independent contribution-by-contribution future-value sum across input ranges", () => {
    const yearNow = new Date().getFullYear();
    for (const specialty of SPECIALTIES) {
    for (let birth = yearNow - 65; birth <= yearNow - 18; birth++) {
      for (let match = 2010; match <= 2040; match++) {
        const actual = buildRothScenarios(buildScenarios(match, birth, specialty), birth);
        for (const s of actual) {
          let expectedBalance = 0;
          let expectedPrincipal = 0;
          for (let age = match + s.delay + specialty.residencyYears - birth; age < 67; age++) {
            const contribution = age < 50 ? 24500 : age >= 60 && age <= 63 ? 35750 : 32500;
            expectedPrincipal += contribution;
            expectedBalance += contribution * 1.075 ** (66 - age);
          }
          close(s.retirementBalance, expectedBalance);
          assert.equal(s.totalContributions, expectedPrincipal);
          close(s.loss, actual[0].retirementBalance - expectedBalance);
          assert.ok(s.retirementBalance >= 0 && s.loss >= 0 && s.contributionYears >= 0);
        }
      }
    }
    }
  });

  it("preserves fractional USD internally and converts only for display", () => {
    const s = scenarios(2000)[0];
    assert.notEqual(s.retirementBalance, Math.round(s.retirementBalance));
    close(convertUsd(s.retirementBalance, CURRENCIES.CNY), 34340801.75167065);
    const wageScenarios = buildScenarios(2026, 2000, internist);
    const snapshot = structuredClone(wageScenarios);
    buildRothScenarios(wageScenarios, 2000);
    assert.deepEqual(wageScenarios, snapshot);
  });

  it("accepts an empty scenario list", () => {
    assert.deepEqual(buildRothScenarios([], 2000), []);
  });
});
