import React from "react";
import { useLanguage } from "../LanguageContext";
import { LEAD, reviews, type Review } from "../../reviews";
import { direction } from "../../languages";

// Each page shows every review in its own language; a translated one says so and keeps the original.
function Letter({ review, className = "" }: { review: Review; className?: string }) {
  const { t, language } = useLanguage();
  const { translated, original } = t.testimonials;
  const { place, text } = t.testimonials.reviews[review.id];
  const { author } = review;

  return (
    <figure className={`letter ${className}`}>
      <blockquote>{text ?? review.quote}</blockquote>
      <figcaption>
        <strong><bdi>{typeof author === "string" ? author : language === "he" ? author.he : author.latin}</bdi></strong>
        {text ? <span>({translated})</span> : null}
        <span>{place}</span>
        {text ? (
          <details className="original">
            <summary>{original[review.lang]}</summary>
            <p lang={review.lang} dir={direction(review.lang)}>{review.quote}</p>
          </details>
        ) : null}
      </figcaption>
    </figure>
  );
}

export default function TestimonialsSection() {
  const { t } = useLanguage();
  const { more, title } = t.testimonials;
  const first = LEAD.map((id) => reviews.find((review) => review.id === id));
  // Longest first: the detailed ones say the most.
  const others = reviews
    .filter((review) => !LEAD.includes(review.id))
    .sort((a, b) => b.quote.length - a.quote.length);

  return (
    <section id="testimonials" className="testimonials" aria-labelledby="testimonials-title">
      <div className="wrap">
        <h2 id="testimonials-title" className="title">{title}</h2>
        <div className="letters">
          {first.map((review, index) => (
            <Letter key={review.id} review={review} className={`sheet on-navy ${index === 0 ? "letter-lead" : ""}`} />
          ))}
        </div>
        <details className="more">
          <summary>{more.replace("{n}", String(others.length))}</summary>
          <div className="more-letters">
            {others.map((review) => (
              <Letter key={review.id} review={review} />
            ))}
          </div>
        </details>
      </div>
    </section>
  );
}
