export const locales = ["pt", "en"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "pt";

/** Um valor com tradução em cada idioma do site. */
export type Localized<T = string> = Record<Locale, T>;

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Resolve um valor localizado para o idioma atual. */
export function t<T>(value: Localized<T>, locale: Locale): T {
  return value[locale];
}

export const htmlLang: Record<Locale, string> = {
  pt: "pt-BR",
  en: "en",
};
