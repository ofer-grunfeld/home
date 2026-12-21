import React from "react";
import { useLanguage } from "../LanguageContext";
import folders from "../../assets/hero-folders.webp";
import foldersPhone from "../../assets/hero-folders-phone.webp";

export default function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="hero">
      <picture>
        <source media="(max-width: 900px)" srcSet={foldersPhone} width={700} height={875} />
        <img src={folders} width={900} height={700} alt="" />
      </picture>
      <div className="wrap hero-row">
        <div className="hero-text">
          <h1>
            {t.hero.title.map((line) => (
              <React.Fragment key={line}>
                <span>{line}</span>{" "}
              </React.Fragment>
            ))}
          </h1>
          <p>{t.hero.subtitle}</p>
          <a className="btn btn-white" href="#contact">{t.hero.primaryCta}</a>
        </div>
      </div>
    </section>
  );
}
