import type { CurrencyConfig } from "./currency";

export type Locale = "en" | "zh";
export type InterfaceLocale = Locale | "ur" | "zhTW" | "zhHK" | "hi";

export function localeForCurrency(
  currency: Pick<CurrencyConfig, "code">,
): InterfaceLocale {
  switch (currency.code) {
    case "PKR":
      return "ur";
    case "TWD":
      return "zhTW";
    case "HKD":
      return "zhHK";
    case "INR":
      return "hi";
    case "CNY":
      return "zh";
    case "USD":
    case "CAD":
      return "en";
  }
}

export function sentenceEndFor(text: string, locale: InterfaceLocale) {
  if (/[.!?。！？۔।]$/.test(text.trim())) {
    return "";
  }

  if (locale === "zh" || locale === "zhTW" || locale === "zhHK") {
    return "。";
  }

  if (locale === "ur") {
    return "۔";
  }

  if (locale === "hi") {
    return "।";
  }

  return ".";
}

const BASE_COPY = {
  en: {
    currencyLabels: [
      "USD",
      "人民币 RMB",
      "Canadian dollar CAD",
      "پاکستانی روپیہ PKR",
      "新臺幣 TWD",
      "港幣 HKD",
      "भारतीय रुपया INR",
    ],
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
      "Currency display: USD keeps nominal pre-tax U.S. dollars. Non-USD modes use approximate fixed conversions:",
    roundedFrom: "Rates checked against",
    cfetsRate: "ExchangeRate-API USD rates updated June 24, 2026",
    nominalPreTax: "All outputs are nominal and pre-tax.",
    builtBy: "Built by",
    feedback: "Feedback or suggestions →",
  },
  zh: {
    currencyLabels: [
      "USD",
      "人民币 RMB",
      "Canadian dollar CAD",
      "پاکستانی روپیہ PKR",
      "新臺幣 TWD",
      "港幣 HKD",
      "भारतीय रुपया INR",
    ],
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
      "货币显示：USD 保持名义税前美元。非美元模式使用固定估算换算：",
    roundedFrom: "汇率参考：",
    cfetsRate: "ExchangeRate-API 2026-06-24 USD 汇率",
    nominalPreTax: "所有输出均为名义税前金额。",
    builtBy: "制作：",
    feedback: "反馈或建议 →",
  },
} as const;

export const COPY = {
  ...BASE_COPY,
  ur: {
    ...BASE_COPY.en,
    currencyAria: "کرنسی",
    title: "ریزیڈنسی Match تاخیر آمدنی کیلکولیٹر",
    subtitle:
      "سب سے جلد ممکن Match کا 1، 2، اور 3 سال کی تاخیر سے تقابل، ریٹائرمنٹ عمر 67 تک۔",
    inputs: "معلومات",
    specialty: "تخصص",
    birthYear: "سال پیدائش",
    earliestMatchYear: "سب سے جلد ممکن Match سال",
    calculate: "حساب کریں",
    invalidState: "سال پیدائش اور Match سال درست حد میں منتخب کریں۔",
    generatedState: "دوبارہ حساب کے لیے کوئی بھی input بدلیں۔",
    idleState: "اعداد دیکھنے کے لیے حساب کریں۔",
    earliestScenario: "سب سے جلد Match منظرنامہ",
    matchIn: (year: number | string) => `${year || "-"} میں Match`,
    scenarioSummary: (
      years: number,
      specialty: string,
      attendingPath: string,
    ) =>
      `${specialty} residency کے ${years} سال، پھر ${attendingPath}${sentenceEndFor(attendingPath, "ur")} Fellowship شامل نہیں۔`,
    totalPreTax: "عمر 67 تک کل pre-tax آمدنی",
    matchedInstead: (year: number) => `اگر ${year} میں Match ہو`,
    delayTitle: (delay: number) => `${delay} سال تاخیر`,
    estimatedLoss: "سب سے جلد Match کے مقابلے میں تخمینی نقصان",
    footerTitle: "ڈیٹا ذرائع اور ماڈل مفروضات",
    showDetails: "تفصیل دکھائیں ▼",
    hideDetails: "تفصیل چھپائیں ▲",
    footerSummary:
      "یہ model practice شروع کرنے کا سب سے conservative اور تیز راستہ مانتا ہے: fellowship شامل نہیں، اور 2025 attending pay inputs کو national salary survey benchmarks کے conservative درجے پر رکھتا ہے۔",
    footerSummaryDisclaimer:
      "صرف educational estimate۔ یہ calculator صرف income گنتا ہے۔ یہ Match میں ایک سال کی تاخیر کی معاشی لاگت (living expenses) یا non-financial costs نہیں گنتا: visa/status uncertainty، exams اور applications کا ایک اور cycle، اور personal/family plans کا رک جانا۔",
    coreAssumptions: "بنیادی مفروضات",
    yearRange: (years: number) => `سال 1 - ${years}:`,
    residencyLink: (specialty: string) => `${specialty} residency`,
    yearAfter: (year: number) => `سال ${year} سے:`,
    noFellowship: "Fellowship شامل نہیں۔",
    compensationDefaults: "معاوضے کی default values",
    residentSalary:
      "Resident salary default: 2025 کا simplified $70,000 baseline، ہر سال 3% growth کے ساتھ۔ یہ قریب ہے",
    aamcAverage: "AAMC 2025 PGY-1 average $68,166",
    pgyLadder:
      "Resident pay model exact PGY stipend ladder simulate نہیں کرتا۔ AAMC 2025 context: PGY-1 $68,166، PGY-2 $70,499، اور PGY-3 $73,301۔",
    postResidencyIncome: (specialty: string) =>
      `${specialty} residency کے بعد income`,
    attendingRamp: (first: string, second: string, mature: string) =>
      `: first attending year ${first}; second attending year ${second}; third attending year اور بعد میں ${mature} benchmark.`,
    benchmarkConservative: (mature: string) =>
      `${mature} conservative model input ہے۔ Linked Marit page live peer-reported salary source ہے، اس لیے average اور sample count وقت کے ساتھ بدل سکتے ہیں۔`,
    crossChecked: "دوسرے national surveys سے cross-check:",
    wageContext: "Public national wage context میں",
    blsOews: "BLS OEWS May 2025 tables",
    annualGrowth:
      "Resident اور attending pay میں ہر سال 3% growth، reference",
    blsEci: "BLS Employment Cost Index",
    growthReference: "simple compensation growth reference کے طور پر۔",
    currencyDisplay:
      "Currency display: USD nominal pre-tax U.S. dollars رکھتا ہے۔ Non-USD modes approximate fixed conversions استعمال کرتے ہیں:",
    roundedFrom: "Rates reference:",
    cfetsRate: "ExchangeRate-API USD rates, updated June 24, 2026",
    nominalPreTax: "تمام outputs nominal اور pre-tax ہیں۔",
    builtBy: "بنایا:",
    feedback: "Feedback یا suggestions →",
  },
  zhTW: {
    ...BASE_COPY.zh,
    currencyLabels: [
      "USD",
      "人民幣 RMB",
      "Canadian dollar CAD",
      "پاکستانی روپیہ PKR",
      "新臺幣 TWD",
      "港幣 HKD",
      "भारतीय रुपया INR",
    ],
    currencyAria: "貨幣",
    title: "住院醫師 Match 延遲收入計算器",
    subtitle:
      "比較最早可能 Match 與延遲 1、2、3 年的稅前收入差異，計算至 67 歲退休。",
    inputs: "輸入",
    specialty: "專科",
    birthYear: "出生年份",
    calculate: "計算",
    invalidState: "請選擇範圍內的出生年份和 Match 年份。",
    generatedState: "更改任一輸入後需重新計算。",
    idleState: "點擊計算顯示結果。",
    scenarioSummary: (
      years: number,
      specialty: string,
      attendingPath: string,
    ) =>
      `包括 ${years} 年${specialty}住院醫師訓練，之後${attendingPath}。本模型不計 fellowship。`,
    totalPreTax: "截至 67 歲稅前總收入",
    delayTitle: (delay: number) => `延遲 ${delay} 年`,
    estimatedLoss: "與最早 Match 相比的預估損失",
    footerTitle: "資料來源與模型假設",
    showDetails: "展開詳情 ▼",
    hideDetails: "收起詳情 ▲",
    footerSummary:
      "本模型採用最保守、最快進入獨立執業的路徑：假設不讀 fellowship，並把 2025 年主治醫師收入輸入值設在全國薪資調查基準的保守位置。",
    footerSummaryDisclaimer:
      "僅作教育性估算。本計算器只計算收入，不計算 Match 延遲一年的經濟成本（生活費）和非經濟成本：簽證和身分不確定性延續、又一整輪考試與申請，以及個人和家庭計畫被推遲。",
    coreAssumptions: "核心假設",
    yearRange: (years: number) => `第 1 - ${years} 年：`,
    residencyLink: (specialty: string) => `${specialty}住院醫師訓練`,
    yearAfter: (year: number) => `第 ${year} 年起：`,
    noFellowship: "本模型不計 fellowship。",
    compensationDefaults: "薪酬預設值",
    residentSalary:
      "住院醫師收入預設值：以 2025 年 $70,000 為簡化基準，並按每年 3% 成長。該數值接近",
    aamcAverage: "AAMC 2025 PGY-1 平均 $68,166",
    pgyLadder:
      "住院醫師收入模型不模擬精確 PGY 津貼階梯。AAMC 2025 背景：PGY-1 $68,166，PGY-2 $70,499，PGY-3 $73,301。",
    postResidencyIncome: (specialty: string) =>
      `${specialty}住院醫師結束後的收入`,
    attendingRamp: (first: string, second: string, mature: string) =>
      `：第一年主治醫師 ${first}；第二年主治醫師 ${second}；第三年及以後按 ${mature} 基準。`,
    benchmarkConservative: (mature: string) =>
      `${mature} 是保守模型輸入。連結的 Marit 頁面是即時同儕上報薪資來源，因此其顯示的平均值和樣本數可能變化。`,
    crossChecked: "也與其他全國調查交叉核對：",
    wageContext: "公開全國工資背景參考",
    blsOews: "BLS OEWS 2025 年 5 月表格",
    annualGrowth: "住院醫師和主治醫師收入統一按每年 3% 成長，參考",
    blsEci: "BLS Employment Cost Index",
    growthReference: "作為簡化薪酬成長背景。",
    currencyDisplay:
      "貨幣顯示：USD 保持名義稅前美元。非美元模式使用固定估算換算：",
    roundedFrom: "匯率參考：",
    cfetsRate: "ExchangeRate-API 2026-06-24 USD 匯率",
    nominalPreTax: "所有輸出均為名義稅前金額。",
    builtBy: "製作：",
    feedback: "回饋或建議 →",
  },
  zhHK: {
    ...BASE_COPY.zh,
    currencyLabels: [
      "USD",
      "人民幣 RMB",
      "Canadian dollar CAD",
      "پاکستانی روپیہ PKR",
      "新臺幣 TWD",
      "港幣 HKD",
      "भारतीय रुपया INR",
    ],
    currencyAria: "貨幣",
    title: "住院醫 Match 遲咗收入計算器",
    subtitle:
      "比較最早可以 Match 同遲 1、2、3 年嘅稅前收入差距，計到 67 歲退休。",
    inputs: "輸入",
    specialty: "專科",
    birthYear: "出生年份",
    calculate: "計數",
    invalidState: "請揀返範圍內嘅出生年份同 Match 年份。",
    generatedState: "改任何輸入後要重新計數。",
    idleState: "撳計數顯示結果。",
    earliestScenario: "最早 Match 情境",
    matchIn: (year: number | string) => `${year || "-"} 年 Match`,
    scenarioSummary: (
      years: number,
      specialty: string,
      attendingPath: string,
    ) =>
      `包括 ${years} 年${specialty}住院醫訓練，之後${attendingPath}。本模型唔計 fellowship。`,
    totalPreTax: "截至 67 歲稅前總收入",
    matchedInstead: (year: number) => `如果改喺 ${year} 年 Match`,
    delayTitle: (delay: number) => `遲 ${delay} 年`,
    estimatedLoss: "同最早 Match 比嘅預計損失",
    footerTitle: "資料來源同模型假設",
    showDetails: "展開詳情 ▼",
    hideDetails: "收起詳情 ▲",
    footerSummary:
      "呢個模型採用最保守、最快可以獨立執業嘅路徑：假設唔讀 fellowship，並將 2025 年主診醫生收入輸入值放喺全國薪酬調查基準入面較保守嘅位置。",
    footerSummaryDisclaimer:
      "只作教育性估算。呢個計算器只計收入，唔計 Match 遲一年嘅經濟成本（生活費）同非經濟成本：簽證同身份不確定性繼續、又一整輪考試同申請，以及個人同家庭計劃被推遲。",
    coreAssumptions: "核心假設",
    yearRange: (years: number) => `第 1 - ${years} 年：`,
    residencyLink: (specialty: string) => `${specialty}住院醫訓練`,
    yearAfter: (year: number) => `第 ${year} 年起：`,
    noFellowship: "本模型唔計 fellowship。",
    compensationDefaults: "薪酬預設值",
    residentSalary:
      "住院醫收入預設值：以 2025 年 $70,000 作簡化基準，並按每年 3% 增長。呢個數值接近",
    aamcAverage: "AAMC 2025 PGY-1 平均 $68,166",
    pgyLadder:
      "住院醫收入模型唔模擬精確 PGY 津貼階梯。AAMC 2025 背景：PGY-1 $68,166，PGY-2 $70,499，PGY-3 $73,301。",
    postResidencyIncome: (specialty: string) =>
      `${specialty}住院醫結束後嘅收入`,
    attendingRamp: (first: string, second: string, mature: string) =>
      `：第一年主診 ${first}；第二年主診 ${second}；第三年及之後按 ${mature} 基準。`,
    benchmarkConservative: (mature: string) =>
      `${mature} 係保守模型輸入。連結嘅 Marit 頁面係即時同行上報薪酬來源，所以顯示嘅平均值同樣本數可能會變。`,
    crossChecked: "亦同其他全國調查交叉核對：",
    wageContext: "公開全國工資背景參考",
    blsOews: "BLS OEWS 2025 年 5 月表格",
    annualGrowth: "住院醫同主診收入統一按每年 3% 增長，參考",
    blsEci: "BLS Employment Cost Index",
    growthReference: "作為簡化薪酬增長背景。",
    currencyDisplay:
      "貨幣顯示：USD 保持名義稅前美元。非美元模式使用固定估算換算：",
    roundedFrom: "匯率參考：",
    cfetsRate: "ExchangeRate-API 2026-06-24 USD 匯率",
    nominalPreTax: "所有輸出都係名義稅前金額。",
    builtBy: "製作：",
    feedback: "意見或建議 →",
  },
  hi: {
    ...BASE_COPY.en,
    currencyAria: "मुद्रा",
    title: "रेज़िडेंसी Match देरी आय कैलकुलेटर",
    subtitle:
      "सबसे जल्दी संभव Match की तुलना 1, 2, और 3 साल की देरी से करें, रिटायरमेंट उम्र 67 तक।",
    inputs: "इनपुट",
    specialty: "स्पेशल्टी",
    birthYear: "जन्म वर्ष",
    earliestMatchYear: "सबसे जल्दी संभव Match वर्ष",
    calculate: "गणना करें",
    invalidState: "जन्म वर्ष और Match वर्ष सही सीमा में चुनें।",
    generatedState: "दोबारा गणना के लिए कोई भी input बदलें।",
    idleState: "नतीजे देखने के लिए गणना करें।",
    earliestScenario: "सबसे जल्दी Match परिदृश्य",
    matchIn: (year: number | string) => `${year || "-"} में Match`,
    scenarioSummary: (
      years: number,
      specialty: string,
      attendingPath: string,
    ) =>
      `${specialty} residency के ${years} साल, फिर ${attendingPath}${sentenceEndFor(attendingPath, "hi")} Fellowship शामिल नहीं है।`,
    totalPreTax: "उम्र 67 तक कुल pre-tax income",
    matchedInstead: (year: number) => `अगर ${year} में Match हो`,
    delayTitle: (delay: number) => `${delay} साल की देरी`,
    estimatedLoss: "सबसे जल्दी Match की तुलना में अनुमानित नुकसान",
    footerTitle: "डेटा स्रोत और मॉडल मान्यताएँ",
    showDetails: "विवरण दिखाएँ ▼",
    hideDetails: "विवरण छिपाएँ ▲",
    footerSummary:
      "यह मॉडल practice शुरू करने का सबसे conservative और सबसे तेज़ रास्ता मानता है: कोई fellowship नहीं, और 2025 attending pay inputs को national salary survey benchmarks के conservative स्तर पर रखता है।",
    footerSummaryDisclaimer:
      "सिर्फ educational estimate। यह calculator केवल income गिनता है। यह Match में एक अतिरिक्त साल की देरी की आर्थिक लागत (living expenses) या non-financial costs नहीं गिनता: visa/status uncertainty, exam और application का एक और cycle, और personal/family plans रुकना।",
    coreAssumptions: "मुख्य मान्यताएँ",
    yearRange: (years: number) => `साल 1 - ${years}:`,
    residencyLink: (specialty: string) => `${specialty} residency`,
    yearAfter: (year: number) => `साल ${year} से:`,
    noFellowship: "Fellowship शामिल नहीं है।",
    compensationDefaults: "मुआवज़े की default values",
    residentSalary:
      "Resident salary default: 2025 में simplified $70,000 baseline, हर साल 3% growth. यह करीब है",
    aamcAverage: "AAMC 2025 PGY-1 average $68,166",
    pgyLadder:
      "Resident pay model exact PGY stipend ladder simulate नहीं करता। AAMC 2025 context: PGY-1 $68,166, PGY-2 $70,499, और PGY-3 $73,301।",
    postResidencyIncome: (specialty: string) =>
      `${specialty} residency के बाद income`,
    attendingRamp: (first: string, second: string, mature: string) =>
      `: first attending year ${first}; second attending year ${second}; third attending year और बाद में ${mature} benchmark.`,
    benchmarkConservative: (mature: string) =>
      `${mature} conservative model input है। Linked Marit page live peer-reported salary source है, इसलिए average और sample count समय के साथ बदल सकते हैं।`,
    crossChecked: "दूसरे national surveys से cross-check:",
    wageContext: "Public national wage context में",
    blsOews: "BLS OEWS May 2025 tables",
    annualGrowth:
      "Resident और attending pay में 3% yearly growth, reference",
    blsEci: "BLS Employment Cost Index",
    growthReference: "simple compensation growth reference के रूप में।",
    currencyDisplay:
      "Currency display: USD nominal pre-tax U.S. dollars रखता है। Non-USD modes approximate fixed conversions इस्तेमाल करते हैं:",
    roundedFrom: "Rates का reference:",
    cfetsRate: "ExchangeRate-API USD rates, 24 जून 2026 को updated",
    nominalPreTax: "सभी outputs nominal और pre-tax हैं।",
    builtBy: "बनाया:",
    feedback: "Feedback या suggestions →",
  },
} as const;
