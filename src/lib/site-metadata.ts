import { locales, type Locale } from "@/i18n/config";

export const SITE_ORIGIN = "https://www.nascente.app";
export function localizedAlternates(locale: Locale, suffix = "") {
  return {
    canonical: `${SITE_ORIGIN}/${locale}${suffix}`,
    languages: Object.fromEntries(locales.map((lang) => [lang, `${SITE_ORIGIN}/${lang}${suffix}`]))
  };
}
