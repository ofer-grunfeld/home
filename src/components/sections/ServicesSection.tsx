import React from "react";
import { useLanguage } from "../LanguageContext";
import FolderTab from "../FolderTab";

// x, y, label key, filled (an heir)
const people = [
  [50, 10, "grandmother"],
  [210, 10, "grandfather"],
  [18, 126, "uncle"],
  [243, 126, "mother"],
  [18, 244, "heir"],
  [168, 244, "heir"],
  [318, 244, "heir"]
] as const;

function FamilyTree({ labels }) {
  return (
    <svg className="tree" viewBox="16 8 428 296" role="img" aria-label={labels.label}>
      <path d="M175 37H209M175 42H209" stroke="#0b1f3f" strokeWidth="1.5" />
      <path d="M192 42V100M80 126V100H305V126M80 184V244M305 184V218M230 244V218H380V244" fill="none" stroke="#465773" strokeWidth="2" />
      {people.map(([x, y, key], index) => {
        const heir = key === "heir";
        return (
          <g key={index}>
            <rect x={x} y={y} width="124" height="58" fill={heir ? "#0b1f3f" : "#fff"} stroke="#0b1f3f" strokeWidth="1.5" />
            <text x={x + 62} y={y + 27} textAnchor="middle" fill={heir ? "#fff" : "#0b1f3f"}>{labels[key]}</text>
            <path d={`M${x + 16} ${y + 43}h92`} stroke="#89919d" strokeWidth="1.5" />
          </g>
        );
      })}
    </svg>
  );
}

const tones = ["f-800", "f-slate", "f-grey", "f-paper"];

export default function ServicesSection() {
  const { t } = useLanguage();
  const [first, ...rest] = t.forensic.services;

  return (
    <section id="forensic" className="services" aria-labelledby="services-title">
      <div className="wrap">
        <h2 id="services-title" className="title">{t.forensic.title}</h2>
        <div className="services-grid">
          <article className="folder folder-lead f-navy">
            <div className="papers" aria-hidden="true" />
            <FolderTab>
              <h3>{first.title}</h3>
            </FolderTab>
            <div className="folder-body">
              <p>{first.description}</p>
              <div className="sheet on-navy tree-sheet">
                <FamilyTree labels={t.forensic.tree} />
              </div>
            </div>
          </article>
          <div className="drawer">
            {rest.map((service, index) => (
              <article key={service.title} className={`folder ${tones[index]}`} style={{ "--step": index } as React.CSSProperties}>
                <div className="papers" aria-hidden="true" />
                <FolderTab>
                  <h3>{service.title}</h3>
                </FolderTab>
                <div className="folder-body">
                  <p>{service.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
