import React from "react";
import { useLanguage } from "./LanguageContext";
import Dropdown from "./Dropdown";
import LanguageMenu from "./LanguageMenu";

const sections = ["about", "forensic", "testimonials", "faq", "contact"] as const;

export default function Header() {
  const { t } = useLanguage();
  const links = sections.map((id) => (
    <a key={id} href={`#${id}`}>
      {t.nav[id]}
    </a>
  ));

  return (
    <header className="header">
      <a className="skip" href="#main">{t.nav.skip}</a>
      <div className="wrap header-row">
        <a className="brand serif" href="#main">
          {t.nav.brand}
        </a>
        <nav className="nav" aria-label={t.nav.label}>
          {links}
        </nav>
        <LanguageMenu />
        <Dropdown
          className="menu"
          summary={
            <>
              <svg width="22" height="16" viewBox="0 0 22 16" aria-hidden="true">
                <path d="M0 1H22M0 8H22M0 15H22" stroke="currentColor" strokeWidth="2" />
              </svg>
              <span>{t.nav.menu}</span>
            </>
          }
        >
          <nav aria-label={t.nav.menu}>{links}</nav>
        </Dropdown>
      </div>
    </header>
  );
}
