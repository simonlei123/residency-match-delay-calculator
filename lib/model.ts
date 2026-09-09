import type { Specialty } from "./specialties";

export const RETIREMENT_AGE = 67;
export const RESIDENT_BASE_PAY = 70_000;
export const DELAYS = [0, 1, 2, 3] as const;

export type Scenario = {
  delay: number;
  matchYear: number;
  attendingStartYear: number;
  finalWorkingYear: number;
  residentYears: number;
  attendingYears: number;
  residentIncome: number;
  attendingIncome: number;
  totalIncome: number;
  loss: number;
};

type TrainingPath = Pick<Specialty, "residencyYears" | "attendingAnnualPay">;

// Whole calendar years, including Match year and excluding the year age 67 is
// reached. All math stays in USD; currency conversion/rounding is display-only.
export function calculateCareer(
  matchYear: number,
  birthYear: number,
  specialty: TrainingPath,
) {
  const finalWorkingYear = birthYear + RETIREMENT_AGE - 1;
  const attendingStartYear = matchYear + specialty.residencyYears;
  const availableYears = Math.max(0, finalWorkingYear - matchYear + 1);
  const residentYears = Math.min(specialty.residencyYears, availableYears);
  const attendingYears = Math.max(0, availableYears - specialty.residencyYears);
  const residentIncome = residentYears * RESIDENT_BASE_PAY;
  const attendingIncome = attendingYears * specialty.attendingAnnualPay;

  return {
    matchYear,
    attendingStartYear,
    finalWorkingYear,
    residentYears,
    attendingYears,
    residentIncome,
    attendingIncome,
    totalIncome: residentIncome + attendingIncome,
  };
}

export function buildScenarios(
  earliestMatchYear: number,
  birthYear: number,
  specialty: TrainingPath,
): Scenario[] {
  const baseline = calculateCareer(earliestMatchYear, birthYear, specialty);
  return DELAYS.map((delay) => {
    const career = delay === 0
      ? baseline
      : calculateCareer(earliestMatchYear + delay, birthYear, specialty);
    return { ...career, delay, loss: baseline.totalIncome - career.totalIncome };
  });
}
