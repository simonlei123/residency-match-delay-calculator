"use client";

import { useState } from "react";

import { AnimatedCurrency } from "@/components/AnimatedCurrency";
import {
  CURRENCIES,
  type CurrencyCode,
  formatPrimaryCurrency,
  formatSecondaryCurrency,
  formatUsd,
  USD_TO_CNY,
} from "@/lib/currency";
import {
  COPY,
  localeForCurrency,
  sentenceEndFor,
  type Locale,
} from "@/lib/copy";

const RETIREMENT_AGE = 67;
const BASE_YEAR = 2025;
const RESIDENT_BASE_PAY = 70_000;
const ANNUAL_GROWTH = 0.03;
const DELAYS = [0, 1, 2, 3] as const;
const BIRTH_YEAR_DEFAULT = 1990;
const BIRTH_YEAR_SPREAD = 20;
const MATCH_YEAR_MIN = 2010;
const MATCH_YEAR_MAX = 2040;

type SourceLink = {
  label: string;
  href: string;
};

type Benchmark = {
  source: string;
  amount: string;
  details?: Partial<Record<Locale, string>>;
  href: string;
};

type Specialty = {
  id: string;
  labels: Record<Locale, string>;
  residencyYears: number;
  attendingPaths: Record<Locale, string>;
  attendingRampBasePay: readonly [number, number, number];
  trainingSource: SourceLink;
  salarySource: SourceLink;
  benchmarks: readonly Benchmark[];
  pathCaveat?: { text: Record<Locale, string>; source: SourceLink };
};

type Scenario = {
  delay: number;
  label: string;
  matchYear: number;
  attendingStartYear: number;
  residentIncome: number;
  attendingIncome: number;
  totalIncome: number;
  loss: number;
};

const SPECIALTIES: readonly Specialty[] = [
  {
    id: "internal-medicine",
    labels: {
      en: "Internal Medicine",
      zh: "内科",
    },
    residencyYears: 3,
    attendingPaths: {
      en: "Independent practice begins as a general internist in outpatient primary care, hospitalist, or hybrid IM roles.",
      zh: "以普通内科医生身份在门诊基础医疗、hospitalist 或混合 IM 岗位独立执业",
    },
    attendingRampBasePay: [260_000, 285_000, 310_000],
    trainingSource: {
      label: "ABIM Internal Medicine requirements",
      href: "https://www.abim.org/certification/policies/internal-medicine-subspecialty-policies/internal-medicine/",
    },
    salarySource: {
      label: "Marit Hospitalist Internal Medicine salary data",
      href: "https://www.marithealth.com/o/-/hospitalist-internal-medicine/salary",
    },
    benchmarks: [
      {
        source: "Doximity 2025",
        amount: "$326,116",
        details: { en: "internal medicine", zh: "内科" },
        href: "https://www.doximity.com/reports/physician-compensation-report/2025",
      },
      {
        source: "Medscape 2025",
        amount: "$294,000",
        details: { en: "office-based internal medicine", zh: "门诊内科" },
        href: "https://www.medscape.com/sites/public/physician-comp/2025",
      },
    ],
  },
  {
    id: "family-medicine",
    labels: {
      en: "Family Medicine",
      zh: "家庭医学",
    },
    residencyYears: 3,
    attendingPaths: {
      en: "Independent practice begins as a family physician in outpatient primary care, urgent care, or hospital-employed primary care roles.",
      zh: "以家庭医生身份在门诊基础医疗、urgent care 或医院雇佣的基础医疗岗位独立执业",
    },
    attendingRampBasePay: [240_000, 265_000, 290_000],
    trainingSource: {
      label: "ABFM Family Medicine residency requirements",
      href: "https://www.theabfm.org/become-certified/initial-training-requirements/",
    },
    salarySource: {
      label: "Marit Family Medicine Physician salary data",
      href: "https://www.marithealth.com/o/-/family-medicine-physician/salary",
    },
    benchmarks: [
      {
        source: "Medscape 2025",
        amount: "$298,000",
        details: { en: "primary care", zh: "基础医疗" },
        href: "https://www.medscape.com/sites/public/physician-comp/2025",
      },
      {
        source: "AMGA 2025",
        amount: "$329,780",
        details: { en: "primary care median", zh: "基础医疗中位数" },
        href: "https://www.amga.org/about-amga/newsroom/press-releases/2025/june/new-amga-survey-notes-significant-gains-in-physician-compensation",
      },
    ],
  },
  {
    id: "psychiatry",
    labels: {
      en: "Psychiatry",
      zh: "精神科",
    },
    residencyYears: 4,
    attendingPaths: {
      en: "Independent practice begins as a psychiatrist in outpatient, inpatient, telepsychiatry, or mixed clinical roles.",
      zh: "以精神科医生身份在门诊、住院、远程精神科或混合临床岗位独立执业",
    },
    attendingRampBasePay: [270_000, 300_000, 330_000],
    trainingSource: {
      label: "ABPN Psychiatry certification requirements",
      href: "https://abpn.org/become-certified/taking-a-specialty-exam/psychiatry/",
    },
    salarySource: {
      label: "Marit Psychiatrist salary data",
      href: "https://www.marithealth.com/o/-/psychiatrist/salary",
    },
    benchmarks: [
      {
        source: "Medscape 2025",
        amount: "$291,000–$360,000",
        details: { en: "reported range", zh: "报告区间" },
        href: "https://www.medscape.com/sites/public/physician-comp/2025",
      },
    ],
  },
  {
    id: "general-surgery",
    labels: {
      en: "General Surgery",
      zh: "普通外科",
    },
    residencyYears: 5,
    attendingPaths: {
      en: "Independent practice begins as a general surgeon managing broad preoperative, operative, and postoperative care.",
      zh: "以普通外科医生身份独立管理术前、手术和术后照护",
    },
    attendingRampBasePay: [390_000, 430_000, 470_000],
    trainingSource: {
      label: "ABS General Surgery training requirements",
      href: "https://www.absurgery.org/get-certified/general-surgery/training-requirements/",
    },
    salarySource: {
      label: "Marit General Surgeon salary data",
      href: "https://www.marithealth.com/o/-/general-surgeon/salary",
    },
    benchmarks: [
      {
        source: "Doximity 2025",
        amount: "$482,574",
        href: "https://www.doximity.com/reports/physician-compensation-report/2025",
      },
    ],
    pathCaveat: {
      text: {
        en: "About 80-85% of general surgery residents complete an additional fellowship (a later start, often at higher pay). This model uses the fastest route: practicing as a general surgeon immediately after residency.",
        zh: "约 80-85% 的普通外科住院医会继续完成 fellowship（开始执业更晚，但收入通常更高）。本模型采用最快路径：住院医结束后立即作为普通外科医生执业。",
      },
      source: {
        label: "US ROPE Consortium study (PubMed)",
        href: "https://pubmed.ncbi.nlm.nih.gov/36102575/",
      },
    },
  },
  {
    id: "anesthesiology",
    labels: {
      en: "Anesthesiology",
      zh: "麻醉科",
    },
    residencyYears: 4,
    attendingPaths: {
      en: "Independent practice begins as an anesthesiologist in operating room, perioperative, call-based, or hospital-employed anesthesia roles.",
      zh: "以麻醉科医生身份在手术室、围手术期、值班制或医院雇佣麻醉岗位独立执业",
    },
    attendingRampBasePay: [430_000, 480_000, 530_000],
    trainingSource: {
      label: "ABA training program requirements",
      href: "https://www.theaba.org/training-programs/",
    },
    salarySource: {
      label: "Marit Anesthesiologist salary data",
      href: "https://www.marithealth.com/o/-/anesthesiologist/salary",
    },
    benchmarks: [
      {
        source: "Doximity 2025",
        amount: "$523,277",
        href: "https://www.doximity.com/reports/physician-compensation-report/2025",
      },
      {
        source: "MGMA 2025",
        amount: "$548,819",
        details: { en: "median total comp", zh: "总薪酬中位数" },
        href: "https://www.mgma.com/2025-provider-compensation",
      },
    ],
  },
  {
    id: "dermatology",
    labels: {
      en: "Dermatology",
      zh: "皮肤科",
    },
    residencyYears: 4,
    attendingPaths: {
      en: "Independent practice begins as a dermatologist in medical, procedural, cosmetic, group, or solo-practice dermatology roles.",
      zh: "以皮肤科医生身份在医学皮肤科、操作/美容皮肤科、集团诊所或个人诊所等岗位独立执业",
    },
    attendingRampBasePay: [400_000, 440_000, 470_000],
    trainingSource: {
      label: "American Board of Dermatology training pathway",
      href: "https://www.abderm.org/residents-and-fellows/residency-training/dermatology-training-pathway",
    },
    salarySource: {
      label: "Marit Dermatologist salary data",
      href: "https://www.marithealth.com/o/-/dermatologist/salary",
    },
    benchmarks: [
      {
        source: "Doximity 2025",
        amount: "$508,401",
        href: "https://www.doximity.com/reports/physician-compensation-report/2025",
      },
      {
        source: "Medscape 2025",
        amount: "$454,000",
        href: "https://www.medscape.com/slideshow/2025-compensation-dermatologist-6018110",
      },
      {
        source: "MGMA 2025",
        amount: "$530,700",
        details: { en: "median total comp", zh: "总薪酬中位数" },
        href: "https://panaceafinancial.com/resources/what-is-the-average-dermatologist-salary/",
      },
      {
        source: "Marit 2026",
        amount: "$514,652 median / $545,541 average",
        details: {
          en: "live peer-reported salary data",
          zh: "实时同行上报薪资数据",
        },
        href: "https://www.marithealth.com/o/-/dermatologist/salary",
      },
    ],
    pathCaveat: {
      text: {
        en: "Dermatology has unusually high practice-model sensitivity: a physician may open or buy a solo practice, and procedural, cosmetic, ownership, or partnership economics can make actual lifetime returns higher than this conservative employed-style calculation.",
        zh: "皮肤科对执业模式尤其敏感：医生有可能自己开设或买入诊所，操作/美容项目、诊所所有权或合伙分红可能让实际终身回报高于这里保守的雇佣制计算。",
      },
      source: {
        label: "AAD practice-type guide",
        href: "https://www.aad.org/member/career/launch/practice-types",
      },
    },
  },
  {
    id: "pathology",
    labels: {
      en: "Pathology",
      zh: "病理科",
    },
    residencyYears: 4,
    attendingPaths: {
      en: "Independent practice begins as a pathologist signing out anatomic and clinical pathology cases in hospital, reference-laboratory, or group-practice settings.",
      zh: "以病理科医生身份在医院、参考实验室或集团诊所等环境独立执业，签发解剖与临床病理报告",
    },
    attendingRampBasePay: [290_000, 330_000, 370_000],
    trainingSource: {
      label: "American Board of Pathology AP/CP certification requirements",
      href: "https://abpath.org/abp_boi/",
    },
    salarySource: {
      label: "Marit Pathologist salary data",
      href: "https://www.marithealth.com/o/-/pathologist/salary",
    },
    benchmarks: [
      {
        source: "Doximity 2025",
        amount: "$373,384",
        details: { en: "pathology", zh: "病理科" },
        href: "https://www.doximity.com/reports/physician-compensation-report/2025",
      },
      {
        source: "Medscape 2025",
        amount: "$388,000",
        details: { en: "pathologist", zh: "病理科医生" },
        href: "https://www.medscape.com/sites/public/physician-comp/2025",
      },
      {
        source: "Marit 2026",
        amount: "$370,000 average",
        details: {
          en: "live peer-reported salary data",
          zh: "实时同行上报薪资数据",
        },
        href: "https://www.marithealth.com/o/-/pathologist/salary",
      },
    ],
    pathCaveat: {
      text: {
        en: "Although a 4-year AP/CP residency qualifies a pathologist for independent practice, fellowship uptake is very high (in one resident survey about 95% planned one or more subspecialty fellowships), so most train at least one additional year before practicing (a later start, often at higher pay). This model uses the fastest route: practicing immediately after residency.",
        zh: "虽然 4 年 AP/CP 住院医培训即可独立执业，但病理科读 fellowship 的比例非常高（某住院医调查中约 95% 计划读一个或多个亚专科 fellowship），多数人会再多训练至少一年才上岗（开始执业更晚，但收入通常更高）。本模型采用最快路径：住院医结束后立即执业。",
      },
      source: {
        label: "Academic Pathology resident survey (PMC)",
        href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6859677/",
      },
    },
  },
  {
    id: "obstetrics-gynecology",
    labels: {
      en: "Obstetrics & Gynecology",
      zh: "妇产科",
    },
    residencyYears: 4,
    attendingPaths: {
      en: "Independent practice begins as a generalist OB-GYN providing prenatal care, labor and delivery, gynecologic surgery, and routine women's health.",
      zh: "以普通妇产科医生身份独立执业，提供产前检查、分娩接生、妇科手术和常规女性健康照护",
    },
    attendingRampBasePay: [290_000, 320_000, 350_000],
    trainingSource: {
      label: "ABOG residency eligibility requirements",
      href: "https://www.abog.org/get-certified/specialty-certification/step-1-qualifying-exam/eligibility-requirements",
    },
    salarySource: {
      label: "Marit OB-GYN salary data",
      href: "https://www.marithealth.com/o/-/obgyn/salary",
    },
    benchmarks: [
      {
        source: "Doximity 2025",
        amount: "$389,566",
        details: { en: "ob-gyn", zh: "妇产科" },
        href: "https://www.doximity.com/reports/physician-compensation-report/2025",
      },
      {
        source: "Medscape 2025",
        amount: "$372,000",
        details: { en: "ob/gyn", zh: "妇产科" },
        href: "https://www.medscape.com/sites/public/physician-comp/2025",
      },
      {
        source: "Marit 2026",
        amount: "$408,272 average",
        details: {
          en: "live peer-reported salary data",
          zh: "实时同行上报薪资数据",
        },
        href: "https://www.marithealth.com/o/-/obgyn/salary",
      },
    ],
  },
  {
    id: "pediatrics",
    labels: {
      en: "Pediatrics",
      zh: "儿科",
    },
    residencyYears: 3,
    attendingPaths: {
      en: "Independent practice begins as a general pediatrician in outpatient primary care for children, in clinic, group-practice, or hospital-employed roles.",
      zh: "以普通儿科医生身份在儿童门诊基础医疗、诊所、集团诊所或医院雇佣岗位独立执业",
    },
    attendingRampBasePay: [200_000, 215_000, 230_000],
    trainingSource: {
      label: "American Board of Pediatrics admission requirements",
      href: "https://www.abp.org/content/admission-requirements",
    },
    salarySource: {
      label: "Marit Pediatrician salary data",
      href: "https://www.marithealth.com/o/-/pediatrician/salary",
    },
    benchmarks: [
      {
        source: "Doximity 2025",
        amount: "$265,230",
        details: { en: "general pediatrics", zh: "普通儿科" },
        href: "https://www.doximity.com/reports/physician-compensation-report/2025",
      },
      {
        source: "Medscape 2025",
        amount: "$265,000",
        details: { en: "pediatrics", zh: "儿科" },
        href: "https://www.medscape.com/sites/public/physician-comp/2025",
      },
      {
        source: "Marit 2026",
        amount: "$250,000 median / $263,923 average",
        details: {
          en: "live peer-reported salary data",
          zh: "实时同行上报薪资数据",
        },
        href: "https://www.marithealth.com/o/-/pediatrician/salary",
      },
    ],
  },
] as const;

function compensationForYear(basePay: number, year: number) {
  return basePay * Math.pow(1 + ANNUAL_GROWTH, year - BASE_YEAR);
}

function matchYearOptions() {
  return Array.from(
    { length: MATCH_YEAR_MAX - MATCH_YEAR_MIN + 1 },
    (_, index) => MATCH_YEAR_MIN + index,
  );
}

function birthYearOptions() {
  const start = BIRTH_YEAR_DEFAULT - BIRTH_YEAR_SPREAD;
  return Array.from(
    { length: BIRTH_YEAR_SPREAD * 2 + 1 },
    (_, index) => start + index,
  );
}

function attendingBasePayForYear(
  attendingYearIndex: number,
  attendingRampBasePay: Specialty["attendingRampBasePay"],
) {
  return attendingRampBasePay[
    Math.min(attendingYearIndex, attendingRampBasePay.length - 1)
  ];
}

function buildScenario(
  delay: number,
  earliestMatchYear: number,
  birthYear: number,
  specialty: Specialty,
  baselineTotal = 0,
): Scenario {
  const matchYear = earliestMatchYear + delay;
  const attendingStartYear = matchYear + specialty.residencyYears;
  const finalWorkingYear = birthYear + RETIREMENT_AGE - 1;
  let residentIncome = 0;
  let attendingIncome = 0;

  for (let year = matchYear; year < attendingStartYear; year += 1) {
    if (year <= finalWorkingYear) {
      residentIncome += compensationForYear(RESIDENT_BASE_PAY, year);
    }
  }

  for (let year = attendingStartYear; year <= finalWorkingYear; year += 1) {
    const attendingYearIndex = year - attendingStartYear;
    attendingIncome += compensationForYear(
      attendingBasePayForYear(
        attendingYearIndex,
        specialty.attendingRampBasePay,
      ),
      year,
    );
  }

  const totalIncome = residentIncome + attendingIncome;

  return {
    delay,
    label: delay === 0 ? "Earliest match" : `${delay}-year delay`,
    matchYear,
    attendingStartYear,
    residentIncome,
    attendingIncome,
    totalIncome,
    loss: Math.max(0, baselineTotal - totalIncome),
  };
}

export default function Home() {
  const detectedYear = new Date().getFullYear();
  const [specialtyId, setSpecialtyId] = useState(SPECIALTIES[0].id);
  const [birthYear, setBirthYear] = useState(String(BIRTH_YEAR_DEFAULT));
  const [earliestMatchYear, setEarliestMatchYear] = useState(
    String(detectedYear + 1),
  );
  const [currencyCode, setCurrencyCode] = useState<CurrencyCode>("USD");
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const [generated, setGenerated] = useState(false);

  const selectedCurrency = CURRENCIES[currencyCode];
  const locale = localeForCurrency(selectedCurrency);
  const copy = COPY[locale];
  const selectedSpecialty =
    SPECIALTIES.find((specialty) => specialty.id === specialtyId) ??
    SPECIALTIES[0];
  const selectedSpecialtyLabel = selectedSpecialty.labels[locale];
  const selectedSpecialtyPath = selectedSpecialty.attendingPaths[locale];
  const parsedBirthYear = Number.parseInt(birthYear, 10);
  const parsedMatchYear = Number.parseInt(earliestMatchYear, 10);
  const currentAge =
    Number.isFinite(parsedBirthYear) && parsedBirthYear > 1900
      ? detectedYear - parsedBirthYear
      : null;
  const scenarios =
    Number.isFinite(parsedBirthYear) && Number.isFinite(parsedMatchYear)
      ? (() => {
          const baselineScenario = buildScenario(
            0,
            parsedMatchYear,
            parsedBirthYear,
            selectedSpecialty,
          );

          return DELAYS.map((delay) =>
            buildScenario(
              delay,
              parsedMatchYear,
              parsedBirthYear,
              selectedSpecialty,
              baselineScenario.totalIncome,
            ),
          );
        })()
      : [];

  const baseline = scenarios[0];
  const delayedScenarios = scenarios.slice(1);
  const isValid =
    currentAge !== null &&
    currentAge >= 18 &&
    currentAge <= 65 &&
    parsedMatchYear >= MATCH_YEAR_MIN &&
    parsedMatchYear <= MATCH_YEAR_MAX;
  const hasGeneratedValidResult = generated && isValid;
  const baselineSecondary =
    hasGeneratedValidResult && baseline
      ? formatSecondaryCurrency(baseline.totalIncome, selectedCurrency)
      : null;
  const matureAttendingPay =
    selectedSpecialty.attendingRampBasePay[
      selectedSpecialty.attendingRampBasePay.length - 1
    ];

  return (
    <main className="min-h-screen bg-[#f7f9fb] text-slate-950">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 py-6 sm:px-8 lg:px-10">
        <header className="relative border-b border-slate-200 pb-5">
          <div className="pr-28 sm:pr-36">
            <p className="text-sm font-semibold text-[#1b6f83]">
              {selectedSpecialtyLabel}
            </p>
            <h1 className="mt-1 text-3xl font-semibold tracking-normal text-slate-950 sm:text-4xl">
              {copy.title}
            </h1>
          </div>
          <div className="absolute right-0 top-0">
            <div
              aria-label={copy.currencyAria}
              className="inline-flex rounded-full border border-slate-300 bg-white p-0.5 text-xs font-semibold shadow-sm"
              role="group"
            >
              {Object.values(CURRENCIES).map((currencyOption, index) => {
                const active = currencyOption.code === currencyCode;

                return (
                  <button
                    type="button"
                    aria-pressed={active}
                    className={`rounded-full px-2.5 py-1 transition sm:px-3 ${
                      active
                        ? "bg-[#083d4b] text-white"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                    }`}
                    key={currencyOption.code}
                    onClick={() => setCurrencyCode(currencyOption.code)}
                  >
                    {copy.currencyLabels[index]}
                  </button>
                );
              })}
            </div>
          </div>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-600">
            {copy.subtitle}
          </p>
        </header>

        <section className="grid gap-6 lg:grid-cols-[380px_1fr]">
          <aside className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-950">
              {copy.inputs}
            </h2>

            <div className="mt-5 space-y-5">
              <label className="block">
                <span className="text-sm font-medium text-slate-700">
                  {copy.specialty}
                </span>
                <select
                  className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-base text-slate-950 outline-none transition focus:border-[#1b6f83] focus:ring-4 focus:ring-[#1b6f83]/10"
                  onChange={(event) => {
                    setSpecialtyId(event.target.value);
                    setGenerated(false);
                  }}
                  value={specialtyId}
                >
                  {SPECIALTIES.map((specialty) => (
                    <option key={specialty.id} value={specialty.id}>
                      {specialty.labels[locale]}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="text-sm font-medium text-slate-700">
                  {copy.birthYear}
                </span>
                <select
                  className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-base text-slate-950 outline-none transition focus:border-[#1b6f83] focus:ring-4 focus:ring-[#1b6f83]/10"
                  onChange={(event) => {
                    setBirthYear(event.target.value);
                    setGenerated(false);
                  }}
                  value={birthYear}
                >
                  {birthYearOptions().map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="text-sm font-medium text-slate-700">
                  {copy.earliestMatchYear}
                </span>
                <select
                  className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-base text-slate-950 outline-none transition focus:border-[#1b6f83] focus:ring-4 focus:ring-[#1b6f83]/10"
                  onChange={(event) => {
                    setEarliestMatchYear(event.target.value);
                    setGenerated(false);
                  }}
                  value={earliestMatchYear}
                >
                  {matchYearOptions().map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <button
              type="button"
              onClick={() => setGenerated(true)}
              disabled={!isValid}
              className="mt-6 w-full rounded-lg bg-[#083d4b] px-4 py-3 text-base font-semibold text-white transition hover:bg-[#0a4a5a] focus:outline-none focus:ring-4 focus:ring-[#1b6f83]/20 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              {copy.calculate}
            </button>
            <p className="mt-3 text-xs leading-5 text-slate-500">
              {!isValid
                ? copy.invalidState
                : generated
                  ? copy.generatedState
                  : copy.idleState}
            </p>

          </aside>

          <section className="flex flex-col gap-6">
            <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
                <div>
                  <p className="text-sm font-semibold text-[#1b6f83]">
                    {copy.earliestScenario}
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold text-slate-950">
                    {copy.matchIn(parsedMatchYear || "-")}
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {copy.scenarioSummary(
                      selectedSpecialty.residencyYears,
                      selectedSpecialtyLabel,
                      selectedSpecialtyPath,
                    )}
                  </p>
                </div>
                <div className="rounded-lg bg-[#083d4b] px-5 py-4 text-white xl:min-w-[230px]">
                  <p className="text-sm font-medium text-cyan-100">
                    {copy.totalPreTax}
                  </p>
                  <p
                    className="mt-2 whitespace-nowrap text-3xl font-semibold leading-tight"
                  >
                    {hasGeneratedValidResult && baseline ? (
                      <AnimatedCurrency
                        value={baseline.totalIncome}
                        format={(value) =>
                          formatPrimaryCurrency(value, selectedCurrency)
                        }
                      />
                    ) : (
                      "-"
                    )}
                  </p>
                  {baselineSecondary ? (
                    <p className="mt-1 text-sm font-medium leading-5 text-cyan-100">
                      ({baselineSecondary})
                    </p>
                  ) : null}
                </div>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {delayedScenarios.map((scenario) => {
                const secondaryLoss =
                  hasGeneratedValidResult
                    ? formatSecondaryCurrency(scenario.loss, selectedCurrency)
                    : null;

                return (
                  <article
                    className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
                    key={scenario.delay}
                  >
                    <p className="text-sm font-semibold text-slate-500">
                      {copy.matchedInstead(scenario.matchYear)}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold text-slate-950">
                      {copy.delayTitle(scenario.delay)}
                    </h3>
                    <p className="mt-4 whitespace-nowrap text-3xl font-semibold leading-tight text-[#a83232]">
                      {hasGeneratedValidResult ? (
                        <AnimatedCurrency
                          value={scenario.loss}
                          format={(value) =>
                            formatPrimaryCurrency(value, selectedCurrency)
                          }
                          prefix="-"
                        />
                      ) : (
                        "-"
                      )}
                    </p>
                    {secondaryLoss ? (
                      <p className="mt-1 text-sm font-medium leading-5 text-[#a83232]/80">
                        ({secondaryLoss})
                      </p>
                    ) : null}
                    <p className="mt-2 text-sm text-slate-600">
                      {copy.estimatedLoss}
                    </p>
                  </article>
                );
              })}
            </div>

          </section>
        </section>

        <footer className="rounded-lg border border-slate-200 bg-white p-5 text-sm leading-6 text-slate-700 shadow-sm">
          <button
            type="button"
            aria-expanded={sourcesOpen}
            onClick={() => setSourcesOpen((open) => !open)}
            className="flex w-full items-center justify-between gap-4 text-left"
          >
            <h2 className="text-lg font-semibold text-slate-950">
              {copy.footerTitle}
            </h2>
            <span className="shrink-0 text-sm font-medium text-[#1b6f83] underline-offset-4 hover:underline">
              {sourcesOpen ? copy.hideDetails : copy.showDetails}
            </span>
          </button>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            {copy.footerSummary}
          </p>
          <p className="mt-3 text-xs leading-5 text-slate-500">
            {copy.footerSummaryDisclaimer}
          </p>
          {sourcesOpen ? (
          <>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <div>
              <h3 className="font-semibold text-slate-950">
                {copy.coreAssumptions}
              </h3>
              <ul className="mt-2 space-y-1">
                <li>
                  {copy.yearRange(selectedSpecialty.residencyYears)}{" "}
                  <a
                    className="text-[#0f6578] underline-offset-4 hover:underline"
                    href={selectedSpecialty.trainingSource.href}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {copy.residencyLink(selectedSpecialtyLabel)}
                  </a>
                  {locale === "zh" ? "。" : "."}
                </li>
                <li>
                  {copy.yearAfter(selectedSpecialty.residencyYears + 1)}
                  {locale === "zh" ? "" : " "}
                  {selectedSpecialtyPath}
                  {sentenceEndFor(selectedSpecialtyPath, locale)}
                  {locale === "zh" ? "" : " "}
                  {copy.noFellowship}
                </li>
                {selectedSpecialty.pathCaveat ? (
                  <li className="text-slate-500">
                    {selectedSpecialty.pathCaveat.text[locale]}{" "}
                    <a
                      className="text-[#0f6578] underline-offset-4 hover:underline"
                      href={selectedSpecialty.pathCaveat.source.href}
                      rel="noreferrer"
                      target="_blank"
                    >
                      ({selectedSpecialty.pathCaveat.source.label})
                    </a>
                  </li>
                ) : null}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-slate-950">
                {copy.compensationDefaults}
              </h3>
              <ul className="mt-2 space-y-1">
                <li>
                  {copy.residentSalary}{" "}
                  <a
                    className="text-[#0f6578] underline-offset-4 hover:underline"
                    href="https://www.ama-assn.org/medical-residents/residency-life/resident-physician-pay-still-rising-growth-trails-inflation"
                    rel="noreferrer"
                    target="_blank"
                  >
                    {copy.aamcAverage}
                  </a>
                  .
                </li>
                <li>
                  {copy.pgyLadder}
                </li>
                <li>
                  {copy.postResidencyIncome(selectedSpecialtyLabel)}{" "}
                  <a
                    className="text-[#0f6578] underline-offset-4 hover:underline"
                    href={selectedSpecialty.salarySource.href}
                    rel="noreferrer"
                    target="_blank"
                  >
                    ({selectedSpecialty.salarySource.label})
                  </a>
                  {copy.attendingRamp(
                    formatUsd(selectedSpecialty.attendingRampBasePay[0]),
                    formatUsd(selectedSpecialty.attendingRampBasePay[1]),
                    formatUsd(matureAttendingPay),
                  )}
                </li>
                <li>
                  {copy.benchmarkConservative(formatUsd(matureAttendingPay))}
                </li>
                <li>
                  {copy.crossChecked}
                  <ul className="mt-1 space-y-0.5 pl-4">
                    {selectedSpecialty.benchmarks.map((benchmark) => (
                      <li key={benchmark.source}>
                        <a
                          className="text-[#0f6578] underline-offset-4 hover:underline"
                          href={benchmark.href}
                          rel="noreferrer"
                          target="_blank"
                        >
                          {benchmark.source}
                        </a>{" "}
                        {benchmark.amount}
                        {benchmark.details?.[locale]
                          ? ` (${benchmark.details[locale]})`
                          : ""}
                      </li>
                    ))}
                  </ul>
                </li>
                <li>
                  {copy.wageContext}{" "}
                  <a
                    className="text-[#0f6578] underline-offset-4 hover:underline"
                    href="https://www.bls.gov/oes/tables.htm"
                    rel="noreferrer"
                    target="_blank"
                  >
                    {copy.blsOews}
                  </a>
                  .
                </li>
                <li>
                  {copy.annualGrowth}{" "}
                  <a
                    className="text-[#0f6578] underline-offset-4 hover:underline"
                    href="https://www.bls.gov/eci/"
                    rel="noreferrer"
                    target="_blank"
                  >
                    {copy.blsEci}
                  </a>{" "}
                  {copy.growthReference}
                </li>
                <li>
                  {copy.currencyDisplay}{" "}
                  {USD_TO_CNY.toFixed(1)}, {copy.roundedFrom}{" "}
                  <a
                    className="text-[#0f6578] underline-offset-4 hover:underline"
                    href="https://www.chinamoney.com.cn/english/hombtbrrthdt/"
                    rel="noreferrer"
                    target="_blank"
                  >
                    {copy.cfetsRate}
                  </a>
                  .
                </li>
                <li>{copy.nominalPreTax}</li>
              </ul>
            </div>
          </div>
          </>
          ) : null}
        </footer>

        <div className="flex flex-col gap-2 border-t border-slate-200 pt-4 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            {copy.builtBy}{" "}
            <a
              className="text-[#0f6578] underline-offset-4 hover:underline"
              href="https://www.linkedin.com/in/songtaolei/"
              rel="noreferrer"
              target="_blank"
            >
              Simon Lei
            </a>{" "}
            @{" "}
            <a
              className="text-[#0f6578] underline-offset-4 hover:underline"
              href="https://residentsmedical.com/"
              rel="noreferrer"
              target="_blank"
            >
              ResidentsMedical
            </a>
          </p>
          <a
            className="text-[#0f6578] underline-offset-4 hover:underline"
            href="https://docs.google.com/forms/d/e/1FAIpQLSc2Q4hOHymiSMr2WfcSHvTY2JzfSSuxK5V3bq6LeMb7Xx8M7w/viewform?usp=header"
            rel="noreferrer"
            target="_blank"
          >
            {copy.feedback}
          </a>
        </div>
      </div>
    </main>
  );
}
