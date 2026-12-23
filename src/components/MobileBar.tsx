import React, { useEffect, useState } from "react";
import { useLanguage } from "./LanguageContext";
import { contactData, whatsappLink } from "./links";

// Phones only (see styles.css). Hidden while the hero button or the contact section is on screen,
// so the same action is never offered twice at once.
export default function MobileBar() {
  const { t, language } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const targets = [".hero", "#contact"].map((s) => document.querySelector(s));
    const onScreen = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? onScreen.add(e.target) : onScreen.delete(e.target)));
      setVisible(onScreen.size === 0);
    });
    targets.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mobile-bar" hidden={!visible}>
      <a href={whatsappLink(language, t)} target="_blank" rel="noreferrer">{t.contact.whatsapp}</a>
      <a href={`tel:${contactData.phoneLink}`}>{t.contact.call}</a>
    </div>
  );
}
