import React, { createContext, useContext, useMemo } from "react";
import type { Language } from "../languages";
import type { Strings } from "../strings/types";

// Date the page text last changed. Bump it with any content edit; the build copies it into sitemap.xml and llms.txt.
export const CONTENT_UPDATED = "2026-12-23";

const LanguageContext = createContext<{ language: Language; t: Strings } | null>(null);

type Props = { language: Language; strings: Strings; children: React.ReactNode };

// Each page is built in one language; switching languages is a link.
export function LanguageProvider({ language, strings, children }: Props) {
  const value = useMemo(() => ({ language, t: strings }), [language, strings]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
}
