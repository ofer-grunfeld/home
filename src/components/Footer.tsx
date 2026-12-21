import React from "react";
import { useLanguage } from "./LanguageContext";

export default function Footer() {
  const { t, language } = useLanguage();

  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <p suppressHydrationWarning>
          © {new Date().getFullYear()} {t.nav.brand}. {t.footer.rights}
        </p>
        <a href={language === "he" ? "/privacy#he" : "/privacy"}>{t.footer.privacy}</a>
      </div>
    </footer>
  );
}
