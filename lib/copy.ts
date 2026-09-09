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
      "Compare pre-tax earnings and after-tax retirement account balances for the earliest possible Match and 1-, 2-, and 3-year delays, through retirement at age 67.",
    inputs: "Inputs",
    specialty: "Specialty",
    birthYear: "Birth year",
    earliestMatchYear: "Earliest possible Match year",
    calculate: "Calculate",
    invalidState: "Choose a birth year and Match year in range to calculate.",
    idleState: "Press Calculate to reveal the numbers.",
    earliestScenario: "Earliest Match Scenario",
    matchIn: (year: number | string) => `Match in ${year || "-"}`,
    scenarioSummary: (
      years: number,
      specialty: string,
      attendingPath: string,
    ) =>
      `Planned path: ${years} years of ${specialty} residency, then ${attendingPath.charAt(0).toLowerCase()}${attendingPath.slice(1)} No fellowship is modeled.`,
    matchedInstead: (year: number) => `If matched in ${year} instead`,
    delayTitle: (delay: number) => `${delay}-year delay`,
    estimatedLoss: "Estimated loss vs earliest match",
    showDetails: "Show details ▼",
    hideDetails: "Hide details ▲",
    footerSummaryDisclaimer:
      "Educational estimate only. This calculator compares pre-tax earnings and after-tax-funded Roth retirement account balances. It does not count the economic cost of an additional year before Match (living expenses) or the non-financial costs: continued visa and status uncertainty, another full cycle of exams and applications, and personal and family plans placed on hold.",
    coreAssumptions: "Core assumptions",
    yearRange: (years: number) => `Year 1 - ${years}:`,
    residencyLink: (specialty: string) => `${specialty} residency`,
    yearAfter: (year: number) => `Year ${year} +:`,
    noFellowship: "No fellowship is modeled.",
    compensationDefaults: "Compensation defaults",
    postResidencyIncome: (specialty: string) =>
      `Post-residency ${specialty} income`,
    currencyDisplay:
      "Currency display: primary amounts are shown in U.S. dollars. Non-USD modes also show approximate conversions using fixed reference rates:",
    roundedFrom: "Rates checked against",
    cfetsRate: "ExchangeRate-API USD rates updated June 24, 2026",
    nominalPreTax: "Earnings are pre-tax and use a fixed salary baseline. Roth account balances are funded with after-tax contributions and expressed in 2026 purchasing-power dollars.",
    builtBy: "Built by",
    feedback: "Feedback or suggestions →",

    footerTitle: "Calculation Model 2.0",
    footerSummary: "Model 2.0 uses a sourced average annual income for each specialty as a fixed annual salary throughout the attending stage, simplifying cumulative income comparisons between Match dates. Actual income varies by career stage, role, region, and workload. Early-career income may be below the average and senior-career income may be above it, but this is not every physician’s trajectory. The model approximates these differences with one average; it no longer simulates a first-three-year salary ramp or annual 3% growth.",
    modelLimitations: "The earnings calculation uses a uniform salary baseline and excludes inflation, annual pay increases, and investment returns. The Roth retirement account is estimated separately using the stated contribution and growth assumptions. Neither amount is a discounted net present value or a guarantee of future earnings or retirement returns.",
    modelFormula: "Total income before retirement = total resident pay + attending years × the specialty’s fixed average annual income. Delay loss = earlier-Match total income − delayed-Match total income. Income while waiting for Match is assumed to be zero. With the same retirement age and enough time to complete training, each year of delay usually removes one attending year of income. Each scenario is calculated against its actual retirement boundary.",
    yearCounting: "The existing rule counts whole calendar years starting in the Match year and ending in the year before turning 67. No income is counted in or after the year of retirement. If training cannot be completed before retirement, only resident years before that boundary are paid; attending years cannot be negative.",
    residentSalary: "The existing resident salary assumption remains USD $70,000 for each resident year. It has no annual growth and does not change with the Match year or calendar year. This is the original simplified model assumption, not newly sourced PGY-specific salary data.",
    pgyLadder: "The existing model has no PGY-specific pay ladder. The same specialty and training path therefore have equal total resident income in both scenarios when both complete the full training program before retirement.",
    salaryScope: "Attending inputs use the “Compensation by Specialty” table in the Doximity 2026 Physician Compensation Report, based on 2025 survey responses. These are broad specialty averages, not averages isolated to physicians with no fellowship or to new graduates. No subspecialty salary is substituted for a general specialty path. The reported specialty averages include differences in roles, regions, and workloads.",
    fixedAttendingPay: (amount: string) => "Fixed average attending income: {amount} per year, from the first attending year through the final year before retirement.".replace("{amount}", amount),
    paidYears: (residentYears: number, attendingYears: number, finalYear: number) => "Resident years: {residentYears}; attending years: {attendingYears}. The final eligible income year is {finalYear}.".replace("{residentYears}", String(residentYears)).replace("{attendingYears}", String(attendingYears)).replace("{finalYear}", String(finalYear)),
    incompleteTraining: "Training cannot be completed before retirement in this scenario. Only eligible resident years are counted; attending income is zero.",
    noAttendingYears: "Training is completed, but no attending years remain before retirement. Attending income is zero.",
    generatedState: "Amounts and explanations update automatically when you change an input.",
    totalPreTax: "Total pre-tax income before retirement (67)",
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
      "对比最早可能 Match 与延迟 1、2、3 年的税前收入和税后退休账户差异，计算至 67 岁退休。",
    inputs: "输入",
    specialty: "专科",
    birthYear: "出生年份",
    earliestMatchYear: "最早可能 Match 年份",
    calculate: "计算",
    invalidState: "请选择范围内的出生年份和 Match 年份。",
    idleState: "点击计算显示结果。",
    earliestScenario: "最早 Match 情境",
    matchIn: (year: number | string) => `${year || "-"} 年 Match`,
    scenarioSummary: (
      years: number,
      specialty: string,
      attendingPath: string,
    ) =>
      `规划路径：${years} 年${specialty}住院医培训，之后${attendingPath}。本模型不计 fellowship。`,
    matchedInstead: (year: number) => `如果改在 ${year} 年 Match`,
    delayTitle: (delay: number) => `延迟 ${delay} 年`,
    estimatedLoss: "与最早 Match 相比的预计损失",
    showDetails: "展开详情 ▼",
    hideDetails: "收起详情 ▲",
    footerSummaryDisclaimer:
      "仅作教育性估算。本计算器比较税前收入及由税后资金缴款的 Roth 退休账户余额，不计算 Match 延迟一年的经济成本（生活费）和非经济成本：签证和身份不确定性延续、又一整轮考试与申请，以及个人和家庭计划被推迟。",
    coreAssumptions: "核心假设",
    yearRange: (years: number) => `第 1 - ${years} 年：`,
    residencyLink: (specialty: string) => `${specialty}住院医培训`,
    yearAfter: (year: number) => `第 ${year} 年起：`,
    noFellowship: "本模型不计 fellowship。",
    compensationDefaults: "薪酬默认值",
    postResidencyIncome: (specialty: string) =>
      `${specialty}住院医结束后的收入`,
    currencyDisplay:
      "货币显示：主要金额以美元显示；非美元模式同时提供按固定参考汇率计算的概略换算：",
    roundedFrom: "汇率参考：",
    cfetsRate: "ExchangeRate-API 2026-06-24 USD 汇率",
    nominalPreTax: "工资使用固定基准，均为税前金额。Roth 退休账户由税后资金缴款，余额按 2026 年美元购买力估算。",
    builtBy: "制作：",
    feedback: "反馈或建议 →",

    footerTitle: "计算模型 2.0",
    footerSummary: "模型 2.0 使用各科室有来源的平均年收入，作为整个 Attending 阶段的固定年薪，以简化不同 Match 时间的累计收入比较。实际收入会随职业阶段、岗位、地区和工作量变化；职业早期收入可能低于平均水平，资深阶段可能高于平均水平，但并非每位医生都遵循这一轨迹。本模型用统一平均值近似这些差异，不再模拟前三年的阶梯薪资或每年 3% 的增长。",
    modelLimitations: "工资部分按统一基准薪资水平估算，不计通胀、年度涨薪或投资收益。Roth 退休账户按另列的缴款和增长假设单独估算。两类金额均不是经过折现的净现值，也不是未来实际收入或退休投资收益的保证。",
    modelFormula: "退休前总收入 = 住院医阶段收入总和 + Attending 工作年数 × 该科室固定平均年收入。延迟损失 = 较早 Match 情景总收入 − 延迟 Match 情景总收入。等待 Match 期间收入设为零。相同退休年龄且有足够时间完成培训时，晚 Match 一年通常意味着少一个 Attending 工作年的收入；每种情景仍按实际退休边界计算。",
    yearCounting: "沿用现有完整日历年计薪规则：从 Match 当年开始，计至满 67 岁前一年；退休当年及以后不计收入。若退休前无法完成培训，只计算退休边界前实际可计薪的住院医年数，Attending 工作年数不会为负。",
    residentSalary: "保留现有住院医收入假设：每个住院医年度固定为 70,000 美元，不设年度增长，不随 Match 年份或日历年份调整。这是原有的简化模型假设，并非本次新增的 PGY 分年级薪资数据。",
    pgyLadder: "现有模型没有 PGY 分年级工资表。同一科室、相同培训路径下，如果两种情景均在退休前完成全部培训，住院医阶段收入总和相同。",
    salaryScope: "Attending 收入采用 Doximity《2026 Physician Compensation Report》的“Compensation by Specialty”表，基于 2025 年调查答复。其数值是广义科室平均值，并非仅针对未读 fellowship 或刚毕业医生的平均收入；本模型不以亚专科工资替代普通科室路径的工资。报告均值涵盖不同岗位、地区和工作量。",
    fixedAttendingPay: (amount: string) => "Attending 固定平均年收入：{amount}/年，从 Attending 第一年到退休前最后一年均使用该金额。".replace("{amount}", amount),
    paidYears: (residentYears: number, attendingYears: number, finalYear: number) => "计入 {residentYears} 年住院医收入和 {attendingYears} 年 Attending 收入；最晚可计薪年份为 {finalYear} 年。".replace("{residentYears}", String(residentYears)).replace("{attendingYears}", String(attendingYears)).replace("{finalYear}", String(finalYear)),
    incompleteTraining: "此情景在退休前无法完成培训，仅计入退休前可计薪的住院医年数，Attending 收入为零。",
    noAttendingYears: "此情景完成培训后，退休前已没有 Attending 工作年数，Attending 收入为零。",
    generatedState: "更改输入后，金额和说明自动同步更新。",
    totalPreTax: "67 岁退休前税前总收入",
  },
} as const;

export const COPY = {
  ...BASE_COPY,
  ur: {
    ...BASE_COPY.en,
    currencyAria: "کرنسی",
    title: "ریزیڈنسی Match تاخیر آمدنی کیلکولیٹر",
    subtitle:
      "سب سے جلد ممکن Match اور 1، 2 اور 3 سال کی تاخیر میں ٹیکس سے پہلے آمدنی اور ٹیکس ادا شدہ ریٹائرمنٹ اکاؤنٹ بیلنس کا موازنہ کریں، 67 سال کی عمر میں ریٹائرمنٹ تک۔",
    inputs: "معلومات",
    specialty: "تخصص",
    birthYear: "سال پیدائش",
    earliestMatchYear: "سب سے جلد ممکن Match سال",
    calculate: "حساب کریں",
    invalidState: "سال پیدائش اور Match سال درست حد میں منتخب کریں۔",
    idleState: "اعداد دیکھنے کے لیے حساب کریں۔",
    earliestScenario: "سب سے جلد Match منظرنامہ",
    matchIn: (year: number | string) => `${year || "-"} میں Match`,
    scenarioSummary: (
      years: number,
      specialty: string,
      attendingPath: string,
    ) =>
      `منصوبہ بند راستہ: ${specialty} residency کے ${years} سال، پھر ${attendingPath}${sentenceEndFor(attendingPath, "ur")} Fellowship شامل نہیں۔`,
    matchedInstead: (year: number) => `اگر ${year} میں Match ہو`,
    delayTitle: (delay: number) => `${delay} سال تاخیر`,
    estimatedLoss: "سب سے جلد Match کے مقابلے میں تخمینی نقصان",
    showDetails: "تفصیل دکھائیں ▼",
    hideDetails: "تفصیل چھپائیں ▲",
    footerSummaryDisclaimer:
      "صرف تعلیمی تخمینہ۔ یہ کیلکولیٹر ٹیکس سے پہلے آمدنی اور ٹیکس ادا شدہ آمدنی سے جمع کیے گئے Roth ریٹائرمنٹ اکاؤنٹ بیلنس کا تقابل کرتا ہے۔ یہ Match میں ایک اضافی سال کی معاشی لاگت (رہنے کے اخراجات) یا غیر مالی اثرات نہیں گنتا: ویزا اور امیگریشن حیثیت کی مسلسل غیر یقینی، امتحانات اور درخواستوں کا ایک اور مکمل دور، اور ذاتی و خاندانی منصوبوں کا ملتوی ہونا۔",
    coreAssumptions: "بنیادی مفروضات",
    yearRange: (years: number) => `سال 1 - ${years}:`,
    residencyLink: (specialty: string) => `${specialty} residency`,
    yearAfter: (year: number) => `سال ${year} سے:`,
    noFellowship: "Fellowship شامل نہیں۔",
    compensationDefaults: "معاوضے کی default values",
    postResidencyIncome: (specialty: string) =>
      `${specialty} residency کے بعد income`,
    currencyDisplay:
      "کرنسی کی نمائش: بنیادی رقوم امریکی ڈالر میں دکھائی جاتی ہیں۔ دوسری کرنسیوں کے لیے مقررہ حوالہ جاتی شرحوں پر تخمینی تبدیلی بھی دکھائی جاتی ہے:",
    roundedFrom: "Rates reference:",
    cfetsRate: "ExchangeRate-API USD rates, updated June 24, 2026",
    nominalPreTax: "آمدنی ٹیکس سے پہلے کی ہے اور تنخواہ کی مقررہ بنیادی سطح پر مبنی ہے۔ Roth اکاؤنٹ میں ٹیکس ادا شدہ آمدنی سے شراکت ہوتی ہے اور بیلنس 2026 کی قوتِ خرید والے ڈالر میں دکھایا جاتا ہے۔",
    builtBy: "بنایا:",
    feedback: "رائے یا تجاویز →",

    footerTitle: "حساب کا ماڈل 2.0",
    footerSummary: "ماڈل 2.0 ہر تخصص کی مستند ماخذ سے لی گئی اوسط سالانہ آمدنی کو پورے Attending مرحلے کی مقررہ سالانہ تنخواہ مانتا ہے، تاکہ مختلف Match سالوں کی مجموعی آمدنی کا تقابل آسان ہو۔ اصل آمدنی پیشہ ورانہ مرحلے، عہدے، علاقے اور کام کی مقدار کے ساتھ بدلتی ہے۔ ابتدائی دور کی آمدنی اوسط سے کم اور سینئر دور کی آمدنی اوسط سے زیادہ ہو سکتی ہے، لیکن ہر ڈاکٹر کا کیریئر اس طرح نہیں گزرتا۔ یہ ماڈل ان فرقوں کا تخمینہ ایک ہی اوسط سے لگاتا ہے؛ اب پہلے تین سال کی تدریجی تنخواہ یا ہر سال 3% اضافہ شامل نہیں ہے۔",
    modelLimitations: "آمدنی کا حساب تنخواہ کی یکساں بنیادی سطح پر ہے؛ اس میں افراطِ زر، سالانہ تنخواہ میں اضافہ اور سرمایہ کاری کا منافع شامل نہیں۔ Roth ریٹائرمنٹ اکاؤنٹ کا تخمینہ شراکت اور بڑھوتری کے بیان کردہ مفروضات کے مطابق الگ لگایا جاتا ہے۔ کوئی بھی رقم شرحِ تنزیل سے نکالی گئی خالص موجودہ قدر یا مستقبل کی آمدنی یا ریٹائرمنٹ منافع کی ضمانت نہیں۔",
    modelFormula: "ریٹائرمنٹ سے پہلے کل آمدنی = ریزیڈنسی کی کل آمدنی + Attending کام کے سال × تخصص کی مقررہ اوسط سالانہ آمدنی۔ تاخیر کا نقصان = پہلے Match کی کل آمدنی − تاخیر والے Match کی کل آمدنی۔ Match کے انتظار کے دوران آمدنی صفر فرض کی گئی ہے۔ ریٹائرمنٹ کی یکساں عمر اور تربیت مکمل کرنے کے لیے کافی وقت ہو تو Match میں ایک سال کی تاخیر عموماً Attending کام کے ایک سال کی آمدنی کم کر دیتی ہے۔ ہر منظرنامے کا حساب اس کی اصل ریٹائرمنٹ حد کے مطابق ہوتا ہے۔",
    yearCounting: "موجودہ اصول کے مطابق Match کے سال سے پورے تقویمی سال گنے جاتے ہیں، 67 سال کی عمر ہونے سے پہلے کے سال تک۔ ریٹائرمنٹ کے سال یا اس کے بعد کی آمدنی شمار نہیں ہوتی۔ اگر تربیت ریٹائرمنٹ سے پہلے مکمل نہ ہو سکے تو صرف اس حد سے پہلے کے ریزیڈنسی سالوں کی تنخواہ شمار ہوتی ہے؛ Attending کام کے سال منفی نہیں ہو سکتے۔",
    residentSalary: "ریزیڈنسی تنخواہ کا موجودہ مفروضہ برقرار ہے: ہر ریزیڈنسی سال کے لیے مقررہ 70,000 امریکی ڈالر۔ اس میں سالانہ اضافہ نہیں ہوتا اور یہ Match کے سال یا تقویمی سال کے ساتھ نہیں بدلتا۔ یہ اصل ماڈل کا سادہ مفروضہ ہے، نیا PGY سطح وار تنخواہ کا ڈیٹا نہیں۔",
    pgyLadder: "موجودہ ماڈل میں PGY کی ہر سطح کے لیے الگ تنخواہ کی جدول نہیں ہے۔ اس لیے یکساں تخصص اور تربیتی راستے کے دونوں منظرناموں میں، اگر پوری تربیت ریٹائرمنٹ سے پہلے مکمل ہو جائے، تو ریزیڈنسی کی کل آمدنی برابر ہوتی ہے۔",
    salaryScope: "Attending آمدنی Doximity کی 2026 Physician Compensation Report کی “Compensation by Specialty” جدول سے لی گئی ہے، جو 2025 کے سروے جوابات پر مبنی ہے۔ یہ وسیع تخصصی اوسطیں ہیں، صرف fellowship نہ کرنے والے یا نئے فارغ التحصیل ڈاکٹروں کی اوسطیں نہیں۔ عمومی تخصص کے راستے کے لیے کسی ذیلی تخصص کی تنخواہ استعمال نہیں کی گئی۔ رپورٹ کی اوسطوں میں مختلف عہدے، علاقے اور کام کی مقدار شامل ہیں۔",
    fixedAttendingPay: (amount: string) => "مقررہ اوسط Attending آمدنی: {amount} فی سال، پہلے Attending سال سے ریٹائرمنٹ سے پہلے کے آخری سال تک۔".replace("{amount}", amount),
    paidYears: (residentYears: number, attendingYears: number, finalYear: number) => "حساب میں {residentYears} ریزیڈنسی سال اور {attendingYears} Attending کام کے سال شامل ہیں۔ آمدنی شمار کرنے کا آخری اہل سال {finalYear} ہے۔".replace("{residentYears}", String(residentYears)).replace("{attendingYears}", String(attendingYears)).replace("{finalYear}", String(finalYear)),
    incompleteTraining: "اس منظرنامے میں تربیت ریٹائرمنٹ سے پہلے مکمل نہیں ہو سکتی۔ صرف اہل ریزیڈنسی سالوں کی آمدنی شمار ہوتی ہے؛ Attending آمدنی صفر ہے۔",
    noAttendingYears: "تربیت مکمل ہو جاتی ہے، لیکن ریٹائرمنٹ سے پہلے Attending کام کا کوئی سال باقی نہیں رہتا۔ Attending آمدنی صفر ہے۔",
    generatedState: "کوئی بھی ان پٹ بدلنے پر رقم اور وضاحت خود بخود ایک ساتھ تازہ ہو جاتے ہیں۔",
    totalPreTax: "ریٹائرمنٹ (67) سے پہلے کل ٹیکس سے پہلے آمدنی",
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
    earliestMatchYear: "最早可能 Match 年份",
    earliestScenario: "最早 Match 情境",
    matchedInstead: (year: number) => `如果改在 ${year} 年 Match`,
    subtitle:
      "比較最早可能 Match 與延遲 1、2、3 年的稅前收入和稅後退休帳戶差異，計算至 67 歲退休。",
    inputs: "輸入",
    specialty: "專科",
    birthYear: "出生年份",
    calculate: "計算",
    invalidState: "請選擇範圍內的出生年份和 Match 年份。",
    idleState: "點擊計算顯示結果。",
    scenarioSummary: (
      years: number,
      specialty: string,
      attendingPath: string,
    ) =>
      `規劃路徑：${years} 年${specialty}住院醫師訓練，之後${attendingPath}。本模型不計 fellowship。`,
    delayTitle: (delay: number) => `延遲 ${delay} 年`,
    estimatedLoss: "與最早 Match 相比的預估損失",
    showDetails: "展開詳情 ▼",
    hideDetails: "收起詳情 ▲",
    footerSummaryDisclaimer:
      "僅作教育性估算。本計算器比較稅前收入及由稅後資金提撥的 Roth 退休帳戶餘額，不計算 Match 延遲一年的經濟成本（生活費）和非經濟成本：簽證和身分不確定性延續、又一整輪考試與申請，以及個人和家庭計畫被推遲。",
    coreAssumptions: "核心假設",
    yearRange: (years: number) => `第 1 - ${years} 年：`,
    residencyLink: (specialty: string) => `${specialty}住院醫師訓練`,
    yearAfter: (year: number) => `第 ${year} 年起：`,
    noFellowship: "本模型不計 fellowship。",
    compensationDefaults: "薪酬預設值",
    postResidencyIncome: (specialty: string) =>
      `${specialty}住院醫師結束後的收入`,
    currencyDisplay:
      "貨幣顯示：主要金額以美元顯示；非美元模式同時提供按固定參考匯率計算的概略換算：",
    roundedFrom: "匯率參考：",
    cfetsRate: "ExchangeRate-API 2026-06-24 USD 匯率",
    nominalPreTax: "薪資採固定基準，均為稅前金額。Roth 退休帳戶由稅後資金提撥，餘額按 2026 年美元購買力估算。",
    builtBy: "製作：",
    feedback: "回饋或建議 →",

    footerTitle: "計算模型 2.0",
    footerSummary: "模型 2.0 使用各科別有來源的平均年收入，作為整個主治醫師（Attending）階段的固定年薪，以簡化不同 Match 時間的累積收入比較。實際收入會隨職涯階段、職位、地區和工作量變化；職涯早期收入可能低於平均水準，資深階段可能高於平均水準，但並非每位醫師都遵循這個軌跡。本模型用統一平均值近似這些差異，不再模擬前三年的階梯薪資或每年 3% 的成長。",
    modelLimitations: "薪資部分按統一基準薪資水準估算，不計通膨、年度調薪或投資收益。Roth 退休帳戶依另列的提撥和成長假設單獨估算。兩類金額均不是經過折現的淨現值，也不是未來實際收入或退休投資報酬的保證。",
    modelFormula: "退休前總收入 = 住院醫師階段收入總和 + 主治醫師工作年數 × 該科別固定平均年收入。延遲損失 = 較早 Match 情境總收入 − 延遲 Match 情境總收入。等待 Match 期間收入設為零。相同退休年齡且有足夠時間完成訓練時，晚 Match 一年通常代表少一個主治醫師工作年的收入；各情境仍按實際退休界線計算。",
    yearCounting: "沿用現有完整曆年計薪規則：從 Match 當年開始，計至滿 67 歲前一年；退休當年及以後不計收入。若退休前無法完成訓練，只計算退休界線前實際可計薪的住院醫師年數，主治醫師工作年數不會為負。",
    residentSalary: "保留現有住院醫師收入假設：每個住院醫師年度固定為 70,000 美元，不設年度成長，不隨 Match 年份或曆年調整。這是原有的簡化模型假設，並非本次新增的 PGY 分年級薪資資料。",
    pgyLadder: "現有模型沒有 PGY 分年級薪資表。同一科別、相同訓練路徑下，如果兩種情境均在退休前完成全部訓練，住院醫師階段收入總和相同。",
    salaryScope: "主治醫師收入採用 Doximity《2026 Physician Compensation Report》的「Compensation by Specialty」表，以 2025 年調查回覆為基礎。數值是廣義科別平均值，並非僅針對未接受 fellowship 訓練或剛畢業醫師的平均收入；本模型不以次專科薪資替代一般科別路徑的薪資。報告平均值涵蓋不同職位、地區和工作量。",
    fixedAttendingPay: (amount: string) => "主治醫師固定平均年收入：{amount}/年，從主治醫師第一年到退休前最後一年均使用此金額。".replace("{amount}", amount),
    paidYears: (residentYears: number, attendingYears: number, finalYear: number) => "計入 {residentYears} 年住院醫師收入和 {attendingYears} 年主治醫師收入；最晚可計薪年份為 {finalYear} 年。".replace("{residentYears}", String(residentYears)).replace("{attendingYears}", String(attendingYears)).replace("{finalYear}", String(finalYear)),
    incompleteTraining: "此情境在退休前無法完成訓練，僅計入退休前可計薪的住院醫師年數，主治醫師收入為零。",
    noAttendingYears: "此情境完成訓練後，退休前已沒有主治醫師工作年數，主治醫師收入為零。",
    generatedState: "更改輸入後，金額和說明會自動同步更新。",
    totalPreTax: "67 歲退休前稅前總收入",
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
      "比較最早可以 Match 同遲 1、2、3 年嘅稅前收入及稅後退休帳戶差距，計到 67 歲退休。",
    inputs: "輸入",
    specialty: "專科",
    birthYear: "出生年份",
    calculate: "計數",
    invalidState: "請揀返範圍內嘅出生年份同 Match 年份。",
    idleState: "撳計數顯示結果。",
    earliestScenario: "最早 Match 情境",
    matchIn: (year: number | string) => `${year || "-"} 年 Match`,
    scenarioSummary: (
      years: number,
      specialty: string,
      attendingPath: string,
    ) =>
      `規劃路徑：${years} 年${specialty}住院醫訓練，之後${attendingPath}。本模型唔計 fellowship。`,
    matchedInstead: (year: number) => `如果改喺 ${year} 年 Match`,
    delayTitle: (delay: number) => `遲 ${delay} 年`,
    estimatedLoss: "同最早 Match 比嘅預計損失",
    showDetails: "展開詳情 ▼",
    hideDetails: "收起詳情 ▲",
    footerSummaryDisclaimer:
      "只作教育性估算。呢個計算器比較稅前收入及以稅後資金供款嘅 Roth 退休帳戶結餘，唔計 Match 遲一年嘅經濟成本（生活費）同非經濟成本：簽證同身份不確定性繼續、又一整輪考試同申請，以及個人同家庭計劃被推遲。",
    coreAssumptions: "核心假設",
    yearRange: (years: number) => `第 1 - ${years} 年：`,
    residencyLink: (specialty: string) => `${specialty}住院醫訓練`,
    yearAfter: (year: number) => `第 ${year} 年起：`,
    noFellowship: "本模型唔計 fellowship。",
    compensationDefaults: "薪酬預設值",
    postResidencyIncome: (specialty: string) =>
      `${specialty}住院醫結束後嘅收入`,
    currencyDisplay:
      "貨幣顯示：主要金額以美元顯示；非美元模式同時提供按固定參考匯率計算嘅概略換算：",
    roundedFrom: "匯率參考：",
    cfetsRate: "ExchangeRate-API 2026-06-24 USD 匯率",
    nominalPreTax: "薪酬採固定基準，均為稅前金額。Roth 退休帳戶以稅後資金供款，結餘按 2026 年美元購買力估算。",
    builtBy: "製作：",
    feedback: "意見或建議 →",

    footerTitle: "計算模型 2.0",
    footerSummary: "模型 2.0 用各科有來源嘅平均年收入，作為整個主診醫生（Attending）階段嘅固定年薪，方便比較唔同 Match 時間嘅累積收入。實際收入會隨職業階段、職位、地區同工作量改變；入行初期可能低過平均水平，資深階段可能高過平均水平，但唔係每位醫生都會經歷呢個走勢。本模型用統一平均值近似呢啲差異，唔再模擬頭三年嘅階梯薪酬或每年 3% 增長。",
    modelLimitations: "薪酬部分按統一基準水平估算，唔計通脹、每年加薪或投資回報。Roth 退休帳戶按另列嘅供款及增長假設單獨估算。兩類金額都唔係經過折現嘅淨現值，亦唔保證未來實際收入或退休投資回報。",
    modelFormula: "退休前總收入 = 住院醫階段收入總和 + 主診醫生工作年數 × 該科固定平均年收入。延遲損失 = 較早 Match 情境總收入 − 延遲 Match 情境總收入。等候 Match 期間收入設為零。同一退休年齡、又有足夠時間完成訓練嘅情況下，遲 Match 一年通常即係少一個主診醫生工作年嘅收入；每個情境仍然按實際退休界線計算。",
    yearCounting: "沿用現有完整曆年計薪規則：由 Match 當年開始，計到滿 67 歲前一年；退休當年同之後唔計收入。如果退休前完成唔到訓練，只計退休界線前實際可計薪嘅住院醫年數，主診醫生工作年數唔會係負數。",
    residentSalary: "保留現有住院醫收入假設：每個住院醫年度固定係 70,000 美元，冇年度增長，唔會跟 Match 年份或曆年調整。呢個係原有嘅簡化模型假設，唔係今次新加入嘅 PGY 分年級薪酬數據。",
    pgyLadder: "現有模型冇 PGY 分年級薪酬表。同一科、相同訓練路徑下，如果兩個情境都喺退休前完成全部訓練，住院醫階段收入總和就會一樣。",
    salaryScope: "主診醫生收入採用 Doximity《2026 Physician Compensation Report》嘅「Compensation by Specialty」表，以 2025 年調查回覆為基礎。數值係廣義科別平均值，唔係只計冇讀 fellowship 或啱啱畢業嘅醫生；本模型唔會用亞專科薪酬代替普通科別路徑嘅薪酬。報告平均值涵蓋唔同職位、地區同工作量。",
    fixedAttendingPay: (amount: string) => "主診醫生固定平均年收入：{amount}/年，由主診醫生第一年到退休前最後一年都用呢個金額。".replace("{amount}", amount),
    paidYears: (residentYears: number, attendingYears: number, finalYear: number) => "計入 {residentYears} 年住院醫收入同 {attendingYears} 年主診醫生收入；最遲可計薪年份係 {finalYear} 年。".replace("{residentYears}", String(residentYears)).replace("{attendingYears}", String(attendingYears)).replace("{finalYear}", String(finalYear)),
    incompleteTraining: "呢個情境喺退休前完成唔到訓練，只計退休前可計薪嘅住院醫年數，主診醫生收入係零。",
    noAttendingYears: "呢個情境完成訓練後，退休前已經冇主診醫生工作年數，主診醫生收入係零。",
    generatedState: "改輸入後，金額同說明會自動同步更新。",
    totalPreTax: "67 歲退休前稅前總收入",
  },
  hi: {
    ...BASE_COPY.en,
    currencyAria: "मुद्रा",
    title: "रेज़िडेंसी Match देरी आय कैलकुलेटर",
    subtitle:
      "सबसे जल्दी संभव Match और 1, 2 तथा 3 साल की देरी में कर-पूर्व आय और कर-पश्चात रिटायरमेंट खाते के शेष की तुलना करें, 67 साल की उम्र में रिटायरमेंट तक।",
    inputs: "इनपुट",
    specialty: "स्पेशल्टी",
    birthYear: "जन्म वर्ष",
    earliestMatchYear: "सबसे जल्दी संभव Match वर्ष",
    calculate: "गणना करें",
    invalidState: "जन्म वर्ष और Match वर्ष सही सीमा में चुनें।",
    idleState: "नतीजे देखने के लिए गणना करें।",
    earliestScenario: "सबसे जल्दी Match परिदृश्य",
    matchIn: (year: number | string) => `${year || "-"} में Match`,
    scenarioSummary: (
      years: number,
      specialty: string,
      attendingPath: string,
    ) =>
      `नियोजित पथ: ${specialty} residency के ${years} साल, फिर ${attendingPath}${sentenceEndFor(attendingPath, "hi")} Fellowship शामिल नहीं है।`,
    matchedInstead: (year: number) => `अगर ${year} में Match हो`,
    delayTitle: (delay: number) => `${delay} साल की देरी`,
    estimatedLoss: "सबसे जल्दी Match की तुलना में अनुमानित नुकसान",
    showDetails: "विवरण दिखाएँ ▼",
    hideDetails: "विवरण छिपाएँ ▲",
    footerSummaryDisclaimer:
      "केवल शैक्षिक अनुमान। यह कैलकुलेटर कर-पूर्व आय और कर चुकाने के बाद की आय से बनाए गए Roth रिटायरमेंट खाते के शेष की तुलना करता है। यह Match से पहले एक अतिरिक्त साल की आर्थिक लागत (रहने के खर्च) या गैर-आर्थिक प्रभाव नहीं गिनता: वीज़ा और आव्रजन स्थिति की जारी अनिश्चितता, परीक्षाओं और आवेदनों का एक और पूरा चक्र, और व्यक्तिगत व पारिवारिक योजनाओं का टलना।",
    coreAssumptions: "मुख्य मान्यताएँ",
    yearRange: (years: number) => `साल 1 - ${years}:`,
    residencyLink: (specialty: string) => `${specialty} residency`,
    yearAfter: (year: number) => `साल ${year} से:`,
    noFellowship: "Fellowship शामिल नहीं है।",
    compensationDefaults: "मुआवज़े की default values",
    postResidencyIncome: (specialty: string) =>
      `${specialty} residency के बाद income`,
    currencyDisplay:
      "मुद्रा प्रदर्शन: मुख्य राशियाँ अमेरिकी डॉलर में दिखाई जाती हैं। अन्य मुद्राओं के लिए स्थिर संदर्भ दरों पर अनुमानित रूपांतरण भी दिखाया जाता है:",
    roundedFrom: "Rates का reference:",
    cfetsRate: "ExchangeRate-API USD rates, 24 जून 2026 को updated",
    nominalPreTax: "आय कर से पहले की है और स्थिर आधार वेतन पर आधारित है। Roth खाते में कर चुकाने के बाद की आय से योगदान होता है और शेष 2026 की क्रयशक्ति वाले डॉलर में दिखाया जाता है।",
    builtBy: "बनाया:",
    feedback: "प्रतिक्रिया या सुझाव →",

    footerTitle: "गणना मॉडल 2.0",
    footerSummary: "मॉडल 2.0 हर स्पेशल्टी की स्रोत-आधारित औसत वार्षिक आय को पूरे Attending चरण का स्थिर सालाना वेतन मानता है, ताकि अलग-अलग Match वर्षों की कुल आय की तुलना सरल हो। वास्तविक आय करियर के चरण, पद, क्षेत्र और काम की मात्रा के अनुसार बदलती है। करियर की शुरुआत में आय औसत से कम और वरिष्ठ चरण में औसत से अधिक हो सकती है, लेकिन हर डॉक्टर का करियर ऐसा नहीं होता। यह मॉडल इन अंतरों का अनुमान एक ही औसत से लगाता है; इसमें पहले तीन वर्षों का क्रमिक वेतन या हर साल 3% वृद्धि अब शामिल नहीं है।",
    modelLimitations: "आय की गणना एकसमान आधार वेतन पर है; इसमें महँगाई, सालाना वेतन वृद्धि और निवेश का प्रतिफल शामिल नहीं हैं। Roth रिटायरमेंट खाते का अलग अनुमान बताए गए योगदान और बढ़ोतरी के आधार पर लगाया जाता है। कोई भी राशि छूट दर से समायोजित शुद्ध वर्तमान मूल्य या भविष्य की आय या रिटायरमेंट निवेश प्रतिफल की गारंटी नहीं है।",
    modelFormula: "रिटायरमेंट से पहले कुल आय = रेज़िडेंसी की कुल आय + Attending कार्य वर्ष × स्पेशल्टी की स्थिर औसत वार्षिक आय। देरी से नुकसान = पहले Match की कुल आय − देर से Match की कुल आय। Match के इंतज़ार के दौरान आय शून्य मानी गई है। समान रिटायरमेंट उम्र और प्रशिक्षण पूरा करने के लिए पर्याप्त समय होने पर, Match में एक साल की देरी का मतलब आम तौर पर एक Attending कार्य वर्ष की आय कम होना है। हर परिदृश्य की गणना उसकी वास्तविक रिटायरमेंट सीमा के अनुसार होती है।",
    yearCounting: "मौजूदा नियम के अनुसार Match वर्ष से पूरे कैलेंडर वर्ष गिने जाते हैं, 67 वर्ष की उम्र होने से ठीक पहले के वर्ष तक। रिटायरमेंट वर्ष और उसके बाद की कोई आय नहीं गिनी जाती। अगर प्रशिक्षण रिटायरमेंट से पहले पूरा नहीं हो सकता, तो केवल उस सीमा से पहले के रेज़िडेंसी वर्षों का वेतन गिना जाता है; Attending कार्य वर्ष ऋणात्मक नहीं हो सकते।",
    residentSalary: "रेज़िडेंसी वेतन की मौजूदा मान्यता बनी रहती है: हर रेज़िडेंसी वर्ष के लिए स्थिर 70,000 अमेरिकी डॉलर। इसमें सालाना वृद्धि नहीं है और यह Match वर्ष या कैलेंडर वर्ष से नहीं बदलता। यह मूल मॉडल की सरल मान्यता है, नया PGY-स्तरवार वेतन डेटा नहीं।",
    pgyLadder: "मौजूदा मॉडल में अलग-अलग PGY स्तरों की वेतन तालिका नहीं है। इसलिए समान स्पेशल्टी और प्रशिक्षण पथ वाले दोनों परिदृश्यों में, अगर पूरा प्रशिक्षण रिटायरमेंट से पहले हो जाता है, तो रेज़िडेंसी की कुल आय समान होती है।",
    salaryScope: "Attending आय Doximity की 2026 Physician Compensation Report की “Compensation by Specialty” तालिका से ली गई है, जो 2025 के सर्वेक्षण उत्तरों पर आधारित है। ये व्यापक स्पेशल्टी औसत हैं, केवल बिना fellowship वाले या नए स्नातक डॉक्टरों के औसत नहीं। सामान्य स्पेशल्टी पथ के लिए किसी उप-विशेषता का वेतन इस्तेमाल नहीं किया गया है। रिपोर्ट के औसत में अलग-अलग पद, क्षेत्र और काम की मात्रा शामिल हैं।",
    fixedAttendingPay: (amount: string) => "स्थिर औसत Attending आय: {amount} प्रति वर्ष, पहले Attending वर्ष से रिटायरमेंट से पहले के अंतिम वर्ष तक।".replace("{amount}", amount),
    paidYears: (residentYears: number, attendingYears: number, finalYear: number) => "गणना में {residentYears} रेज़िडेंसी वर्ष और {attendingYears} Attending कार्य वर्ष शामिल हैं। आय गिनने का अंतिम पात्र वर्ष {finalYear} है।".replace("{residentYears}", String(residentYears)).replace("{attendingYears}", String(attendingYears)).replace("{finalYear}", String(finalYear)),
    incompleteTraining: "इस परिदृश्य में प्रशिक्षण रिटायरमेंट से पहले पूरा नहीं हो सकता। केवल पात्र रेज़िडेंसी वर्षों की आय गिनी गई है; Attending आय शून्य है।",
    noAttendingYears: "प्रशिक्षण पूरा हो जाता है, लेकिन रिटायरमेंट से पहले कोई Attending कार्य वर्ष नहीं बचता। Attending आय शून्य है।",
    generatedState: "कोई इनपुट बदलने पर राशि और विवरण अपने आप साथ-साथ अपडेट होते हैं।",
    totalPreTax: "रिटायरमेंट (67) से पहले कुल कर-पूर्व आय",
  },
} as const;
