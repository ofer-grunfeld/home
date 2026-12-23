// Build-time only: scripts/prerender.mjs uses this to write the static HTML of every language.
import React from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import { LanguageProvider } from "./components/LanguageContext";
import type { Language } from "./languages";
import { strings } from "./seo";
export { CONTENT_UPDATED } from "./components/LanguageContext";
export { LANGUAGES, direction, languages, privacyPage } from "./languages";
export { SITE, alternates, headTags, pageUrl, strings } from "./seo";
import "./countries";

export function render(language: Language) {
  return renderToString(
    <LanguageProvider language={language} strings={strings[language]}>
      <App />
    </LanguageProvider>
  );
}
