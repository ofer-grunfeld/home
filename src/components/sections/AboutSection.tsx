import React from "react";
import { useLanguage } from "../LanguageContext";
import FolderTab from "../FolderTab";
import portrait from "../../assets/ofer.webp";

export default function AboutSection() {
  const { t } = useLanguage();
  const { about } = t;

  // The last FAQ item is the full "how can I verify this?" answer.
  const openVerifyAnswer = () => {
    const answer = document.getElementById("verify") as HTMLDetailsElement | null;
    if (answer) answer.open = true;
  };

  return (
    <section id="about" className="about" aria-labelledby="about-name">
      <div className="wrap about-row">
        <img className="portrait" src={portrait} width={300} height={452} alt={about.name} />
        <div className="about-text">
          <h2 id="about-name">{about.name}</h2>
          <p className="role">{about.role}</p>
          <ul className="ledger">
            {about.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </div>
        <div className="check paper-tab">
          <FolderTab>
            <h2>{about.checkTitle}</h2>
          </FolderTab>
          <div className="check-body">
            <p>{about.checkText}</p>
            <p className="license sheet">
              <span>{about.licenseLabel}</span> <strong>{about.license}</strong>
            </p>
            <a className="link" href="#verify" onClick={openVerifyAnswer}>{about.checkMore}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
