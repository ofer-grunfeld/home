import React from "react";
import { useLanguage, CONTENT_UPDATED } from "../LanguageContext";

export default function FaqSection() {
  const { t, language } = useLanguage();
  const updated = new Intl.DateTimeFormat(language === "he" ? "he-IL" : "en-GB", {
    dateStyle: "long",
    timeZone: "UTC"
  }).format(new Date(CONTENT_UPDATED));

  return (
    <section id="faq" className="section section-faq">
      <div className="container">
        <div className="section-head">
          <span className="section-kicker">{t.faq.kicker}</span>
          <h2 className="section-title serif">{t.faq.title}</h2>
        </div>

        <div className="faq-list">
          {t.faq.items.map((item) => (
            <details key={item.question} className="faq-item">
              <summary>
                <h3>{item.question}</h3>
                <span className="faq-icon" aria-hidden="true" />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>

        <p className="faq-updated">
          {t.faq.updated}: <time dateTime={CONTENT_UPDATED}>{updated}</time>
        </p>
      </div>
    </section>
  );
}
