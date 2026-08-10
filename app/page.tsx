"use client";

import { useState } from "react";

import { AnimatedCurrency } from "@/components/AnimatedCurrency";
import {
  CURRENCIES,
  CURRENCY_RATE_SUMMARY,
  type CurrencyCode,
  formatPrimaryCurrency,
  formatSecondaryCurrency,
  formatUsd,
} from "@/lib/currency";
import {
  COPY,
  localeForCurrency,
  sentenceEndFor,
  type InterfaceLocale,
  type Locale,
} from "@/lib/copy";

const RETIREMENT_AGE = 67;
const BASE_YEAR = 2025;
const RESIDENT_BASE_PAY = 70_000;
const ANNUAL_GROWTH = 0.03;
const DELAYS = [0, 1, 2, 3] as const;
const MIN_AGE = 18;
const MAX_AGE = 65;
const BIRTH_YEAR_DEFAULT = 1990;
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
    id: "radiology",
    labels: {
      en: "Radiology",
      zh: "放射科",
    },
    residencyYears: 5,
    attendingPaths: {
      en: "Independent practice begins as a general diagnostic radiologist in hospital, outpatient imaging center, teleradiology, group, or private-practice roles.",
      zh: "以普通诊断放射科医生身份在医院、门诊影像中心、远程放射、集团诊所或私营执业岗位独立执业",
    },
    attendingRampBasePay: [450_000, 500_000, 550_000],
    trainingSource: {
      label: "ABR Diagnostic Radiology certification requirements",
      href: "https://www.theabr.org/get-certified/diagnostic-radiology/",
    },
    salarySource: {
      label: "Marit Radiologist salary data",
      href: "https://www.marithealth.com/o/-/radiologist/salary",
    },
    benchmarks: [
      {
        source: "Doximity 2025",
        amount: "$571,749",
        details: {
          en: "general radiology average; interventional radiology is reported separately",
          zh: "普通放射科平均薪酬；介入放射科另行统计",
        },
        href: "https://www.doximity.com/reports/physician-compensation-report/2025",
      },
      {
        source: "Medscape 2025",
        amount: "$526,000",
        details: { en: "radiologist average", zh: "放射科医生平均薪酬" },
        href: "https://www.medscape.com/slideshow/2025-compensation-overview-6018103",
      },
      {
        source: "Marit 2026",
        amount: "$695,627 average / $661,833 median",
        details: {
          en: "294 salaries; $550,020 25th percentile; live peer-reported total compensation as of August 10, 2026",
          zh: "294 份薪资；$550,020 低四分位；截至 2026 年 8 月 10 日的实时同行上报总薪酬",
        },
        href: "https://www.marithealth.com/o/-/radiologist/salary",
      },
    ],
    pathCaveat: {
      text: {
        en: "Diagnostic Radiology is five postgraduate years in this model: one clinical year plus four DR years. Fellowship is not required for the standard general-DR path, but fellowship uptake is very high, so many radiologists start attending practice later. This model uses the fastest route: general diagnostic radiology practice immediately after residency.",
        zh: "本模型中的诊断放射科培训共计 5 个研究生医学教育年度：1 年临床基础训练加 4 年诊断放射科训练。普通诊断放射科路径不要求 fellowship，但实际继续 fellowship 的比例很高，因此很多医生会更晚开始主治工作。本模型采用最快路径：完成住院医培训后立即以普通诊断放射科医生身份执业。",
      },
      source: {
        label: "Hicks et al. 2024 fellowship survey (PubMed)",
        href: "https://pubmed.ncbi.nlm.nih.gov/38302302/",
      },
    },
  },
  {
    id: "orthopaedic-surgery",
    labels: {
      en: "Orthopaedic Surgery",
      zh: "骨科",
    },
    residencyYears: 5,
    attendingPaths: {
      en: "Independent practice begins as an orthopaedic surgeon in general orthopaedics, trauma, sports, joint, spine-adjacent, or group-practice roles.",
      zh: "以骨科医生身份在普通骨科、创伤、运动医学、关节、脊柱相关或集团诊所岗位独立执业",
    },
    attendingRampBasePay: [560_000, 620_000, 680_000],
    trainingSource: {
      label: "ABOS Part I certification eligibility",
      href: "https://www.abos.org/certification/part-i/",
    },
    salarySource: {
      label: "Marit Orthopedic Surgeon salary data",
      href: "https://www.marithealth.com/o/-/orthopedic-surgeon/salary",
    },
    benchmarks: [
      {
        source: "Marit 2026",
        amount: "$786,345 average / $730,000 median",
        details: {
          en: "198 salaries; live peer-reported salary data",
          zh: "198 份薪资；实时同行上报薪资数据",
        },
        href: "https://www.marithealth.com/o/-/orthopedic-surgeon/salary",
      },
      {
        source: "Marit 2026",
        amount: "$626,975 25th percentile",
        details: {
          en: "conservative lower-quartile context",
          zh: "保守低四分位参考",
        },
        href: "https://www.marithealth.com/o/-/orthopedic-surgeon/salary",
      },
    ],
    pathCaveat: {
      text: {
        en: "Orthopaedic Surgery has large subspecialty and practice-ownership spread: fellowship or subspecialty practice can raise compensation, while academic or employed general orthopaedics may sit below the live median. This model uses a conservative employed-style route immediately after residency.",
        zh: "骨科的亚专科和诊所所有权差异很大：fellowship 或亚专科执业会提高收入，而学术或雇佣制普通骨科可能低于实时中位数。本模型采用住院医结束后立即进入雇佣制岗位的保守路径。",
      },
      source: {
        label: "Marit Orthopedic Surgeon salary data",
        href: "https://www.marithealth.com/o/-/orthopedic-surgeon/salary",
      },
    },
  },
  {
    id: "plastic-surgery",
    labels: {
      en: "Plastic Surgery",
      zh: "整形外科",
    },
    residencyYears: 6,
    attendingPaths: {
      en: "Independent practice begins as a plastic surgeon in reconstructive, cosmetic, hand-adjacent, academic, hospital-employed, group, or private-practice roles.",
      zh: "以整形外科医生身份在重建、美容、手外相关、学术、医院雇佣、集团诊所或私营诊所岗位独立执业",
    },
    attendingRampBasePay: [480_000, 560_000, 620_000],
    trainingSource: {
      label: "ABPS training requirements",
      href: "https://www.abplasticsurgery.org/residents/training-requirements/",
    },
    salarySource: {
      label: "Marit Plastic Surgeon salary data",
      href: "https://www.marithealth.com/o/-/plastic-surgeon/salary",
    },
    benchmarks: [
      {
        source: "Marit 2026",
        amount: "$741,841 average / $704,454 median",
        details: {
          en: "74 salaries; live peer-reported salary data",
          zh: "74 份薪资；实时同行上报薪资数据",
        },
        href: "https://www.marithealth.com/o/-/plastic-surgeon/salary",
      },
      {
        source: "Marit 2026",
        amount: "$489,032 25th percentile",
        details: {
          en: "conservative lower-quartile context",
          zh: "保守低四分位参考",
        },
        href: "https://www.marithealth.com/o/-/plastic-surgeon/salary",
      },
    ],
    pathCaveat: {
      text: {
        en: "Plastic Surgery is highly practice-model sensitive: cosmetic case mix, ownership, and private-practice economics can push actual lifetime returns above this conservative employed-style model.",
        zh: "整形外科对执业模式非常敏感：美容项目组合、诊所所有权和私营执业经济模式可能让实际终身回报高于这里保守的雇佣制计算。",
      },
      source: {
        label: "Marit Plastic Surgeon salary data",
        href: "https://www.marithealth.com/o/-/plastic-surgeon/salary",
      },
    },
  },
  {
    id: "urology",
    labels: {
      en: "Urology",
      zh: "泌尿科",
    },
    residencyYears: 5,
    attendingPaths: {
      en: "Independent practice begins as a general urologist in office, endoscopic, hospital-employed, group, or private-practice urology roles.",
      zh: "以普通泌尿科医生身份在门诊、内镜、医院雇佣、集团诊所或私营泌尿科岗位独立执业",
    },
    attendingRampBasePay: [460_000, 520_000, 570_000],
    trainingSource: {
      label: "AMA residency training length table",
      href: "https://www.ama-assn.org/medical-students/specialty-profiles/how-long-residency-training-lasts-specialty",
    },
    salarySource: {
      label: "Marit Urologist salary data",
      href: "https://www.marithealth.com/o/-/urologist/salary",
    },
    benchmarks: [
      {
        source: "Marit 2026",
        amount: "$619,803 average / $600,000 median",
        details: {
          en: "281 salaries; live peer-reported salary data",
          zh: "281 份薪资；实时同行上报薪资数据",
        },
        href: "https://www.marithealth.com/o/-/urologist/salary",
      },
      {
        source: "Model input",
        amount: "$620,000 model benchmark",
        details: {
          en: "rounded from current Marit average",
          zh: "由当前 Marit 平均值四舍五入",
        },
        href: "https://www.marithealth.com/o/-/urologist/salary",
      },
    ],
    pathCaveat: {
      text: {
        en: "Urology compensation varies with robotics, oncology, stones, infertility, and high-volume procedural practice. This model uses the fastest general-urology route and a conservative mature attending input below current live average pay.",
        zh: "泌尿科收入会随机器人手术、肿瘤、结石、不孕不育和高量操作型执业而明显变化。本模型采用最快普通泌尿科路径，成熟主治输入值低于当前实时平均薪资。",
      },
      source: {
        label: "Marit Urologist salary data",
        href: "https://www.marithealth.com/o/-/urologist/salary",
      },
    },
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
        source: "Panacea Financial 2025",
        amount: "$530,700",
        details: {
          en: "median total comp, citing MGMA",
          zh: "总薪酬中位数，引用 MGMA",
        },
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

const LOCALIZED_SPECIALTY_LABELS: Partial<
  Record<InterfaceLocale, Record<string, string>>
> = {
  zhTW: {
    "internal-medicine": "內科",
    "family-medicine": "家庭醫學科",
    psychiatry: "精神醫學科",
    "general-surgery": "一般外科",
    anesthesiology: "麻醉科",
    radiology: "放射診斷科",
    "orthopaedic-surgery": "骨科",
    "plastic-surgery": "整形外科",
    urology: "泌尿科",
    dermatology: "皮膚科",
    pathology: "病理科",
    "obstetrics-gynecology": "婦產科",
    pediatrics: "兒科",
  },
  zhHK: {
    "internal-medicine": "內科",
    "family-medicine": "家庭醫學",
    psychiatry: "精神科",
    "general-surgery": "外科",
    anesthesiology: "麻醉科",
    radiology: "放射科",
    "orthopaedic-surgery": "骨科",
    "plastic-surgery": "整形外科",
    urology: "泌尿外科",
    dermatology: "皮膚科",
    pathology: "病理科",
    "obstetrics-gynecology": "婦產科",
    pediatrics: "兒科",
  },
  hi: {
    "internal-medicine": "आंतरिक चिकित्सा",
    "family-medicine": "पारिवारिक चिकित्सा",
    psychiatry: "मनोचिकित्सा",
    "general-surgery": "सामान्य शल्य चिकित्सा",
    anesthesiology: "एनेस्थीसियोलॉजी",
    radiology: "नैदानिक रेडियोलॉजी",
    "orthopaedic-surgery": "अस्थि रोग",
    "plastic-surgery": "प्लास्टिक सर्जरी",
    urology: "मूत्र रोग",
    dermatology: "त्वचा रोग",
    pathology: "पैथोलॉजी",
    "obstetrics-gynecology": "प्रसूति एवं स्त्री रोग",
    pediatrics: "बाल रोग",
  },
  ur: {
    "internal-medicine": "طب داخلی",
    "family-medicine": "خاندانی طب",
    psychiatry: "نفسیات",
    "general-surgery": "عمومی جراحی",
    anesthesiology: "علم التخدیر",
    radiology: "تشخیصی ریڈیولوجی",
    "orthopaedic-surgery": "ہڈی و جوڑ",
    "plastic-surgery": "پلاسٹک سرجری",
    urology: "امراضِ بول و تناسل",
    dermatology: "امراضِ جلد",
    pathology: "پیتھالوجی",
    "obstetrics-gynecology": "امراضِ نسواں و زچگی",
    pediatrics: "طب اطفال",
  },
};

const LOCALIZED_ATTENDING_PATHS: Partial<
  Record<InterfaceLocale, Record<string, string>>
> = {
  hi: {
    "internal-medicine":
      "आंतरिक चिकित्सा डॉक्टर के रूप में outpatient primary care, hospitalist, या hybrid IM roles में independent practice शुरू होती है",
    "family-medicine":
      "पारिवारिक चिकित्सा डॉक्टर के रूप में outpatient primary care, urgent care, या hospital-employed primary care roles में independent practice शुरू होती है",
    psychiatry:
      "psychiatrist के रूप में outpatient, inpatient, telepsychiatry, या mixed clinical roles में independent practice शुरू होती है",
    "general-surgery":
      "general surgeon के रूप में broad preoperative, operative, और postoperative care manage करते हुए independent practice शुरू होती है",
    anesthesiology:
      "anesthesiologist के रूप में operating room, perioperative, call-based, या hospital-employed anesthesia roles में independent practice शुरू होती है",
    radiology:
      "diagnostic radiologist के रूप में hospital, outpatient imaging center, teleradiology, group, या private-practice roles में independent practice शुरू होती है",
    "orthopaedic-surgery":
      "orthopaedic surgeon के रूप में general orthopaedics, trauma, sports, joint, spine-adjacent, या group-practice roles में independent practice शुरू होती है",
    "plastic-surgery":
      "plastic surgeon के रूप में reconstructive, cosmetic, hand-adjacent, academic, hospital-employed, group, या private-practice roles में independent practice शुरू होती है",
    urology:
      "general urologist के रूप में office, endoscopic, hospital-employed, group, या private-practice urology roles में independent practice शुरू होती है",
    dermatology:
      "dermatologist के रूप में medical, procedural, cosmetic, group, या solo-practice dermatology roles में independent practice शुरू होती है",
    pathology:
      "pathologist के रूप में hospital, reference-laboratory, या group-practice settings में anatomic और clinical pathology cases sign out करते हुए independent practice शुरू होती है",
    "obstetrics-gynecology":
      "generalist OB-GYN के रूप में prenatal care, labor and delivery, gynecologic surgery, और routine women's health provide करते हुए independent practice शुरू होती है",
    pediatrics:
      "general pediatrician के रूप में बच्चों के outpatient primary care, clinic, group-practice, या hospital-employed roles में independent practice शुरू होती है",
  },
  ur: {
    "internal-medicine":
      "طب داخلی ڈاکٹر کے طور پر outpatient primary care، hospitalist، یا hybrid IM roles میں independent practice شروع ہوتی ہے",
    "family-medicine":
      "خاندانی طب ڈاکٹر کے طور پر outpatient primary care، urgent care، یا hospital-employed primary care roles میں independent practice شروع ہوتی ہے",
    psychiatry:
      "psychiatrist کے طور پر outpatient، inpatient، telepsychiatry، یا mixed clinical roles میں independent practice شروع ہوتی ہے",
    "general-surgery":
      "general surgeon کے طور پر broad preoperative، operative، اور postoperative care manage کرتے ہوئے independent practice شروع ہوتی ہے",
    anesthesiology:
      "anesthesiologist کے طور پر operating room، perioperative، call-based، یا hospital-employed anesthesia roles میں independent practice شروع ہوتی ہے",
    radiology:
      "diagnostic radiologist کے طور پر hospital، outpatient imaging center، teleradiology، group، یا private-practice roles میں independent practice شروع ہوتی ہے",
    "orthopaedic-surgery":
      "orthopaedic surgeon کے طور پر general orthopaedics، trauma، sports، joint، spine-adjacent، یا group-practice roles میں independent practice شروع ہوتی ہے",
    "plastic-surgery":
      "plastic surgeon کے طور پر reconstructive، cosmetic، hand-adjacent، academic، hospital-employed، group، یا private-practice roles میں independent practice شروع ہوتی ہے",
    urology:
      "general urologist کے طور پر office، endoscopic، hospital-employed، group، یا private-practice urology roles میں independent practice شروع ہوتی ہے",
    dermatology:
      "dermatologist کے طور پر medical، procedural، cosmetic، group، یا solo-practice dermatology roles میں independent practice شروع ہوتی ہے",
    pathology:
      "pathologist کے طور پر hospital، reference-laboratory، یا group-practice settings میں anatomic اور clinical pathology cases sign out کرتے ہوئے independent practice شروع ہوتی ہے",
    "obstetrics-gynecology":
      "generalist OB-GYN کے طور پر prenatal care، labor and delivery، gynecologic surgery، اور routine women's health provide کرتے ہوئے independent practice شروع ہوتی ہے",
    pediatrics:
      "general pediatrician کے طور پر بچوں کی outpatient primary care، clinic، group-practice، یا hospital-employed roles میں independent practice شروع ہوتی ہے",
  },
};

const TRADITIONAL_MEDICAL_REPLACEMENTS: readonly [string, string][] = [
  ["诊断", "診斷"],
  ["采用", "採用"],
  ["进入", "進入"],
  ["路径", "路徑"],
  ["独立执业", "獨立執業"],
  ["独立管理", "獨立管理"],
  ["执业经济", "執業經濟"],
  ["执业", "執業"],
  ["住院医", "住院醫"],
  ["医生", "醫生"],
  ["医学", "醫學"],
  ["医疗", "醫療"],
  ["门诊", "門診"],
  ["基础", "基礎"],
  ["岗位", "崗位"],
  ["医院", "醫院"],
  ["雇佣", "雇用"],
  ["远程", "遠程"],
  ["临床", "臨床"],
  ["术前", "術前"],
  ["手术", "手術"],
  ["术后", "術後"],
  ["照护", "照護"],
  ["围手术期", "圍手術期"],
  ["普通内科", "普通內科"],
  ["内科", "內科"],
  ["皮肤科", "皮膚科"],
  ["妇产科", "婦產科"],
  ["儿科", "兒科"],
  ["创伤", "創傷"],
  ["运动", "運動"],
  ["关节", "關節"],
  ["相关", "相關"],
  ["集团", "集團"],
  ["诊所", "診所"],
  ["薪资", "薪資"],
  ["实时", "即時"],
  ["同行上报", "同儕上報"],
  ["数据", "資料"],
  ["基准", "基準"],
  ["中位数", "中位數"],
  ["报告区间", "報告區間"],
  ["报告", "報告"],
  ["总薪酬", "總薪酬"],
  ["低四分位", "低四分位"],
  ["参考", "參考"],
  ["当前", "目前"],
  ["四舍五入", "四捨五入"],
  ["亚专科", "次專科"],
  ["所有权", "所有權"],
  ["学术", "學術"],
  ["高于", "高於"],
  ["低于", "低於"],
  ["继续", "繼續"],
  ["开始", "開始"],
  ["结束后", "結束後"],
  ["训练", "訓練"],
  ["培训", "訓練"],
  ["一个", "一個"],
  ["多个", "多個"],
  ["多数人", "多數人"],
  ["上岗", "上崗"],
  ["约", "約"],
  ["作为", "作為"],
  ["差异", "差異"],
  ["私营", "私營"],
  ["项目组合", "項目組合"],
  ["实际", "實際"],
  ["终身", "終身"],
  ["回报", "回報"],
  ["这里", "這裡"],
  ["计算", "計算"],
  ["对", "對"],
  ["让", "讓"],
  ["内镜", "內鏡"],
  ["机器人", "機器人"],
  ["肿瘤", "腫瘤"],
  ["结石", "結石"],
  ["随", "隨"],
  ["明显", "明顯"],
  ["变化", "變化"],
  ["输入", "輸入"],
  ["个人", "個人"],
  ["开设", "開設"],
  ["买入", "買入"],
  ["分红", "分紅"],
  ["实验室", "實驗室"],
  ["环境", "環境"],
  ["签发", "簽發"],
  ["与", "與"],
  ["虽然", "雖然"],
  ["读", "讀"],
  ["调查", "調查"],
  ["计划", "計畫"],
  ["产前", "產前"],
  ["分娩接生", "接生"],
  ["检查", "檢查"],
  ["妇科", "婦科"],
  ["常规", "常規"],
  ["女性", "女性"],
  ["儿童", "兒童"],
  ["币", "幣"],
  ["货", "貨"],
  ["迟", "遲"],
  ["计", "計"],
  ["输", "輸"],
  ["选", "選"],
  ["择", "擇"],
  ["范", "範"],
  ["围", "圍"],
  ["击", "擊"],
  ["岁", "歲"],
  ["税", "稅"],
  ["预", "預"],
  ["损", "損"],
  ["数", "數"],
  ["据", "據"],
  ["总", "總"],
  ["来", "來"],
  ["详", "詳"],
  ["采", "採"],
  ["进", "進"],
  ["独", "獨"],
  ["业", "業"],
  ["径", "徑"],
  ["设", "設"],
  ["国", "國"],
  ["资", "資"],
  ["调", "調"],
  ["仅", "僅"],
  ["经", "經"],
  ["签", "簽"],
  ["证", "證"],
  ["续", "續"],
  ["执", "執"],
  ["轮", "輪"],
  ["试", "試"],
  ["请", "請"],
  ["划", "劃"],
  ["认", "認"],
  ["简", "簡"],
  ["长", "長"],
  ["拟", "擬"],
  ["确", "確"],
  ["结", "結"],
  ["链", "鏈"],
  ["页", "頁"],
  ["实", "實"],
  ["报", "報"],
  ["显", "顯"],
  ["样", "樣"],
  ["变", "變"],
  ["开", "開"],
  ["统", "統"],
  ["为", "為"],
  ["换", "換"],
  ["汇", "匯"],
  ["义", "義"],
  ["额", "額"],
  ["议", "議"],
  ["专", "專"],
  ["区", "區"],
  ["间", "間"],
  ["内", "內"],
  ["医", "醫"],
  ["门", "門"],
  ["诊", "診"],
  ["础", "礎"],
  ["疗", "療"],
  ["岗", "崗"],
  ["佣", "傭"],
  ["远", "遠"],
  ["临", "臨"],
  ["术", "術"],
  ["创", "創"],
  ["伤", "傷"],
  ["运", "運"],
  ["关", "關"],
  ["团", "團"],
  ["亚", "亞"],
  ["权", "權"],
  ["异", "異"],
  ["学", "學"],
  ["于", "於"],
  ["后", "後"],
  ["营", "營"],
  ["镜", "鏡"],
  ["肤", "膚"],
  ["个", "個"],
  ["买", "買"],
  ["项", "項"],
  ["红", "紅"],
  ["终", "終"],
  ["虽", "雖"],
  ["训", "訓"],
  ["会", "會"],
  ["里", "裡"],
  ["际", "際"],
  ["环", "環"],
  ["护", "護"],
  ["发", "發"],
  ["验", "驗"],
  ["机", "機"],
  ["组", "組"],
  ["儿", "兒"],
  ["妇", "婦"],
  ["产", "產"],
  ["检", "檢"],
  ["规", "規"],
];

function traditionalizeMedicalText(text: string) {
  return TRADITIONAL_MEDICAL_REPLACEMENTS.reduce(
    (current, [from, to]) => current.replaceAll(from, to),
    text,
  );
}

function specialtyContentLocaleFor(interfaceLocale: InterfaceLocale): Locale {
  return interfaceLocale === "zh" ||
    interfaceLocale === "zhTW" ||
    interfaceLocale === "zhHK"
    ? "zh"
    : "en";
}

function specialtyLabelFor(
  specialty: Specialty,
  interfaceLocale: InterfaceLocale,
  contentLocale: Locale,
) {
  return (
    LOCALIZED_SPECIALTY_LABELS[interfaceLocale]?.[specialty.id] ??
    specialty.labels[contentLocale]
  );
}

function localizedAttendingPathFor(
  specialty: Specialty,
  interfaceLocale: InterfaceLocale,
  contentLocale: Locale,
) {
  const localized = LOCALIZED_ATTENDING_PATHS[interfaceLocale]?.[specialty.id];
  if (localized) {
    return localized;
  }

  const path = specialty.attendingPaths[contentLocale];
  if (interfaceLocale === "zhTW" || interfaceLocale === "zhHK") {
    return traditionalizeMedicalText(path);
  }

  return path;
}

function localizedPathCaveatFor(
  specialty: Specialty,
  interfaceLocale: InterfaceLocale,
  contentLocale: Locale,
) {
  const caveat = specialty.pathCaveat?.text[contentLocale];
  if (!caveat) {
    return null;
  }

  if (interfaceLocale === "zhTW" || interfaceLocale === "zhHK") {
    return traditionalizeMedicalText(caveat);
  }

  return caveat;
}

function benchmarkDetailFor(
  benchmark: Benchmark,
  interfaceLocale: InterfaceLocale,
  contentLocale: Locale,
) {
  const detail = benchmark.details?.[contentLocale];
  if (!detail) {
    return "";
  }

  if (interfaceLocale === "zhTW" || interfaceLocale === "zhHK") {
    return traditionalizeMedicalText(detail);
  }

  return detail;
}

function htmlLanguageFor(interfaceLocale: InterfaceLocale) {
  switch (interfaceLocale) {
    case "ur":
      return "ur-PK";
    case "hi":
      return "hi-IN";
    case "zhTW":
      return "zh-TW";
    case "zhHK":
      return "zh-HK";
    case "zh":
      return "zh-CN";
    case "en":
      return "en";
  }
}

function compensationForYear(basePay: number, year: number) {
  return basePay * Math.pow(1 + ANNUAL_GROWTH, year - BASE_YEAR);
}

function matchYearOptions() {
  return Array.from(
    { length: MATCH_YEAR_MAX - MATCH_YEAR_MIN + 1 },
    (_, index) => MATCH_YEAR_MIN + index,
  );
}

function birthYearOptions(detectedYear: number) {
  const start = detectedYear - MAX_AGE;
  const end = detectedYear - MIN_AGE;
  return Array.from(
    { length: end - start + 1 },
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
  const interfaceLocale = localeForCurrency(selectedCurrency);
  const specialtyContentLocale = specialtyContentLocaleFor(interfaceLocale);
  const copy = COPY[interfaceLocale];
  const selectedSpecialty =
    SPECIALTIES.find((specialty) => specialty.id === specialtyId) ??
    SPECIALTIES[0];
  const selectedSpecialtyLabel = specialtyLabelFor(
    selectedSpecialty,
    interfaceLocale,
    specialtyContentLocale,
  );
  const selectedSpecialtyPath = localizedAttendingPathFor(
    selectedSpecialty,
    interfaceLocale,
    specialtyContentLocale,
  );
  const selectedSpecialtyPathCaveat = localizedPathCaveatFor(
    selectedSpecialty,
    interfaceLocale,
    specialtyContentLocale,
  );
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
    currentAge >= MIN_AGE &&
    currentAge <= MAX_AGE &&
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
    <main
      className="min-h-screen bg-[#f7f9fb] text-slate-950"
      dir={interfaceLocale === "ur" ? "rtl" : "ltr"}
      lang={htmlLanguageFor(interfaceLocale)}
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 py-6 sm:px-8 lg:px-10">
        <header className="border-b border-slate-200 pb-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <h1 className="text-3xl font-semibold tracking-normal text-slate-950 sm:text-4xl">
                {copy.title}
              </h1>
            </div>
            <div className="w-full sm:w-64">
              <label className="block">
                <span className="text-xs font-semibold uppercase tracking-normal text-slate-500">
                  {copy.currencyAria}
                </span>
                <select
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-950 outline-none transition focus:border-[#1b6f83] focus:ring-4 focus:ring-[#1b6f83]/10"
                  onChange={(event) =>
                    setCurrencyCode(event.target.value as CurrencyCode)
                  }
                  value={currencyCode}
                >
                  {Object.values(CURRENCIES).map((currencyOption, index) => (
                    <option key={currencyOption.code} value={currencyOption.code}>
                      {copy.currencyLabels[index]}
                    </option>
                  ))}
                </select>
              </label>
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
                      {specialtyLabelFor(
                        specialty,
                        interfaceLocale,
                        specialtyContentLocale,
                      )}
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
                  {birthYearOptions(detectedYear).map((year) => (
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
          <h2>
            <button
              type="button"
              aria-expanded={sourcesOpen}
              aria-controls="sources-details"
              onClick={() => setSourcesOpen((open) => !open)}
              className="flex w-full items-center justify-between gap-4 text-left"
            >
              <span className="text-lg font-semibold text-slate-950">
                {copy.footerTitle}
              </span>
              <span className="shrink-0 text-sm font-medium text-[#1b6f83] underline-offset-4 hover:underline">
                {sourcesOpen ? copy.hideDetails : copy.showDetails}
              </span>
            </button>
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            {copy.footerSummary}
          </p>
          <p className="mt-3 text-xs leading-5 text-slate-500">
            {copy.footerSummaryDisclaimer}
          </p>
          {sourcesOpen ? (
          <div id="sources-details" className="mt-4 grid gap-4 lg:grid-cols-2">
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
                  {sentenceEndFor("", interfaceLocale)}
                </li>
                <li>
                  {copy.yearAfter(selectedSpecialty.residencyYears + 1)}
                  {specialtyContentLocale === "zh" ? "" : " "}
                  {selectedSpecialtyPath}
                  {sentenceEndFor(selectedSpecialtyPath, interfaceLocale)}
                  {specialtyContentLocale === "zh" ? "" : " "}
                  {copy.noFellowship}
                </li>
                {selectedSpecialtyPathCaveat && selectedSpecialty.pathCaveat ? (
                  <li className="text-slate-500">
                    {selectedSpecialtyPathCaveat}{" "}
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
                  {sentenceEndFor("", interfaceLocale)}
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
                    {selectedSpecialty.benchmarks.map((benchmark) => {
                      const detail = benchmarkDetailFor(
                        benchmark,
                        interfaceLocale,
                        specialtyContentLocale,
                      );

                      return (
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
                          {detail ? ` (${detail})` : ""}
                        </li>
                      );
                    })}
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
                  {sentenceEndFor("", interfaceLocale)}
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
                  {CURRENCY_RATE_SUMMARY}. {copy.roundedFrom}{" "}
                  <a
                    className="text-[#0f6578] underline-offset-4 hover:underline"
                    href="https://open.er-api.com/v6/latest/USD"
                    rel="noreferrer"
                    target="_blank"
                  >
                    {copy.cfetsRate}
                  </a>
                  {sentenceEndFor("", interfaceLocale)}
                </li>
                <li>{copy.nominalPreTax}</li>
              </ul>
            </div>
          </div>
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
