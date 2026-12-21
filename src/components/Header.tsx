import React, { useRef } from "react";
import { useLanguage } from "./LanguageContext";

const sections = ["about", "forensic", "testimonials", "faq", "contact"] as const;

export default function Header() {
  const { t, language } = useLanguage();
  const menu = useRef<HTMLDetailsElement>(null);
  const closeMenu = () => {
    if (menu.current) menu.current.open = false;
  };

  const links = sections.map((id) => (
    <a key={id} href={`#${id}`} onClick={closeMenu}>
      {t.nav[id]}
    </a>
  ));
  const languageLink =
    language === "he" ? (
      <a className="lang" href="/en/" hrefLang="en"><span lang="en">English</span></a>
    ) : (
      <a className="lang" href="/" hrefLang="he"><span lang="he">עברית</span></a>
    );

  return (
    <header className="header">
      <a className="skip" href="#main">{t.nav.skip}</a>
      <div className="wrap header-row">
        <a className="brand serif" href="#main">
          <svg viewBox="0 0 64 64" width="42" height="42" aria-hidden="true">
            <path d="M32 16V50M13 35V23H51V35M22 51H42" stroke="#0b1f3f" strokeWidth="4.2" fill="none" strokeLinejoin="round" strokeLinecap="round" />
            <circle cx="32" cy="13" r="5.5" fill="#0b1f3f" />
            <path d="M4 35.5H22A9 9 0 0 1 4 35.5ZM42 35.5H60A9 9 0 0 1 42 35.5Z" fill="#42557a" />
          </svg>
          {t.nav.brand}
        </a>
        <nav className="nav" aria-label={t.nav.label}>
          {links}
          {languageLink}
        </nav>
        <details
          className="menu"
          ref={menu}
          onKeyDown={(event) => {
            if (event.key !== "Escape" || !menu.current?.open) return;
            closeMenu();
            menu.current.querySelector("summary")?.focus();
          }}
          onBlur={(event) => {
            if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closeMenu();
          }}
        >
          <summary>
            <svg width="22" height="16" viewBox="0 0 22 16" aria-hidden="true">
              <path d="M0 1H22M0 8H22M0 15H22" stroke="currentColor" strokeWidth="2" />
            </svg>
            <span>{t.nav.menu}</span>
          </summary>
          <nav aria-label={t.nav.menu}>
            {links}
            {languageLink}
          </nav>
        </details>
      </div>
    </header>
  );
}
