// Per-language <head> tags and JSON-LD, injected into the static HTML at build time
// by scripts/prerender.mjs. Visible text (FAQ, contact) comes from src/strings,
// so the FAQPage markup always matches what is on the page.
import { CONTENT_UPDATED } from "./components/LanguageContext";
import { contactData } from "./components/links";
import { LANGUAGES, languages, type Language } from "./languages";
import type { Strings } from "./strings/types";

export const SITE = "https://ofergrunfeld.com";
export const pageUrl = (language: Language) => `${SITE}/${language}/`;

const files = import.meta.glob<{ default: Strings }>(["./strings/*.ts", "!./strings/types.ts"], { eager: true });
export const strings = Object.fromEntries(
  languages.map((code) => {
    const file = files[`./strings/${code}.ts`];
    if (!file) throw new Error(`src/strings/${code}.ts is missing`);
    return [code, file.default];
  })
) as Record<Language, Strings>;

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function jsonLd(lang: Language) {
  const t = strings[lang];
  const he = lang === "he";
  const office = `${SITE}/#office`;
  const person = `${SITE}/#ofer`;
  const website = `${SITE}/#website`;
  const url = pageUrl(lang);
  const areaServed = [{ "@type": "Country", name: he ? "ישראל" : "Israel" }, "Worldwide"];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LegalService",
        "@id": office,
        name: he ? 'עו"ד עופר גרינפלד' : "Ofer Grunfeld Law Firm",
        alternateName: he
          ? ["Ofer Grunfeld Law Firm", 'משרד עו"ד עופר גרינפלד', "Ofer Greenfield Law Firm", "Ofer Greenfeld Law Firm"]
          : ['עו"ד עופר גרינפלד', 'משרד עו"ד עופר גרינפלד', "Ofer Greenfield Law Firm", "Ofer Greenfeld Law Firm"],
        description: t.meta.description,
        url: `${SITE}/`,
        telephone: contactData.phone,
        faxNumber: contactData.fax,
        sameAs: ["https://www.linkedin.com/company/ofer-grunfeld-law-firm"],
        email: contactData.email,
        image: `${SITE}/og.jpg`,
        logo: `${SITE}/icon-512.png`,
        address: {
          "@type": "PostalAddress",
          streetAddress: he ? "רח׳ הנבל 1" : "1 HaNevel St.",
          addressLocality: he ? "קדימה-צורן" : "Kadima-Tzoran",
          addressCountry: "IL"
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          opens: "08:00",
          closes: "18:00"
        },
        areaServed,
        knowsLanguage: ["he", "en"],
        knowsAbout: t.forensic.services.map((s) => s.title).concat(
          he ? ["גנאולוגיה משפטית", "חוות דעת גנאולוגיות לבתי משפט"] : ["Forensic genealogy", "Genealogical expert opinions for courts"]
        ),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: t.forensic.title,
          itemListElement: t.forensic.services.map((s) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: s.title,
              description: s.description,
              provider: { "@id": office },
              areaServed
            }
          }))
        },
        founder: { "@id": person },
        employee: { "@id": person }
      },
      {
        "@type": "Person",
        "@id": person,
        name: t.about.name,
        alternateName: he
          ? ["Ofer Grunfeld", "Ofer Greenfield", "Ofer Greenfeld"]
          : ["עופר גרינפלד", "Ofer Greenfield", "Ofer Greenfeld"],
        jobTitle: t.about.role,
        email: [contactData.email, "ofergrin@netvision.net.il"],
        worksFor: { "@id": office },
        image: `${SITE}/ofer.jpg`,
        url: `${SITE}/`,
        knowsLanguage: ["he", "en", "de"],
        alumniOf: { "@type": "CollegeOrUniversity", name: he ? "אוניברסיטת תל אביב" : "Tel Aviv University" },
        sameAs: ["https://www.linkedin.com/in/ofergrunfeld"],
        memberOf: { "@type": "Organization", name: he ? "לשכת עורכי הדין בישראל" : "Israel Bar Association" }
      },
      {
        "@type": "WebSite",
        "@id": website,
        url: `${SITE}/`,
        name: "Ofer Grunfeld Law Firm",
        alternateName: 'עו"ד עופר גרינפלד',
        inLanguage: languages,
        publisher: { "@id": office }
      },
      {
        "@type": ["WebPage", "FAQPage"],
        "@id": `${url}#webpage`,
        url,
        name: t.meta.title,
        description: t.meta.description,
        inLanguage: lang,
        dateModified: CONTENT_UPDATED,
        isPartOf: { "@id": website },
        about: { "@id": office },
        mainEntity: t.faq.items.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer }
        }))
      }
    ]
  };
}

// x-default is the address that picks the language by country (functions/index.ts).
export const alternates = [
  ...languages.map((code) => ({ hreflang: code as string, href: pageUrl(code) })),
  { hreflang: "x-default", href: `${SITE}/` }
];

export function headTags(lang: Language) {
  const t = strings[lang];
  const url = pageUrl(lang);
  // "<" is escaped so the JSON can never close the script tag early.
  const ld = JSON.stringify(jsonLd(lang)).replace(/</g, "\\u003c");

  return [
    `<title>${esc(t.meta.title)}</title>`,
    `<meta name="description" content="${esc(t.meta.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...alternates.map(({ hreflang, href }) => `<link rel="alternate" hreflang="${hreflang}" href="${href}" />`),
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${lang === "he" ? "עו&quot;ד עופר גרינפלד" : "Ofer Grunfeld Law Firm"}" />`,
    `<meta property="og:locale" content="${LANGUAGES[lang].og}" />`,
    ...languages.filter((code) => code !== lang).map((code) => `<meta property="og:locale:alternate" content="${LANGUAGES[code].og}" />`),
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(t.meta.title)}" />`,
    `<meta property="og:description" content="${esc(t.meta.description)}" />`,
    `<meta property="og:image" content="${SITE}/og.jpg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(t.meta.ogImageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${ld}</script>`
  ].join("\n    ");
}
