import { languages, type Language } from "./languages";

// Country (ISO code) to the page its visitors get at ofergrunfeld.com. A country that is not here gets English.
// Where a country speaks several of our languages, the visitor's browser picks among them; the first is the default.
export const COUNTRIES: Record<string, Language[]> = {
  IL: ["he"],
  DE: ["de"], AT: ["de"], LI: ["de"],
  CH: ["de", "fr", "it"], BE: ["nl", "fr", "de"], LU: ["fr", "de", "pt"], CA: ["en", "fr"],
  FR: ["fr"], MC: ["fr"],
  RU: ["ru"], BY: ["ru"], KZ: ["ru"], KG: ["ru"],
  UA: ["uk"], PL: ["pl"], LV: ["lv"], LT: ["lt"], HU: ["hu"],
  RO: ["ro"], MD: ["ro", "ru"],
  IT: ["it"], SM: ["it"], VA: ["it"],
  NL: ["nl"], SR: ["nl"],
  PT: ["pt"], BR: ["pt"], AO: ["pt"], MZ: ["pt"], CV: ["pt"],
  ES: ["es"], AD: ["es"], MX: ["es"], AR: ["es"], CL: ["es"], CO: ["es"], PE: ["es"], UY: ["es"], PY: ["es"],
  BO: ["es"], EC: ["es"], VE: ["es"], CR: ["es"], PA: ["es"], GT: ["es"], HN: ["es"], NI: ["es"], SV: ["es"],
  CU: ["es"], DO: ["es"], PR: ["es"]
};

export function languageFor(country: string | null | undefined, acceptLanguage: string | null | undefined): Language {
  const options = COUNTRIES[(country ?? "").toUpperCase()] ?? ["en"];
  if (options.length === 1) return options[0];
  // Browsers list languages best first, so the q values can be ignored.
  const wanted = (acceptLanguage ?? "").toLowerCase().split(",").map((part) => part.trim().slice(0, 2));
  return (wanted.find((code) => options.includes(code as Language)) as Language) ?? options[0];
}

for (const code of Object.values(COUNTRIES).flat()) {
  if (!languages.includes(code)) throw new Error(`countries.ts: no page in "${code}"`);
}
