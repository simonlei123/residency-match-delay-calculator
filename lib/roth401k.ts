import type { Scenario } from "./model";

export const ROTH_REAL_RETURN = 0.075;
export const ROTH_BASE_CONTRIBUTION = 24_500;
export const ROTH_STANDARD_CATCH_UP = 8_000;
export const ROTH_HIGHER_CATCH_UP = 11_250;

export function rothContributionForAge(ageAtYearEnd: number) {
  const catchUp = ageAtYearEnd >= 60 && ageAtYearEnd <= 63
    ? ROTH_HIGHER_CATCH_UP
    : ageAtYearEnd >= 50 ? ROTH_STANDARD_CATCH_UP : 0;
  return ROTH_BASE_CONTRIBUTION + catchUp;
}

export type RothScenario = {
  delay: number;
  matchYear: number;
  firstContributionYear: number | null;
  finalWorkingYear: number;
  retirementYear: number;
  contributionYears: number;
  totalContributions: number;
  investmentGrowth: number;
  retirementBalance: number;
  meetsFiveTaxYears: boolean;
  loss: number;
};

// Values are in constant 2026 purchasing-power USD. Contributions arrive at
// year end; retirement uses the same exclusive boundary as the wage model.
export function buildRothScenarios(
  careers: readonly Scenario[],
  birthYear: number,
): RothScenario[] {
  const results = careers.map((career) => {
    let retirementBalance = 0;
    let totalContributions = 0;
    let contributionYears = 0;
    for (let year = career.attendingStartYear; year <= career.finalWorkingYear; year++) {
      const contribution = rothContributionForAge(year - birthYear);
      retirementBalance = retirementBalance * (1 + ROTH_REAL_RETURN) + contribution;
      totalContributions += contribution;
      contributionYears++;
    }
    const firstContributionYear = contributionYears > 0 ? career.attendingStartYear : null;
    const retirementYear = career.finalWorkingYear + 1;
    return {
      delay: career.delay,
      matchYear: career.matchYear,
      firstContributionYear,
      finalWorkingYear: career.finalWorkingYear,
      retirementYear,
      contributionYears,
      totalContributions,
      investmentGrowth: retirementBalance - totalContributions,
      retirementBalance,
      meetsFiveTaxYears: firstContributionYear !== null && retirementYear >= firstContributionYear + 5,
    };
  });
  const baselineBalance = results[0]?.retirementBalance ?? 0;
  return results.map((scenario) => ({
    ...scenario,
    loss: baselineBalance - scenario.retirementBalance,
  }));
}
