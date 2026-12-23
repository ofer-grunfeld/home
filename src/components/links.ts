import type { Language } from "../languages";
import type { Strings } from "../strings/types";

export const contactData = {
  phone: "+972-52-325-2920",
  phoneInIsrael: "052-325-2920",
  phoneLink: "+972523252920",
  fax: "+972-9-891-2254",
  faxInIsrael: "09-891-2254",
  email: "ofergrunfeld@gmail.com"
};

export const mapQuery = (language: Language) => (language === "he" ? "רחוב הנבל 1 קדימה" : "1 Hanevel St, Kadima, Israel");

// Ofer reads Hebrew and English, so a message in another language carries the English line too.
export function whatsappLink(language: Language, t: Strings) {
  const text = language === "he" || language === "en" ? t.contact.message : `${t.contact.message}\n\nHello Ofer, I would like to schedule a consultation.`;
  return `https://wa.me/${contactData.phoneLink.slice(1)}?text=${encodeURIComponent(text)}`;
}
