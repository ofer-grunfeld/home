import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import { LanguageProvider } from "./components/LanguageContext";
import { LANGUAGES, direction, type Language } from "./languages";
import type { Strings } from "./strings/types";
import "./styles.css";

// Each language is its own file, so a page loads only its own text.
const files = import.meta.glob<{ default: Strings }>(["./strings/*.ts", "!./strings/types.ts"]);

// Every page is prerendered with its language in <html lang>. In dev the root is empty, so use the address.
const container = document.getElementById("root");
const prerendered = container.hasChildNodes();
const code = prerendered ? document.documentElement.lang : window.location.pathname.split("/")[1];
const language: Language = code in LANGUAGES ? (code as Language) : "en";

files[`./strings/${language}.ts`]().then(({ default: strings }) => {
  const app = (
    <React.StrictMode>
      <LanguageProvider language={language} strings={strings}>
        <App />
      </LanguageProvider>
    </React.StrictMode>
  );

  if (prerendered) {
    hydrateRoot(container, app);
  } else {
    document.documentElement.lang = language;
    document.documentElement.dir = direction(language);
    createRoot(container).render(app);
  }
});
