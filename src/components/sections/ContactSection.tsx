import React from "react";
import { useLanguage } from "../LanguageContext";
import FolderTab from "../FolderTab";
import { contactData, mapQuery, whatsappLink } from "../links";

export default function ContactSection() {
  const { t, language } = useLanguage();
  const { contact } = t;
  const map = encodeURIComponent(mapQuery(language));
  const inIsrael = language === "he";

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="wrap contact-row">
        <div>
          <h2 id="contact-title" className="title">{contact.title}</h2>
          <p className="contact-text">{contact.text}</p>
          <p className="phone serif">
            <a href={`tel:${contactData.phoneLink}`} dir="ltr">{inIsrael ? contactData.phoneInIsrael : contactData.phone}</a>
          </p>
          <div className="contact-actions">
            <a className="btn btn-white" href={whatsappLink(language, t)} target="_blank" rel="noreferrer">{contact.whatsapp}</a>
            <a className="btn btn-line" href={`tel:${contactData.phoneLink}`}>{contact.call}</a>
          </div>
          {contact.answersIn ? <p className="answers-in">{contact.answersIn}</p> : null}
        </div>
        <div className="folder f-paper office">
          <FolderTab>
            <h3>{contact.office}</h3>
          </FolderTab>
          <dl className="folder-body ledger">
            <div>
              <dt>{contact.addressLabel}</dt>
              <dd>
                {contact.address}
                <span className="maps" dir="ltr">
                  <a className="link" href={`https://www.google.com/maps/search/?api=1&query=${map}`} target="_blank" rel="noreferrer">Google Maps</a>
                  <a className="link" href={`https://waze.com/ul?q=${map}`} target="_blank" rel="noreferrer">Waze</a>
                </span>
              </dd>
            </div>
            <div>
              <dt>{contact.hoursLabel}</dt>
              <dd>{contact.hours}</dd>
            </div>
            <div>
              <dt>{contact.emailLabel}</dt>
              <dd><a className="link" href={`mailto:${contactData.email}`} dir="ltr">{contactData.email}</a></dd>
            </div>
            <div>
              <dt>{contact.faxLabel}</dt>
              <dd><bdi dir="ltr">{inIsrael ? contactData.faxInIsrael : contactData.fax}</bdi></dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
