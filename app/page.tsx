"use client";

import { useState } from "react";
import { MatchDelayCalculator } from "@/components/MatchDelayCalculator";
import { CURRENCIES, type CurrencyCode } from "@/lib/currency";
import { localeForCurrency } from "@/lib/copy";
import { buildScenarios } from "@/lib/model";
import { SPECIALTIES } from "@/lib/specialties";

const MIN_AGE = 18;
const MAX_AGE = 65;
const BIRTH_YEAR_DEFAULT = 1990;
const MATCH_YEAR_MIN = 2010;
const MATCH_YEAR_MAX = 2040;

function birthYearOptions(detectedYear: number) {
  const start = detectedYear - MAX_AGE;
  const end = detectedYear - MIN_AGE;
  return Array.from({ length: end - start + 1 }, (_, index) => start + index);
}

export default function Home() {
  const detectedYear = new Date().getFullYear();
  const [specialtyId, setSpecialtyId] = useState(SPECIALTIES[0].id);
  const [birthYear, setBirthYear] = useState(String(BIRTH_YEAR_DEFAULT));
  const [earliestMatchYear, setEarliestMatchYear] = useState(String(Math.min(MATCH_YEAR_MAX, Math.max(MATCH_YEAR_MIN, detectedYear + 1))));
  const [currencyCode, setCurrencyCode] = useState<CurrencyCode>("USD");
  const [generated, setGenerated] = useState(false);
  const selectedSpecialty = SPECIALTIES.find((specialty) => specialty.id === specialtyId) ?? SPECIALTIES[0];
  const parsedBirthYear = Number(birthYear);
  const parsedMatchYear = Number(earliestMatchYear);
  const currentAge = detectedYear - parsedBirthYear;
  const isValid = Number.isInteger(parsedBirthYear) && Number.isInteger(parsedMatchYear)
    && currentAge >= MIN_AGE && currentAge <= MAX_AGE
    && parsedMatchYear >= MATCH_YEAR_MIN && parsedMatchYear <= MATCH_YEAR_MAX;
  const scenarios = buildScenarios(parsedMatchYear, parsedBirthYear, selectedSpecialty);

  return <MatchDelayCalculator
    specialty={selectedSpecialty}
    specialties={SPECIALTIES}
    locale={localeForCurrency(CURRENCIES[currencyCode])}
    currencyCode={currencyCode}
    birthYear={birthYear}
    matchYear={earliestMatchYear}
    birthYears={birthYearOptions(detectedYear)}
    matchYears={Array.from({ length: MATCH_YEAR_MAX - MATCH_YEAR_MIN + 1 }, (_, index) => MATCH_YEAR_MIN + index)}
    scenarios={scenarios}
    valid={isValid}
    generated={generated && isValid}
    onCalculate={() => setGenerated(true)}
    onSpecialtyChange={setSpecialtyId}
    onBirthYearChange={setBirthYear}
    onMatchYearChange={setEarliestMatchYear}
    onCurrencyChange={setCurrencyCode}
  />;
}
