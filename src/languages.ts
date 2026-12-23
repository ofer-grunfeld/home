// Every language of the site. A new one needs an entry here, src/strings/<code>.ts, src/privacy/<code>.html
// and its countries in src/countries.ts; the build fails if one of them is missing.
export const LANGUAGES = {
  en: { name: "English", og: "en_US" },
  he: { name: "עברית", og: "he_IL" },
  de: { name: "Deutsch", og: "de_DE" },
  ru: { name: "Русский", og: "ru_RU" },
  fr: { name: "Français", og: "fr_FR" },
  es: { name: "Español", og: "es_ES" },
  it: { name: "Italiano", og: "it_IT" },
  lv: { name: "Latviešu", og: "lv_LV" },
  lt: { name: "Lietuvių", og: "lt_LT" },
  hu: { name: "Magyar", og: "hu_HU" },
  nl: { name: "Nederlands", og: "nl_NL" },
  pl: { name: "Polski", og: "pl_PL" },
  pt: { name: "Português", og: "pt_PT" },
  ro: { name: "Română", og: "ro_RO" },
  uk: { name: "Українська", og: "uk_UA" }
} as const;

export type Language = keyof typeof LANGUAGES;
export const languages = Object.keys(LANGUAGES) as Language[];

// First in the menu; the rest open under "All languages".
export const TOP: Language[] = ["en", "he", "de", "ru", "fr"];

export const direction = (language: Language) => (language === "he" ? "rtl" : "ltr");

// /privacy holds English and Hebrew, and its address is registered with Meta, so it must not move.
export const privacyPage = (language: Language) =>
  language === "en" ? "/privacy" : language === "he" ? "/privacy#he" : `/${language}/privacy`;
