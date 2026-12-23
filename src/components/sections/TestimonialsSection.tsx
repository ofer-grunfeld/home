import React from "react";
import { useLanguage } from "../LanguageContext";

const isHebrew = (text: string) => /[\u0590-\u05FF]/.test(text);
const langProps = (text: string) =>
  isHebrew(text) ? { lang: "he", dir: "rtl" } : { lang: "en", dir: "ltr" };

function Letter({ item, labels, className = "" }) {
  // Each page shows every review in its own language; a translated one says so and keeps the original.
  const quote = item.translation ?? item.quote;

  return (
    <figure className={`letter ${className}`}>
      <blockquote {...langProps(quote)}>{quote}</blockquote>
      <figcaption dir={langProps(quote).dir}>
        <strong><bdi>{item.translationAuthor ?? item.author}</bdi></strong>
        {item.translation ? <span>({labels.translated})</span> : null}
        <span>{item.role}</span>
        {item.translation ? (
          <details className="original">
            <summary>{labels.original}</summary>
            <p {...langProps(item.quote)}>{item.quote}</p>
          </details>
        ) : null}
      </figcaption>
    </figure>
  );
}

export default function TestimonialsSection() {
  const { t } = useLanguage();
  const { items, lead, more, title } = t.testimonials;
  const first = lead.map((author) => items.find((item) => item.author === author));
  // Longest first: the detailed ones say the most.
  const others = items
    .filter((item) => !lead.includes(item.author))
    .sort((a, b) => b.quote.length - a.quote.length);

  return (
    <section id="testimonials" className="testimonials" aria-labelledby="testimonials-title">
      <div className="wrap">
        <h2 id="testimonials-title" className="title">{title}</h2>
        <div className="letters">
          {first.map((item, index) => (
            <Letter key={item.author} item={item} labels={t.testimonials} className={`sheet on-navy ${index === 0 ? "letter-lead" : ""} ${index === 0 && item.quote.length < 200 ? "is-short" : ""}`} />
          ))}
        </div>
        <details className="more">
          <summary>{others.length} {more}</summary>
          <div className="more-letters">
            {others.map((item) => (
              <Letter key={item.author} item={item} labels={t.testimonials} />
            ))}
          </div>
        </details>
      </div>
    </section>
  );
}
