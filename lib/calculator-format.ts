import type { InterfaceLocale } from "./copy";

export function usesWan(locale: InterfaceLocale) {
  return locale === "zh" || locale === "zhTW" || locale === "zhHK";
}

export function calculatorUnit(locale: InterfaceLocale) {
  return locale === "zh" ? "万美元" : usesWan(locale) ? "萬美元" : "USD";
}

// Formatting alone changes scale. Model inputs and arithmetic always remain USD.
export function formatCalculatorNumber(valueUsd: number, locale: InterfaceLocale) {
  const wan = usesWan(locale);
  return new Intl.NumberFormat(wan ? "zh-CN" : "en-US", {
    maximumFractionDigits: wan ? 1 : 0,
  }).format(valueUsd / (wan ? 10_000 : 1));
}

export function formatCalculatorAmount(valueUsd: number, locale: InterfaceLocale) {
  const number = formatCalculatorNumber(valueUsd, locale);
  return `$${number}${usesWan(locale) ? calculatorUnit(locale) : ""}`;
}

export const HTML_LANGUAGES: Record<InterfaceLocale, string> = {
  en: "en", zh: "zh-CN", zhTW: "zh-TW", zhHK: "zh-HK", hi: "hi-IN", ur: "ur-PK",
};
