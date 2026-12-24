import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import { LanguageProvider } from "./components/LanguageContext";
import "./styles.css";

// / is Hebrew and /en/ is English, both prerendered at build with <html lang> set.
// Hydrate in the language the HTML was rendered in; in dev (empty root) use the URL.
const container = document.getElementById("root");
const prerendered = container.hasChildNodes();
const isEnglish = prerendered
  ? document.documentElement.lang === "en"
  : window.location.pathname.startsWith("/en");
const language = isEnglish ? "en" : "he";
const app = (
  <React.StrictMode>
    <LanguageProvider initialLanguage={language}>
      <App />
    </LanguageProvider>
  </React.StrictMode>
);

if (prerendered) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
