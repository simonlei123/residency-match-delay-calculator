import type { CurrencyConfig } from "./currency";

export type Locale = "en" | "zh";

export function localeForCurrency(currency: Pick<CurrencyConfig, "code">): Locale {
  return currency.code === "CNY" ? "zh" : "en";
}

export function sentenceEndFor(text: string, locale: Locale) {
  return /[.!?。！？]$/.test(text.trim()) ? "" : locale === "zh" ? "。" : ".";
}

export const COPY = {
  en: {
    currencyLabels: ["USD", "人民币"],
    currencyAria: "Currency",
    title: "Residency Match Delay Income Calculator",
    subtitle:
      "Compare earliest possible Match timing against 1, 2, and 3 year delays through retirement age 67.",
    inputs: "Inputs",
    specialty: "Specialty",
    birthYear: "Birth year",
    earliestMatchYear: "Earliest possible Match year",
    calculate: "Calculate",
    invalidState: "Choose a birth year and Match year in range to calculate.",
    generatedState: "Change any input to recalculate.",
    idleState: "Press Calculate to reveal the numbers.",
    earliestScenario: "Earliest Match Scenario",
    matchIn: (year: number | string) => `Match in ${year || "-"}`,
    scenarioSummary: (
      years: number,
      specialty: string,
      attendingPath: string,
    ) =>
      `Includes ${years} years of ${specialty} residency, then ${attendingPath.charAt(0).toLowerCase()}${attendingPath.slice(1)} No fellowship is modeled.`,
    totalPreTax: "Total pre-tax income through age 67",
    matchedInstead: (year: number) => `If matched in ${year} instead`,
    delayTitle: (delay: number) => `${delay}-year delay`,
    estimatedLoss: "Estimated loss vs earliest match",
    footerTitle: "Data sources and modeling assumptions",
    showDetails: "Show details ▼",
    hideDetails: "Hide details ▲",
    footerSummary:
      "This model takes the most conservative, fastest route to practice: it assumes no fellowship (independent practice right after residency) and sets 2025 base-year attending pay inputs conservatively against national salary survey benchmarks.",
    footerSummaryDisclaimer:
      "Educational estimate only. This calculator counts income only. It does not count the economic cost of an additional year before Match (living expenses) or the non-financial costs: continued visa and status uncertainty, another full cycle of exams and applications, and personal and family plans placed on hold.",
    coreAssumptions: "Core assumptions",
    yearRange: (years: number) => `Year 1 - ${years}:`,
    residencyLink: (specialty: string) => `${specialty} residency`,
    yearAfter: (year: number) => `Year ${year} +:`,
    noFellowship: "No fellowship is modeled.",
    compensationDefaults: "Compensation defaults",
    residentSalary:
      "Resident salary default: simplified $70,000 2025 baseline, grown at 3% per year. It is close to the",
    aamcAverage: "AAMC 2025 PGY-1 average of $68,166",
    pgyLadder:
      "The resident pay model does not simulate the exact PGY stipend ladder. AAMC 2025 context: PGY-1 $68,166, PGY-2 $70,499, and PGY-3 $73,301.",
    postResidencyIncome: (specialty: string) =>
      `Post-residency ${specialty} income`,
    attendingRamp: (first: string, second: string, mature: string) =>
      `: first attending year ${first}; second attending year ${second}; third attending year and after ${mature} benchmark.`,
    benchmarkConservative: (mature: string) =>
      `The ${mature} benchmark is a conservative model input. The linked Marit page is a live peer-reported salary source, so its displayed average and sample count may change over time.`,
    crossChecked: "Cross-checked against other national surveys:",
    wageContext: "Public national wage context uses",
    blsOews: "BLS OEWS May 2025 tables",
    annualGrowth: "Annual growth: 3% per year for resident and attending pay, using",
    blsEci: "BLS Employment Cost Index",
    growthReference: "as a simple compensation growth reference.",
    currencyDisplay:
      "Currency display: USD keeps nominal pre-tax U.S. dollars. 人民币 uses an approximate fixed conversion of 1 USD = RMB",
    roundedFrom: "rounded from the",
    cfetsRate: "CFETS USD/CNY reference rate of 6.7579 on June 15, 2026",
    nominalPreTax: "All outputs are nominal and pre-tax.",
    builtBy: "Built by",
    feedback: "Feedback or suggestions →",
  },
  zh: {
    currencyLabels: ["USD", "人民币"],
    currencyAria: "货币",
    title: "住院医 Match 延迟收入计算器",
    subtitle:
      "对比最早可能 Match 与延迟 1、2、3 年的税前收入差异，计算至 67 岁退休。",
    inputs: "输入",
    specialty: "专科",
    birthYear: "出生年份",
    earliestMatchYear: "最早可能 Match 年份",
    calculate: "计算",
    invalidState: "请选择范围内的出生年份和 Match 年份。",
    generatedState: "更改任一输入后需重新计算。",
    idleState: "点击计算显示结果。",
    earliestScenario: "最早 Match 情境",
    matchIn: (year: number | string) => `${year || "-"} 年 Match`,
    scenarioSummary: (
      years: number,
      specialty: string,
      attendingPath: string,
    ) =>
      `包括 ${years} 年${specialty}住院医培训，之后${attendingPath}。本模型不计 fellowship。`,
    totalPreTax: "截至 67 岁税前总收入",
    matchedInstead: (year: number) => `如果改在 ${year} 年 Match`,
    delayTitle: (delay: number) => `延迟 ${delay} 年`,
    estimatedLoss: "与最早 Match 相比的预计损失",
    footerTitle: "数据来源与模型假设",
    showDetails: "展开详情 ▼",
    hideDetails: "收起详情 ▲",
    footerSummary:
      "本模型采用最保守、最快进入独立执业的路径：假设不读 fellowship，并把 2025 年主治收入输入值设在全国薪资调查基准的保守位置。",
    footerSummaryDisclaimer:
      "仅作教育性估算。本计算器只计算收入，不计算 Match 延迟一年的经济成本(生活费)和非经济成本：签证和身份不确定性延续、又一整轮考试与申请、以及个人和家庭计划被推迟。",
    coreAssumptions: "核心假设",
    yearRange: (years: number) => `第 1 - ${years} 年：`,
    residencyLink: (specialty: string) => `${specialty}住院医培训`,
    yearAfter: (year: number) => `第 ${year} 年起：`,
    noFellowship: "本模型不计 fellowship。",
    compensationDefaults: "薪酬默认值",
    residentSalary:
      "住院医收入默认值：以 2025 年 $70,000 为简化基准，并按每年 3% 增长。该数值接近",
    aamcAverage: "AAMC 2025 PGY-1 平均 $68,166",
    pgyLadder:
      "住院医收入模型不模拟精确 PGY 津贴阶梯。AAMC 2025 背景：PGY-1 $68,166，PGY-2 $70,499，PGY-3 $73,301。",
    postResidencyIncome: (specialty: string) =>
      `${specialty}住院医结束后的收入`,
    attendingRamp: (first: string, second: string, mature: string) =>
      `：第一年主治 ${first}；第二年主治 ${second}；第三年及以后按 ${mature} 基准。`,
    benchmarkConservative: (mature: string) =>
      `${mature} 是保守模型输入。链接的 Marit 页面是实时同行上报薪资来源，因此其显示的平均值和样本数可能变化。`,
    crossChecked: "也与其他全国调查交叉核对：",
    wageContext: "公开全国工资背景参考",
    blsOews: "BLS OEWS 2025 年 5 月表格",
    annualGrowth: "住院医和主治收入统一按每年 3% 增长，参考",
    blsEci: "BLS Employment Cost Index",
    growthReference: "作为简化薪酬增长背景。",
    currencyDisplay:
      "货币显示：USD 保持名义税前美元。人民币使用固定估算换算：1 USD = RMB",
    roundedFrom: "由以下参考价四舍五入而来：",
    cfetsRate: "2026-06-15 CFETS USD/CNY 参考价 6.7579",
    nominalPreTax: "所有输出均为名义税前金额。",
    builtBy: "制作：",
    feedback: "反馈或建议 →",
  },
} as const;
