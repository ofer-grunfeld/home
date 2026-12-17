import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "./LanguageContext";

const navItems = [
  { key: "forensic", labelKey: "forensic" },
  { key: "about", labelKey: "about" },
  { key: "testimonials", labelKey: "testimonials" },
  { key: "contact", labelKey: "contact" }
];

// Same glyph as public/icon.svg (the favicon).
function ScaleMark() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className="scale-mark" fill="currentColor">
      <rect x="28" y="8" width="8" height="40" rx="1" />
      <rect x="8" y="12" width="48" height="4" rx="1" />
      <rect x="16" y="48" width="32" height="8" rx="1.5" />
      <path d="M9 16h6l5 16H4zM49 16h6l5 16H44z" />
    </svg>
  );
}

export default function Navigation({
  activeSection,
  onNavigate,
  onContactClick
}) {
  const { t, language } = useLanguage();
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMobileNavigate = (key) => {
    onNavigate(key);
    setMobileMenuOpen(false);
  };

  return (
    <header className="top-nav-wrapper">
      <div className="top-nav surface">
        <button
          className="brand"
          type="button"
          onClick={() => onNavigate("hero")}
          aria-label={t.nav.brand}
        >
          <span className="brand-icon">
            <ScaleMark />
          </span>
          <span className="brand-text serif">{t.nav.brand}</span>
        </button>

        <nav className="desktop-nav" aria-label="Primary">
          {navItems.map((item) => (
            <button
              key={item.key}
              type="button"
              className={`nav-link ${activeSection === item.key ? "is-active" : ""}`}
              onClick={() => onNavigate(item.key)}
            >
              {t.nav[item.labelKey]}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <div className="language-switch" role="group" aria-label="Language selection">
            <a
              className={`lang-choice ${language === "en" ? "is-active" : ""}`}
              href="/en/"
              hrefLang="en"
              lang="en"
              aria-current={language === "en" ? "page" : undefined}
            >
              EN
            </a>
            <a
              className={`lang-choice ${language === "he" ? "is-active" : ""}`}
              href="/"
              hrefLang="he"
              lang="he"
              aria-current={language === "he" ? "page" : undefined}
            >
              עב
            </a>
          </div>

          <button className="cta-btn small" type="button" onClick={onContactClick}>
            {t.nav.consultation}
          </button>

          <button
            className="icon-btn mobile-menu-btn"
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={isMobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
          >
            {isMobileMenuOpen ? "×" : "="}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen ? (
          <motion.nav
            className="mobile-nav surface"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <div className="mobile-nav-sections">
              {navItems.map((item) => (
                <button key={item.key} type="button" onClick={() => handleMobileNavigate(item.key)}>
                  {t.nav[item.labelKey]}
                </button>
              ))}
            </div>

            <div className="mobile-nav-tools">
              <div className="mobile-language-switch" role="group" aria-label="Language selection">
                <a
                  className={`mobile-lang-btn ${language === "en" ? "is-active" : ""}`}
                  href="/en/"
                  hrefLang="en"
                  lang="en"
                  aria-current={language === "en" ? "page" : undefined}
                >
                  EN
                </a>
                <a
                  className={`mobile-lang-btn ${language === "he" ? "is-active" : ""}`}
                  href="/"
                  hrefLang="he"
                  lang="he"
                  aria-current={language === "he" ? "page" : undefined}
                >
                  עב
                </a>
              </div>
              <button
                type="button"
                className="cta-btn"
                onClick={() => {
                  onContactClick();
                  setMobileMenuOpen(false);
                }}
              >
                {t.nav.consultation}
              </button>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
