import React from "react";
import { useLanguage } from "../LanguageContext";

export default function FaqSection() {
  const { t } = useLanguage();

  return (
    <section id="faq" className="section section-faq">
      <div className="container">
        <div className="section-head">
          <span className="section-kicker">{t.faq.kicker}</span>
          <h2 className="section-title serif">{t.faq.title}</h2>
        </div>

        <div className="faq-list">
          {t.faq.items.map((item) => (
            <article key={item.question} className="faq-item surface">
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
