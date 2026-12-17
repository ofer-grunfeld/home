// Build-time only: scripts/prerender.mjs uses this to write static HTML for / (he) and /en/ (en).
import React from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import { LanguageProvider } from "./components/LanguageContext";
export { CONTENT_UPDATED } from "./components/LanguageContext";
export { headTags } from "./seo";

export function render(lang: "he" | "en") {
  return renderToString(
    <LanguageProvider initialLanguage={lang}>
      <App />
    </LanguageProvider>
  );
}
