import en from "./calculator-locales/en.json" with { type: "json" };
import zh from "./calculator-locales/zh.json" with { type: "json" };
import zhTW from "./calculator-locales/zhTW.json" with { type: "json" };
import zhHK from "./calculator-locales/zhHK.json" with { type: "json" };
import hi from "./calculator-locales/hi.json" with { type: "json" };
import ur from "./calculator-locales/ur.json" with { type: "json" };
import type { InterfaceLocale } from "./copy";
import type { Specialty } from "./specialties";

export type CalculatorCopy = Record<keyof typeof en, string>;
export const CALCULATOR_COPY: Record<InterfaceLocale, CalculatorCopy> = {
  en, zh, zhTW: zhTW.copy, zhHK: zhHK.copy, hi: hi.copy, ur: ur.copy,
};

type SpecialtyText = { label: string; path: string };
const LOCALIZED_SPECIALTIES: Record<Exclude<InterfaceLocale, "en" | "zh">, Record<string, SpecialtyText>> = {
  zhTW: zhTW.specialties, zhHK: zhHK.specialties, hi: hi.specialties, ur: ur.specialties,
};

export function localizedSpecialty(specialty: Specialty, locale: InterfaceLocale): SpecialtyText {
  if (locale === "en" || locale === "zh") {
    return { label: specialty.labels[locale], path: specialty.attendingPaths[locale] };
  }
  const text = LOCALIZED_SPECIALTIES[locale][specialty.id];
  if (!text) throw new Error(`Missing specialty translation: ${locale}/${specialty.id}`);
  return text;
}

export function fillTemplate(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => {
    if (!(key in values)) throw new Error(`Missing template value: ${key}`);
    return String(values[key]);
  });
}
