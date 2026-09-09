export type CurrencyCode = "USD" | "CNY" | "CAD" | "PKR" | "TWD" | "HKD" | "INR";

export type CurrencyConfig = {
  code: CurrencyCode;
  label: string;
  exchangeRate: number;
  note: string;
};

export const USD_TO_CNY = 6.8;
export const USD_TO_CAD = 1.42;
export const USD_TO_PKR = 278.5;
export const USD_TO_TWD = 31.7;
export const USD_TO_HKD = 7.84;
export const USD_TO_INR = 94.8;

export const CURRENCY_RATE_SUMMARY =
  "1 USD = RMB 6.8, CA$1.42, ₨278.5, NT$31.7, HK$7.84, ₹94.8";

export const CURRENCIES = {
  USD: {
    code: "USD",
    label: "USD",
    exchangeRate: 1,
    note: "Primary amounts are displayed in U.S. dollars; earnings and Roth balances use their stated valuation bases.",
  },
  CNY: {
    code: "CNY",
    label: "人民币",
    exchangeRate: USD_TO_CNY,
    note: "Approximate RMB conversion uses 1 USD = RMB 6.8.",
  },
  CAD: {
    code: "CAD",
    label: "Canadian dollar",
    exchangeRate: USD_TO_CAD,
    note: "Approximate Canadian-dollar conversion uses 1 USD = CA$1.42.",
  },
  PKR: {
    code: "PKR",
    label: "پاکستانی روپیہ",
    exchangeRate: USD_TO_PKR,
    note: "Approximate Pakistani-rupee conversion uses 1 USD = PKR 278.5.",
  },
  TWD: {
    code: "TWD",
    label: "新臺幣",
    exchangeRate: USD_TO_TWD,
    note: "Approximate New Taiwan dollar conversion uses 1 USD = NT$31.7.",
  },
  HKD: {
    code: "HKD",
    label: "港幣",
    exchangeRate: USD_TO_HKD,
    note: "Approximate Hong Kong dollar conversion uses 1 USD = HK$7.84.",
  },
  INR: {
    code: "INR",
    label: "भारतीय रुपया",
    exchangeRate: USD_TO_INR,
    note: "Approximate Indian-rupee conversion uses 1 USD = INR 94.8.",
  },
} satisfies Record<CurrencyCode, CurrencyConfig>;

export function convertUsd(valueUsd: number, currency: CurrencyConfig) {
  return valueUsd * currency.exchangeRate;
}

export function formatUsd(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

// Numeric part of the Chinese "万美元" display; never use this rounded value
// as an input to income, investment, or currency calculations.
export function formatUsdWan(valueUsd: number) {
  return new Intl.NumberFormat("zh-CN", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 1,
  }).format(valueUsd / 10_000);
}

export function formatApproxCny(valueUsd: number) {
  const valueCny = convertUsd(valueUsd, CURRENCIES.CNY);

  if (valueCny >= 100_000_000) {
    return `约人民币 ${(valueCny / 100_000_000).toFixed(1)} 亿`;
  }

  if (valueCny >= 10_000) {
    return `约人民币 ${Math.round(valueCny / 10_000)} 万`;
  }

  return `约人民币 ${new Intl.NumberFormat("zh-CN", {
    maximumFractionDigits: 0,
  }).format(valueCny)}`;
}

function formatWholeNumber(value: number) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(value);
}

function formatApproxCad(valueUsd: number) {
  const valueCad = convertUsd(valueUsd, CURRENCIES.CAD);

  if (valueCad >= 1_000_000) {
    return `about CA$${(valueCad / 1_000_000).toFixed(1)} million`;
  }

  return `about CA$${formatWholeNumber(valueCad)}`;
}

function formatApproxPkr(valueUsd: number) {
  const valuePkr = convertUsd(valueUsd, CURRENCIES.PKR);

  if (valuePkr >= 1_000_000_000) {
    return `تقریباً ${(valuePkr / 1_000_000_000).toFixed(1)} ارب پاکستانی روپیہ`;
  }

  if (valuePkr >= 10_000_000) {
    return `تقریباً ${(valuePkr / 10_000_000).toFixed(1)} کروڑ پاکستانی روپیہ`;
  }

  if (valuePkr >= 100_000) {
    return `تقریباً ${(valuePkr / 100_000).toFixed(1)} لاکھ پاکستانی روپیہ`;
  }

  return `تقریباً ${formatWholeNumber(valuePkr)} پاکستانی روپیہ`;
}

function formatApproxTraditionalChineseCurrency(
  valueUsd: number,
  exchangeRate: number,
  label: string,
) {
  const valueLocal = valueUsd * exchangeRate;

  if (valueLocal >= 100_000_000) {
    return `約${label} ${(valueLocal / 100_000_000).toFixed(1)} 億元`;
  }

  if (valueLocal >= 10_000) {
    return `約${label} ${formatWholeNumber(valueLocal / 10_000)} 萬元`;
  }

  return `約${label} ${formatWholeNumber(valueLocal)} 元`;
}

function formatApproxInr(valueUsd: number) {
  const valueInr = convertUsd(valueUsd, CURRENCIES.INR);

  if (valueInr >= 10_000_000) {
    return `लगभग ₹${(valueInr / 10_000_000).toFixed(1)} करोड़`;
  }

  if (valueInr >= 100_000) {
    return `लगभग ₹${(valueInr / 100_000).toFixed(1)} लाख`;
  }

  return `लगभग ₹${formatWholeNumber(valueInr)}`;
}

export function formatCurrency(valueUsd: number, currency: CurrencyConfig) {
  switch (currency.code) {
    case "CNY":
      return formatApproxCny(valueUsd);
    case "CAD":
      return formatApproxCad(valueUsd);
    case "PKR":
      return formatApproxPkr(valueUsd);
    case "TWD":
      return formatApproxTraditionalChineseCurrency(
        valueUsd,
        USD_TO_TWD,
        "新臺幣",
      );
    case "HKD":
      return formatApproxTraditionalChineseCurrency(
        valueUsd,
        USD_TO_HKD,
        "港幣",
      );
    case "INR":
      return formatApproxInr(valueUsd);
    case "USD":
      return formatUsd(valueUsd);
  }
}

export function formatPrimaryCurrency(valueUsd: number, currency: CurrencyConfig) {
  void currency;
  return formatUsd(valueUsd);
}

export function formatSecondaryCurrency(
  valueUsd: number,
  currency: CurrencyConfig,
) {
  if (currency.code === "USD") {
    return null;
  }

  return formatCurrency(valueUsd, currency);
}
