"use client";

import { useState } from "react";
import { AnimatedCurrency } from "@/components/AnimatedCurrency";
import { COPY, type InterfaceLocale } from "@/lib/copy";
import { CURRENCIES, formatSecondaryCurrency, formatUsd, type CurrencyCode } from "@/lib/currency";
import { CALCULATOR_COPY, fillTemplate, localizedSpecialty, type CalculatorCopy } from "@/lib/calculator-content";
import { calculatorUnit, formatCalculatorAmount, formatCalculatorNumber, HTML_LANGUAGES, usesWan } from "@/lib/calculator-format";
import { RETIREMENT_AGE, RESIDENT_BASE_PAY, type Scenario } from "@/lib/model";
import { buildRothScenarios, rothContributionForAge, ROTH_REAL_RETURN } from "@/lib/roth401k";
import type { Specialty } from "@/lib/specialties";

type Props = {
  specialty: Specialty;
  specialties: readonly Specialty[];
  locale: InterfaceLocale;
  currencyCode: CurrencyCode;
  birthYear: string;
  matchYear: string;
  birthYears: number[];
  matchYears: number[];
  scenarios: Scenario[];
  generated: boolean;
  valid: boolean;
  onCalculate: () => void;
  onSpecialtyChange: (value: string) => void;
  onBirthYearChange: (value: string) => void;
  onMatchYearChange: (value: string) => void;
  onCurrencyChange: (value: CurrencyCode) => void;
};

const fieldClass = "min-w-0 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-950 outline-none focus:border-[#1b6f83] focus:ring-2 focus:ring-[#1b6f83]/20";
const sourceClass = "font-medium text-[#0f6578] underline underline-offset-4";

export function MatchDelayCalculator({
  specialty, specialties, locale, currencyCode, birthYear, matchYear, birthYears, matchYears,
  scenarios, generated, valid, onCalculate, onSpecialtyChange, onBirthYearChange,
  onMatchYearChange, onCurrencyChange,
}: Props) {
  const [animationRun, setAnimationRun] = useState(0);
  const copy = COPY[locale];
  const text = CALCULATOR_COPY[locale];
  const t = (key: keyof CalculatorCopy, values: Record<string, string | number>) => fillTemplate(text[key], values);
  const currency = CURRENCIES[currencyCode];
  const specialtyText = localizedSpecialty(specialty, locale);
  const rothScenarios = buildRothScenarios(scenarios, Number(birthYear));
  const baseline = scenarios[0];
  const delayed = scenarios[1];
  const rothBaseline = rothScenarios[0];
  const rothDelayed = rothScenarios[1];
  if (!baseline || !delayed || !rothBaseline || !rothDelayed) return null;

  const oneAttendingYearLost = baseline.residentYears === specialty.residencyYears
    && delayed.residentYears === specialty.residencyYears
    && baseline.attendingYears - delayed.attendingYears === 1;
  const shortRothScenarios = rothScenarios.filter((s) => s.contributionYears > 0 && !s.meetsFiveTaxYears);
  const clippedTraining = scenarios.filter((s) => s.residentYears < specialty.residencyYears);
  const numberFormat = (value: number) => formatCalculatorNumber(value, locale);
  const fullFormat = (value: number) => formatCalculatorAmount(value, locale);
  const secondaryFormat = (value: number) => {
    const formatted = formatSecondaryCurrency(value, currency) ?? "";
    return currencyCode === "CNY" ? formatted.replace("约人民币 ", "约人民币 ¥") : formatted;
  };
  const amount = (value: number, format = numberFormat) => generated
    ? <AnimatedCurrency key={animationRun} value={value} format={format} /> : "—";
  const secondary = (value: number) => currencyCode === "USD" ? null : <bdi>{amount(value, secondaryFormat)}</bdi>;
  const heroMoney = (value: number, testId: string) => (
    <bdi dir="ltr" title={generated ? formatUsd(value) : undefined} data-testid={testId} className="tabular-nums">
      {generated ? <><AnimatedCurrency key={animationRun} value={value} format={numberFormat} prefix="$" />{usesWan(locale) ? <span className="ms-1 text-sm font-medium sm:text-base">{calculatorUnit(locale)}</span> : null}</> : "—"}
    </bdi>
  );

  return (
    <main lang={HTML_LANGUAGES[locale]} dir={locale === "ur" ? "rtl" : "ltr"} className="min-h-screen bg-[#f7f9fb] text-slate-950" data-testid="calculator">
      <div className="mx-auto max-w-5xl space-y-5 px-4 py-5 sm:space-y-6 sm:px-8 sm:py-7">
        <header className="border-b border-slate-200 pb-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <h1 className="min-w-0 text-3xl font-semibold tracking-normal text-slate-950 sm:text-4xl">{copy.title}</h1>
            <label className="shrink-0 self-start text-xs text-slate-600">
              <span className="mb-1 block">{text.selectorLabel}</span>
              <select aria-label={text.selectorLabel} data-testid="currency-select" className="max-w-48 rounded-md border border-slate-200 bg-white px-2 py-1.5 text-xs outline-none focus:ring-2 focus:ring-[#1b6f83]/20" value={currencyCode} onChange={(event) => onCurrencyChange(event.target.value as CurrencyCode)}>
                {Object.values(CURRENCIES).map((option, index) => <option key={option.code} value={option.code}>{copy.currencyLabels[index]}</option>)}
              </select>
            </label>
          </div>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-600">{copy.subtitle}</p>
        </header>

        <section aria-label={text.inputsAria} className="grid gap-2.5 rounded-xl border border-slate-200 bg-white p-3 sm:grid-cols-3 sm:gap-x-5 sm:p-4 lg:grid-cols-[1fr_1fr_1fr_auto]" data-testid="inputs">
          <label className="min-w-0 sm:block">
            <span className="mb-1.5 block text-sm font-medium text-slate-600">{copy.specialty}</span>
            <select data-testid="specialty-select" className={fieldClass} value={specialty.id} onChange={(event) => onSpecialtyChange(event.target.value)}>
              {specialties.map((item) => <option key={item.id} value={item.id}>{localizedSpecialty(item, locale).label}</option>)}
            </select>
          </label>
          <label className="min-w-0 sm:block">
            <span className="mb-1.5 block text-sm font-medium text-slate-600">{copy.birthYear}</span>
            <select data-testid="birth-year-select" className={fieldClass} value={birthYear} onChange={(event) => onBirthYearChange(event.target.value)}>
              {birthYears.map((year) => <option key={year} value={year}>{year}</option>)}
            </select>
          </label>
          <label className="min-w-0 sm:block">
            <span className="mb-1.5 block text-sm font-medium text-slate-600">{copy.earliestMatchYear}</span>
            <select data-testid="match-year-select" className={fieldClass} value={matchYear} onChange={(event) => onMatchYearChange(event.target.value)}>
              {matchYears.map((year) => <option key={year} value={year}>{year}</option>)}
            </select>
          </label>
          <button data-testid="calculate" type="button" disabled={!valid} onClick={() => { onCalculate(); setAnimationRun((run) => run + 1); }} className="rounded-lg bg-[#083d4b] px-7 py-2 text-base font-semibold text-white transition hover:bg-[#0a4a5a] focus:outline-none focus:ring-4 focus:ring-[#1b6f83]/20 disabled:opacity-50 sm:col-span-3 lg:col-span-1 lg:self-end">
            {copy.calculate}
          </button>
          <p className="text-xs leading-5 text-slate-500 sm:col-span-3 lg:col-span-4">{!valid ? copy.invalidState : generated ? copy.generatedState : copy.idleState}</p>
        </section>

        <section aria-labelledby="impact-title" className="overflow-hidden rounded-xl bg-[#083d4b] px-5 py-5 text-white sm:px-7 sm:py-6" data-testid="impact">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-5">
            <h2 id="impact-title" className="text-base font-semibold">{text.impactTitle}</h2>
            <p className="text-xs leading-5 text-cyan-100/85 sm:text-end" data-testid="baseline-totals" title={text.baselineTitle}>
              <span className="sr-only">{text.baselineTitle}: </span>
              <span className="block">{text.totalWages} <bdi dir="ltr" data-testid="baseline-wages">{amount(baseline.totalIncome, fullFormat)}</bdi></span>
              <span className="block">{text.totalRetirement} <bdi dir="ltr" data-testid="baseline-roth">{amount(rothBaseline.retirementBalance, fullFormat)}</bdi></span>
            </p>
          </div>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 sm:gap-8">
            <div className="min-w-0">
              <p className="text-sm text-cyan-100">{text.wageLoss}</p>
              <p className="mt-2 text-4xl font-semibold leading-tight md:text-5xl">{heroMoney(delayed.loss, "wage-loss")}</p>
              {currencyCode !== "USD" ? <p className="mt-1 text-sm text-cyan-100" data-testid="wage-secondary">{secondary(delayed.loss)}</p> : null}
              <p className="mt-2 text-sm text-cyan-100/90">{oneAttendingYearLost ? text.oneYearWage : text.actualYearsWage}</p>
            </div>
            <div className="min-w-0 border-t border-white/15 pt-4 sm:border-s sm:border-t-0 sm:ps-8 sm:pt-0">
              <p className="text-sm text-cyan-100">{text.rothLoss}</p>
              <p className="mt-2 text-4xl font-semibold leading-tight md:text-5xl">{heroMoney(rothDelayed.loss, "roth-loss")}</p>
              {currencyCode !== "USD" ? <p className="mt-1 text-sm text-cyan-100" data-testid="roth-secondary">{secondary(rothDelayed.loss)}</p> : null}
              <p className="mt-2 text-sm text-cyan-100/90">{rothBaseline.contributionYears === 0 ? text.rothNoYears : rothBaseline.contributionYears === 1 ? text.rothOneYear : text.rothExplainer}</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="comparison-title" data-testid="comparison">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 id="comparison-title" className="text-base font-semibold">{text.comparisonTitle}</h2>
            <span className="shrink-0 text-xs text-slate-500">{t("unitLabel", {unit: calculatorUnit(locale)})}</span>
          </div>
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white px-3 sm:px-5">
            <table className="w-full min-w-[300px] table-fixed text-end">
              <caption className="sr-only">{t("comparisonCaption", {unit: calculatorUnit(locale)})}</caption>
              <thead className="text-xs leading-5 text-slate-500 sm:text-sm">
                <tr className="border-b border-slate-200">
                  <th scope="col" className="w-[23%] py-3 pe-2 text-start font-medium">{text.matchYear}</th>
                  <th scope="col" className="w-[15%] py-3 px-1 font-medium">{text.attendingYears}</th>
                  <th scope="col" className="w-[31%] py-3 ps-2 font-medium">{text.wageLoss}</th>
                  <th scope="col" className="w-[31%] py-3 ps-2 font-medium">{text.rothLoss}</th>
                </tr>
              </thead>
              <tbody>
                {scenarios.map((scenario, index) => (
                  <tr key={scenario.delay} className="border-b border-slate-100 last:border-0" data-testid="scenario-row">
                    <th scope="row" className="py-2.5 pe-2 text-start font-normal">
                      <span className="block text-sm font-semibold tabular-nums">{scenario.matchYear}</span>
                      <span className="text-xs text-slate-500">{scenario.delay === 0 ? text.earliest : t("delay", {years: scenario.delay})}</span>
                    </th>
                    <td className="text-sm tabular-nums text-slate-600" data-testid="row-attending-years">{generated ? scenario.attendingYears : "—"}</td>
                    <td className="py-2.5 ps-2" title={generated ? formatUsd(scenario.loss) : undefined}>
                      <bdi dir="ltr" className={`block text-sm font-semibold tabular-nums sm:text-base ${scenario.loss > 0 ? "text-[#a83232]" : "text-slate-500"}`} data-testid="row-wage">{amount(scenario.loss)}</bdi>
                      {generated && scenario.delay > 0 && currencyCode !== "USD" ? <span className="block text-xs text-slate-500" data-testid="row-wage-secondary">{secondary(scenario.loss)}</span> : null}
                    </td>
                    <td className="py-2.5 ps-2" title={generated ? formatUsd(rothScenarios[index].loss) : undefined}>
                      <bdi dir="ltr" className={`block text-sm font-semibold tabular-nums sm:text-base ${rothScenarios[index].loss > 0 ? "text-[#a83232]" : "text-slate-500"}`} data-testid="row-roth">{amount(rothScenarios[index].loss)}</bdi>
                      {generated && scenario.delay > 0 && currencyCode !== "USD" ? <span className="block text-xs text-slate-500" data-testid="row-roth-secondary">{secondary(rothScenarios[index].loss)}</span> : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-3 space-y-1 text-sm leading-6 text-slate-600">
            <p>{text.wageAssumptions}</p>
            <p>{t("rothAssumptions", {realReturn: ROTH_REAL_RETURN * 100})}</p>
            {generated && clippedTraining.length > 0 ? <p className="font-medium text-amber-800" data-testid="training-boundary">{t("clippedTraining", {years: clippedTraining.map((s) => s.matchYear).join(", "), trainingYears: specialty.residencyYears})}</p> : null}
            {generated && shortRothScenarios.length > 0 ? <p className="font-medium text-amber-800" data-testid="roth-qualification">{t("shortRoth", {years: shortRothScenarios.map((s) => s.matchYear).join(", ")})}</p> : null}
          </div>
        </section>

        <aside className="border-s-2 border-[#1b6f83] bg-[#eef5f7] px-4 py-3 text-sm leading-6 text-slate-700"><strong className="font-semibold text-slate-950">{text.costTitle}</strong> {text.costBody}</aside>

        <details className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-slate-600" data-testid="methodology">
          <summary className="cursor-pointer font-semibold text-[#0f6578]">{text.methodToggle}</summary>
          <div className="mt-4 space-y-5">
            <section>
              <h3 className="font-semibold text-slate-950">{text.salaryHeading}</h3>
              <p className="mt-1" data-testid="training-path">{t("pathSummary", {specialty: specialtyText.label, trainingYears: specialty.residencyYears, path: specialtyText.path})}</p>
              <p>{t("salaryFormula", {residentPay: formatUsd(RESIDENT_BASE_PAY), attendingPay: formatUsd(specialty.attendingAnnualPay)})}</p>
              <p>{text.salarySourceIntro} <a className={sourceClass} href={specialty.salarySource.href} target="_blank" rel="noreferrer">{t("salarySourceName", {reportYear: specialty.salarySource.reportYear, specialty: specialtyText.label})}</a> {t("salarySourceNote", {dataYear: specialty.salarySource.dataYear, sourceSpecialty: specialty.salarySource.specialty})} <a className={sourceClass} href={specialty.trainingSource.href} target="_blank" rel="noreferrer" data-testid="training-source">{text.trainingSourceLabel}</a></p>
            </section>
            <section>
              <h3 className="font-semibold text-slate-950">{text.rothHeading}</h3>
              <p className="mt-1">{text.rothBasics}</p>
              <p>{t("rothLimits", {base: formatUsd(rothContributionForAge(49)), standard: formatUsd(rothContributionForAge(50)), higher: formatUsd(rothContributionForAge(60))})}</p>
              <p className="my-2 rounded-md bg-slate-50 p-3 font-medium text-slate-800">{t("rothFormula", {multiplier: 1 + ROTH_REAL_RETURN})}</p>
              <figure className="my-4 rounded-lg border border-slate-200 bg-white p-3 sm:p-4" data-testid="compound-growth-example">
                <figcaption className="font-medium text-slate-900">{text.compoundTitle}</figcaption>
                {/* This supplied chart is a fixed single-deposit illustration, not the scenario's annual-contribution balance. */}
                {/* eslint-disable-next-line @next/next/no-img-element -- Keep the supplied chart as a static asset for both local and GitHub Pages previews. */}
                <img
                  src="./roth-compound-growth.png"
                  alt={text.compoundAlt}
                  width={2064}
                  height={1032}
                  loading="lazy"
                  className="mt-2 block h-auto w-full"
                />
                <p className="mt-2 text-sm leading-6 text-slate-600">{text.compoundNote}</p>
              </figure>
              <p>{text.rothTiming}</p>
              {generated ? <p>{t("rothPrincipal", {principal: formatUsd(rothBaseline.totalContributions), growth: formatUsd(rothBaseline.investmentGrowth)})}</p> : null}
              <p>{text.sourceLabel} <a className={sourceClass} href="https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500" target="_blank" rel="noreferrer">{text.irsLimits}</a>; <a className={sourceClass} href="https://www.irs.gov/retirement-plans/retirement-plans-faqs-on-designated-roth-accounts" target="_blank" rel="noreferrer">{text.irsRules}</a>. {text.rothTax}</p>
            </section>
            <section>
              <h3 className="font-semibold text-slate-950">{text.yearsHeading}</h3>
              <p className="mt-1">{t("yearsRule", {retirementAge: RETIREMENT_AGE, finalYear: baseline.finalWorkingYear, retirementYear: rothBaseline.retirementYear})}</p>
              <p>{text.delayRule}</p><p>{text.waiting}</p>
            </section>
            <section>
              <h3 className="font-semibold text-slate-950">{text.basisHeading}</h3>
              <p className="mt-1">{text.basis}</p>
              <p>{t("returns", {realReturn: ROTH_REAL_RETURN * 100})}</p>
              <p>{text.separate} {currencyCode === "USD" ? text.usdOnly : t("conversion", {rate: currency.exchangeRate, currency: currencyCode})}</p>
            </section>
            <section>
              <h3 className="font-semibold text-slate-950">5. {copy.footerTitle}</h3>
              <p className="mt-1">{copy.footerSummary}</p><p>{text.modelDisclaimer}</p>
            </section>
          </div>
        </details>
        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-4 text-xs text-slate-500">
          <p>{copy.builtBy} <a className="hover:underline" href="https://www.linkedin.com/in/songtaolei/" target="_blank" rel="noreferrer">Simon Lei</a> @ <a className="hover:underline" href="https://residentsmedical.com/" target="_blank" rel="noreferrer">ResidentsMedical</a></p>
          <a className="text-[#0f6578] hover:underline" href="https://docs.google.com/forms/d/e/1FAIpQLSc2Q4hOHymiSMr2WfcSHvTY2JzfSSuxK5V3bq6LeMb7Xx8M7w/viewform?usp=header" target="_blank" rel="noreferrer">{copy.feedback}</a>
        </footer>
        <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">{generated ? t("statusResult", {birthYear, matchYear, wages: fullFormat(delayed.loss), roth: fullFormat(rothDelayed.loss)}) : copy.idleState}</p>
      </div>
    </main>
  );
}
