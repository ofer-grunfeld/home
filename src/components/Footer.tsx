import React from "react";
import { useLanguage } from "./LanguageContext";

export default function Footer() {
  const { t } = useLanguage();
  const copyrightYears = `1993-${new Date().getFullYear()}`;

  return (
    <footer className="footer surface">
      <div className="footer-brand serif">{t.nav.brand}</div>
      <p>{t.contactData.address}</p>
      <div className="footer-links">
        <a href="/privacy">{t.footer.privacy}</a>
      </div>
      <p suppressHydrationWarning>{copyrightYears} {t.nav.brand}. {t.footer.rights}</p>
    </footer>
  );
}
