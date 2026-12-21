import React from "react";
import { useLanguage } from "../LanguageContext";
import FolderTab from "../FolderTab";
import { whatsappLink } from "../links";

export default function ContactSection() {
  const { t } = useLanguage();
  const { contact, contactData } = t;
  const map = encodeURIComponent(contactData.mapQuery);

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="wrap contact-row">
        <div>
          <h2 id="contact-title" className="title">{contact.title}</h2>
          <p className="contact-text">{contact.text}</p>
          <p className="phone serif">
            <a href={`tel:${contactData.phoneLink}`} dir="ltr">{contactData.phone}</a>
          </p>
          <div className="contact-actions">
            <a className="btn btn-white" href={whatsappLink(t)} target="_blank" rel="noreferrer">{contact.whatsapp}</a>
            <a className="btn btn-line" href={`tel:${contactData.phoneLink}`}>{contact.call}</a>
          </div>
        </div>
        <div className="folder f-paper office">
          <FolderTab>
            <h3>{contact.office}</h3>
          </FolderTab>
          <dl className="folder-body ledger">
            <div>
              <dt>{contact.addressLabel}</dt>
              <dd>
                {contactData.address}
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
              <dd><bdi dir="ltr">{contactData.fax}</bdi></dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
