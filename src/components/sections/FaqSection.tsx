import React from "react";
import { useLanguage, CONTENT_UPDATED } from "../LanguageContext";

export default function FaqSection() {
  const { t, language } = useLanguage();
  const updated = new Intl.DateTimeFormat(language === "en" ? "en-GB" : language, {
    dateStyle: "long",
    timeZone: "UTC"
  }).format(new Date(CONTENT_UPDATED));
  const last = t.faq.items.length - 1;

  return (
    <section id="faq" className="faq" aria-labelledby="faq-title">
      <div className="wrap faq-row">
        <div className="faq-head">
          <h2 id="faq-title" className="title">{t.faq.title}</h2>
          <p>
            {t.faq.updated}: <time dateTime={CONTENT_UPDATED}>{updated}</time>
          </p>
        </div>
        <div className="faq-list">
          {t.faq.items.map((item, index) => (
            <details key={item.question} id={index === last ? "verify" : undefined}>
              <summary>
                <h3>{item.question}</h3>
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
