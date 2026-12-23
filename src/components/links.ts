import { translations } from "./LanguageContext";

export const whatsappLink = (t: (typeof translations)["he" | "en"]) =>
  `https://wa.me/${t.contactData.phoneLink.slice(1)}?text=${encodeURIComponent(t.contact.message)}`;
