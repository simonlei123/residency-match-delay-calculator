export type CurrencyCode = "USD" | "CNY";

export type CurrencyConfig = {
  code: CurrencyCode;
  label: string;
  exchangeRate: number;
  note: string;
};

export const USD_TO_CNY = 6.8;

export const CURRENCIES = {
  USD: {
    code: "USD",
    label: "USD",
    exchangeRate: 1,
    note: "Displayed in nominal pre-tax U.S. dollars.",
  },
  CNY: {
    code: "CNY",
    label: "人民币",
    exchangeRate: USD_TO_CNY,
    note: "Approximate RMB conversion uses 1 USD = RMB 6.8.",
  },
} satisfies Record<CurrencyCode, CurrencyConfig>;

export function formatUsd(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}

export function formatApproxCny(valueUsd: number) {
  const valueCny = Math.round(valueUsd * USD_TO_CNY);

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

export function formatCurrency(valueUsd: number, currency: CurrencyConfig) {
  if (currency.code === "CNY") {
    return formatApproxCny(valueUsd);
  }

  return formatUsd(valueUsd);
}

export function formatPrimaryCurrency(valueUsd: number, currency: CurrencyConfig) {
  void currency;
  return formatUsd(valueUsd);
}

export function formatSecondaryCurrency(
  valueUsd: number,
  currency: CurrencyConfig,
) {
  if (currency.code !== "CNY") {
    return null;
  }

  return formatApproxCny(valueUsd);
}
