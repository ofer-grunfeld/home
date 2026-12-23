import React from "react";
import { useLanguage } from "./LanguageContext";
import Dropdown from "./Dropdown";
import { LANGUAGES, TOP, languages, type Language } from "../languages";

const rest = languages.filter((code) => !TOP.includes(code));

export default function LanguageMenu() {
  const { t, language } = useLanguage();
  const item = (code: Language) => (
    <li key={code}>
      <a href={`/${code}/`} hrefLang={code} aria-current={code === language ? "page" : undefined}>
        <span lang={code}>{LANGUAGES[code].name}</span>
      </a>
    </li>
  );

  return (
    <Dropdown
      className="languages"
      label={`${t.language.label}: ${LANGUAGES[language].name}`}
      summary={
        <>
          <svg width="21" height="21" viewBox="0 0 21 21" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="9" />
            <path d="M1.5 10.5h18M10.5 1.5c5.4 5.6 5.4 12.4 0 18M10.5 1.5c-5.4 5.6-5.4 12.4 0 18" />
          </svg>
          <span className="language-name">{LANGUAGES[language].name}</span>
          <span className="language-code">{language}</span>
        </>
      }
    >
      <nav className="languages-panel" aria-label={t.language.label}>
        {/* A page in a language outside the top five lists its own language first. */}
        <ul>{(TOP.includes(language) ? TOP : [language, ...TOP]).map(item)}</ul>
        <details>
          <summary>{t.language.all}</summary>
          <ul>{rest.filter((code) => code !== language).map(item)}</ul>
        </details>
      </nav>
    </Dropdown>
  );
}
