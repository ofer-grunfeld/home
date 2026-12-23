type Fact = { title: string; description: string };

// All text of one page. TypeScript reports any language file that misses a line.
export type Strings = {
  nav: Record<"label" | "brand" | "about" | "forensic" | "testimonials" | "faq" | "contact" | "menu" | "skip", string>;
  language: { label: string; all: string };
  hero: { title: [string, string, string]; subtitle: string; primaryCta: string };
  about: { name: string; role: string; facts: string[]; checkTitle: string; checkText: string; checkMore: string };
  forensic: {
    title: string;
    tree: Record<"label" | "grandmother" | "grandfather" | "uncle" | "mother" | "heir", string>;
    services: [Fact, Fact, Fact, Fact, Fact];
  };
  testimonials: {
    title: string;
    // {n} is the number of reviews behind the control.
    more: string;
    translated: string;
    original: { en: string; he: string };
    // By id from src/reviews.ts. No text means the review was written in this language.
    reviews: Record<string, { place: string; text?: string }>;
  };
  faq: { title: string; updated: string; items: { question: string; answer: string }[] };
  meta: { title: string; description: string; ogImageAlt: string };
  contact: Record<
    | "title" | "text" | "message" | "whatsapp" | "call" | "office" | "addressLabel" | "address"
    | "hoursLabel" | "hours" | "emailLabel" | "faxLabel",
    string
  > & {
    // Which languages Ofer answers in. Only on pages in another language.
    answersIn?: string;
  };
  footer: { privacy: string; rights: string };
};
