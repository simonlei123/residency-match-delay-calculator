import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { buildScenarios, calculateCareer, RESIDENT_BASE_PAY } from "../lib/model.ts";
import { SPECIALTIES } from "../lib/specialties.ts";
import { CURRENCIES, convertUsd, formatPrimaryCurrency, formatUsd } from "../lib/currency.ts";

const internist = SPECIALTIES.find((s) => s.id === "internal-medicine")!;

// Independent annual ledger oracle: assign a stage to each payable calendar
// year, then add pay. This deliberately does not use the production year counts.
function ledger(matchYear: number, birthYear: number, years: number, salary: number) {
  let residentIncome = 0;
  let attendingIncome = 0;
  for (let year = matchYear; year < birthYear + 67; year++) {
    if (year - matchYear < years) residentIncome += 70_000;
    else attendingIncome += salary;
  }
  return { residentIncome, attendingIncome, totalIncome: residentIncome + attendingIncome };
}

describe("Calculation Model 2.0", () => {
  it("matches the required 1990 / 2027 Internal Medicine example exactly", () => {
    const scenarios = buildScenarios(2027, 1990, internist);
    assert.deepEqual(scenarios.map((s) => s.finalWorkingYear), [2056, 2056, 2056, 2056]);
    assert.deepEqual(scenarios.map((s) => s.residentYears), [3, 3, 3, 3]);
    assert.deepEqual(scenarios.map((s) => s.attendingYears), [27, 26, 25, 24]);
    assert.deepEqual(scenarios.map((s) => s.residentIncome), [210000, 210000, 210000, 210000]);
    assert.deepEqual(scenarios.map((s) => s.totalIncome), [9370398, 9031124, 8691850, 8352576]);
    assert.deepEqual(scenarios.map((s) => s.loss), [0, 339274, 678548, 1017822]);
  });

  for (const specialty of SPECIALTIES) {
    it(`${specialty.id}: full training totals and 1/2/3-year delays`, () => {
      for (const scenario of buildScenarios(2027, 1990, specialty)) {
        assert.equal(scenario.residentIncome, specialty.residencyYears * RESIDENT_BASE_PAY);
        assert.equal(scenario.attendingIncome, (30 - specialty.residencyYears - scenario.delay) * specialty.attendingAnnualPay);
        assert.equal(scenario.loss, scenario.delay * specialty.attendingAnnualPay);
      }
    });

    it(`${specialty.id}: same path and career length pay equally in any calendar year`, () => {
      for (const shift of [-17, -1, 1, 13, 60]) {
        const first = calculateCareer(2027, 1990, specialty);
        const shifted = calculateCareer(2027 + shift, 1990 + shift, specialty);
        assert.equal(shifted.residentIncome, first.residentIncome);
        assert.equal(shifted.attendingIncome, first.attendingIncome);
        for (const years of [1, 2, 3, 10, 27]) {
          const career = calculateCareer(2027, 2027 + specialty.residencyYears + years - 67, specialty);
          assert.equal(career.attendingIncome, years * specialty.attendingAnnualPay);
        }
      }
    });

    it(`${specialty.id}: retirement clips training and attending years`, () => {
      // Sweep before Match, inside training, exact completion, and 0-3 attending years.
      for (let available = -3; available <= specialty.residencyYears + 3; available++) {
        const birth = 2027 + available - 67;
        const scenarios = buildScenarios(2027, birth, specialty);
        for (const scenario of scenarios) {
          const expected = ledger(scenario.matchYear, birth, specialty.residencyYears, specialty.attendingAnnualPay);
          assert.equal(scenario.residentIncome, expected.residentIncome);
          assert.equal(scenario.attendingIncome, expected.attendingIncome);
          assert.equal(scenario.totalIncome, expected.totalIncome);
          assert.equal(scenario.loss, scenarios[0].totalIncome - expected.totalIncome);
          assert.ok(scenario.residentYears >= 0 && scenario.attendingYears >= 0);
          assert.ok(scenario.totalIncome >= 0 && scenario.loss >= 0);
        }
      }
    });
  }

  it("counts only remaining resident pay when delay prevents completion", () => {
    assert.deepEqual(buildScenarios(2027, 1963, internist).map((s) => [s.residentYears, s.attendingYears, s.totalIncome, s.loss]), [
      [3, 0, 210000, 0], [2, 0, 140000, 70000], [1, 0, 70000, 140000], [0, 0, 0, 210000],
    ]);
    assert.deepEqual(buildScenarios(2027, 1964, internist).map((s) => s.loss), [0, 339274, 409274, 479274]);
    assert.equal(calculateCareer(2027, 1960, internist).totalIncome, 0);
    assert.equal(calculateCareer(2028, 1960, internist).totalIncome, 0);
  });

  it("matches an independent year-by-year ledger across all current input ranges", () => {
    const year = new Date().getFullYear();
    for (const specialty of SPECIALTIES) {
      for (let birth = year - 65; birth <= year - 18; birth++) {
        for (let match = 2010; match <= 2040; match++) {
          const scenarios = buildScenarios(match, birth, specialty);
          for (const scenario of scenarios) {
            const expected = ledger(scenario.matchYear, birth, specialty.residencyYears, specialty.attendingAnnualPay);
            assert.equal(scenario.totalIncome, expected.totalIncome);
            assert.equal(scenario.loss, scenarios[0].totalIncome - expected.totalIncome);
          }
        }
      }
    }
  });

  it("keeps full precision until display and converts each currency exactly once", () => {
    const fractionalPay = { residencyYears: 3, attendingAnnualPay: 339274.125 };
    const scenario = calculateCareer(2027, 1990, fractionalPay);
    assert.equal(scenario.totalIncome, 9370401.375);
    assert.equal(formatUsd(scenario.totalIncome), "$9,370,401");
    for (const currency of Object.values(CURRENCIES)) {
      for (const specialty of SPECIALTIES) {
        const scenarios = buildScenarios(2027, 1990, specialty);
        for (const entry of scenarios) {
          assert.equal(convertUsd(entry.loss, currency), entry.loss * currency.exchangeRate);
          assert.equal(formatPrimaryCurrency(entry.totalIncome, currency), formatUsd(entry.totalIncome));
        }
      }
      assert.equal(convertUsd(0.125, currency), 0.125 * currency.exchangeRate);
    }
  });
});
