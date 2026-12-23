import React from "react";
import { useLanguage } from "./LanguageContext";
import { privacyPage } from "../languages";

export default function Footer() {
  const { t, language } = useLanguage();

  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <p suppressHydrationWarning>
          © {new Date().getFullYear()} {t.nav.brand}. {t.footer.rights}
        </p>
        <a href={privacyPage(language)}>{t.footer.privacy}</a>
      </div>
    </footer>
  );
}
