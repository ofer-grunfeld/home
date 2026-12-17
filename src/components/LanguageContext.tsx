import React, { createContext, useContext, useEffect, useMemo } from "react";

const LanguageContext = createContext(null);

// Date the page text last changed. Bump it with any content edit; the build copies it into <lastmod> in sitemap.xml and "Last updated" in llms.txt.
export const CONTENT_UPDATED = "2026-12-17";

export const translations = {
  en: {
    nav: {
      brand: "Ofer Grunfeld Law Firm",
      about: "About",
      forensic: "Forensic Genealogy",
      testimonials: "Testimonials",
      contact: "Contact",
      consultation: "Schedule Consultation",
      openMenu: "Open menu",
      closeMenu: "Close menu"
    },
    hero: {
      badge: "Ofer Grunfeld, Genealogist, Advocate",
      title: "Finding and Recovering Dormant Funds, Unclaimed Property and Estate Rights",
      subtitle:
        "Our firm focuses on locating dormant funds and unclaimed property and recovering them for their rightful owners, including bank accounts, insurance policies, provident funds, training funds, compulsory state loans (milveh hova) and real estate assets. These services are available to former Israeli residents and foreign citizens.",
      whatsappLabel: "WhatsApp/Mobile",
      primaryCta: "Schedule Consultation",
      scrollHint: "Explore services"
    },
    tabs: {
      about: "About",
      forensic: "Forensic Genealogy",
      testimonials: "Testimonials"
    },
    about: {
      kicker: "Personal Approach",
      title: "About",
      description:
        "My work combines legal representation and forensic genealogy to locate heirs, prove ownership, and recover dormant assets in Israel and abroad.",
      extra:
        "The firm also works in forensic genealogy: locating living and deceased individuals, tracing heirs, and identifying assets in multi-state estate matters. Attorney Ofer Grunfeld advises lawyers, executors, private investigators, and real-estate agents, and provides genealogical expert opinions to the courts. His practice also includes estate litigation, complex estate administration, estate planning, and intergenerational asset transfer.",
      profile: {
        name: "Ofer Grunfeld",
        role: "Attorney and forensic genealogist",
        bio: "I personally handle sensitive inheritance and dormant-fund cases with clear updates, practical strategy, and direct accountability. I combine legal strategy with genealogical analysis to resolve complex claims and move dormant-fund cases to real outcomes."
      }
    },
    forensic: {
      kicker: "Core Services",
      title: "Forensic Genealogy for Legal Resolution",
      subtitle:
        "Focused legal and genealogical services for dormant funds, missing heirs, and complex inheritance claims.",
      services: [
        {
          title: "Heir Tracing",
          description:
            "Identifying and locating heirs all around the globe using official records and historical research"
        },
        {
          title: "Dormant Funds & Unclaimed Property",
          description:
            "Old bank accounts, dormant pension funds, and unclaimed real-estate"
        },
        {
          title: "Institutional Locating Services",
          description:
            "Locating out-of-contact persons, fund members, insured persons and beneficiaries"
        },
        {
          title: "Family Trees",
          description:
            "Assembling family trees based on formal and archival documents"
        },
        {
          title: "Estate Disputes Litigation",
          description:
            "Consulting in legal matters, filing applications and lawsuits and managing legal proceedings"
        }
      ]
    },
    testimonials: {
      kicker: "Client Trust",
      title: "What Clients Say",
      subtitle: "Real feedback from clients in Israel, the US, Australia, and Europe.",
      items: [
        {
          quote:
            "רציתי להודות לך עופר על השירות המדהים והזריז על הטיפול בכסף של סבתי. זה היה כל כך זריז והכל באמינות ובמקצועיות. זו היתה הפתעה מדהימה, תודה רבה.",
          author: "אפרת מגורי",
          role: "Israel",
          translationAuthor: "Efrat Magori",
          translation:
            "I wanted to thank you, Ofer, for the amazing and fast service in handling my grandmother's money. Everything was done so quickly, with reliability and professionalism. It was an amazing surprise. Thank you very much."
        },
        {
          quote:
            "During the few months beginning when Ofer got in touch with me in Australia about some funds in Israel I did not know existed, and ending this week when the funds retrieval was complete and he closed my file, I found Ofer polite, courteous, attentive, responsive, organised, conscientious, effective and efficient. In short, Ofer is a professional with a keen sense of client service. He knows how to achieve results! I have no ifs, buts or maybes - my experience as Ofer's client was 100% positive, and so I unreservedly recommend him and his service.",
          author: "Dr. Ross Ulman",
          role: "Musk Vale, Victoria, Australia"
        },
        {
          quote:
            "We contacted with Ofer in early 2019. Apparently we had dormant funds in Israel that we never knew about! He was professional, efficent, and very personable. Highly recommend.",
          author: "Dr. Michael Clarence Lewis",
          role: "Detroit, Michigan, USA"
        },
        {
          quote: "Competent, thorough and trustworthy!",
          author: "Michael Kallay",
          role: "Seattle, WA, USA"
        },
        {
          quote:
            "Thank you so much for a great job. We wouldn’t be able to do all of it by ourselves. I would recommend you to anybody looking for a good financial, and not only, lawyer.",
          author: "Zenia Barnea",
          role: "Chicago, IL, USA"
        },
        {
          quote:
            "Ofer thanks for the great and professional service from you. From the first contact and during the quick procedure, you were always very clear, very open and reliable. I thought that everything went very smoothly despite the enormous bureaucratic web. Hope you can help many people.",
          author: "Manja Windmuller",
          role: "Holland"
        },
        {
          quote:
            "Congratulations! Ofer Grunfeld has accompanied us, with tenacity and judicious advice, during the last months and the completion of the steps. Francine & Serge.",
          author: "Serge Szmidt",
          role: "France"
        },
        {
          quote:
            "After living in the US for almost 40 years I didn’t think that we had any funds left in Israel, and then Ofer came into the picture. I must admit, I was skeptical at first and probed him with all the questions in the world. Ofer answered all my questions with much patience, and presented all the documents and references to my full satisfaction. To make a long story short, Ofer demonstrated that he is a true professional, and knowledgeable in finding and retrieving funds that I didn’t even know existed. He kept us updated in every step of the way. We got all our dormant money after a long and tedious battle with the reluctant institutions in Israel. There is nothing to lose, since no fees are being paid upfront. Only after successfully depositing the funds in your bank account will you be asked to pay.",
          author: "Motti Benhaim",
          role: "Los Angeles, California, USA"
        },
        {
          quote:
            "I would like to thank Ofer for the work he did for me, finding money that I had long forgotten existed. He is honest and diligent. Todah Rabah.",
          author: "Michael Shacham",
          role: "New Jersey, USA"
        },
        {
          quote:
            "Ofer was very helpful and top professional. He helped us to retrieve large sums of money that we did not know existed. We recommend his services.",
          author: "Nadav Hadari",
          role: "Australia"
        },
        {
          quote:
            "Ofer found dormant funds of ours after 30 years. It was amazing! He dealt with everything in such a professional way, truly represented our interests in the best way possible and acted on our behalf with the various institutions. He even came with us to some of the authorities to help us through the paper work. I cannot recommend Ofer highly enough.",
          author: "Lorna Zelunzuk",
          role: "Australia"
        },
        {
          quote:
            "I would like to thank Ofer much for his help getting funds I forgot about. It was hard work against a stuburn insurance company, but when Ofer is on your side you can be assure the money will get to your bank account - even in far Australia.",
          author: "Zvi Sherman",
          role: "Australia"
        },
        {
          quote:
            "עופר גרינפלד תודה רבה. הצלחת לעשות את מה שאף עורך דין לא הצליח. שמחה שהוצאת לאימי את כל הכספים שהגיעו לה. כל הכבוד.",
          author: "אורטל קראל שנקר",
          role: "Israel",
          translationAuthor: "Ortal Kral Shenkar",
          translation:
            "Thank you very much, Ofer Grunfeld. You succeeded in doing what no other attorney managed to do. I am happy that you recovered all the money my mother was entitled to. Well done."
        },
        {
          quote:
            "המלצה חמה מניסיון אישי טרי לאיתור כספים רדומים. כל מי שקורא את הפוסט שיצור קשר עם עו\"ד עופר גרינפלד. הוא גם נחמד, הוא גם מקצועי, ונראה שיודע מה ואיך לחפש. בקיצור ולעניין, המלצה חמה לכולם.",
          author: "Ran Zuker",
          role: "Israel",
          translationAuthor: "Ran Zuker",
          translation:
            "A warm recommendation from fresh personal experience in locating dormant funds. Anyone reading this should contact Attorney Ofer Grunfeld. He is pleasant, professional, and clearly knows what and how to look for. In short, a warm recommendation for everyone."
        },
        {
          quote: "ממליץ בחום.",
          author: "Oren Snir",
          role: "Australia",
          translationAuthor: "Oren Snir",
          translation: "Highly recommended."
        },
        {
          quote:
            "Efficient, kind and professional legal service. We recovered funds that we didn't know we had. Thank you Ofer.",
          author: "Marta Gerdel de Behar",
          role: "South Africa"
        },
        {
          quote: "עופר תודה רבה, טוב שיש אנשים כמוך, מקצועי, יסודי ובעל תוצאות, ממליץ בחום, עו\"ד בחסד עליון.",
          author: "Moshe Perez",
          role: "Israel",
          translationAuthor: "Moshe Perez",
          translation:
            "Ofer, thank you very much. It's good that there are people like you: professional, thorough, and results-driven. I highly recommend you, a truly exceptional attorney."
        },
        {
          quote: "עופר יקר, תודה על עזרתך הרבה באיתור כספים אבודים. ממליצה להיעזר בך בחום רב.",
          author: "Neomi Kapach Ben-Ari",
          role: "Israel",
          translationAuthor: "Neomi Kapach Ben-Ari",
          translation:
            "Dear Ofer, thank you for your great help in locating lost funds. I warmly recommend turning to you for help."
        },
        {
          quote:
            "אם אתם מחפשים שירותיות, מקצועיות, הגינות, איכפתיות ויושרה, עו\"ד עופר גרינפלד הוא האדם הנכון. בן אדם שאכפת לו לא רק מכסף אלא בעיקר מאנשים.",
          author: "רוני גונן",
          role: "Israel",
          translationAuthor: "Roni Gonen",
          translation:
            "If you are looking for service, professionalism, fairness, care, and integrity, Attorney Ofer Grunfeld is the right person. He is someone who cares not only about money, but above all about people."
        },
        {
          quote:
            "I have had the pleasure of cooperating with Ofer for a number of years. Ofer first appeared in my life when he offered to help me solve some of my genealogy searches in Israel which had become bogged down. Since then I have sought, found and solved difficult genealogy cases. As a genealogist myself I can testify that Ofer's worldwide project of finding and recovering lost and unclaimed funds in Israel for former Israelis is an important task that brings benefit to all.",
          author: "David Lewin",
          role: "London, UK"
        }
      ]
    },
    faq: {
      kicker: "Questions & Answers",
      title: "Frequently Asked Questions",
      updated: "Last updated",
      items: [
        {
          question: "Who is Ofer Grunfeld?",
          answer:
            "Ofer Grunfeld, Adv. (his name is sometimes misspelled Ofer Greenfield or Ofer Greenfeld) is an Israeli attorney and forensic genealogist who has practised law since 1993. He heads Ofer Grunfeld Law Firm at 1 HaNevel St., Kadima-Tzoran, which locates and recovers dormant funds and unclaimed property in Israel, traces heirs in Israel and abroad, prepares documented family trees and genealogical expert opinions for courts, and handles estate litigation. Clients include people in Israel and foreign citizens, and many are former Israeli residents now living abroad, especially in the United States and Canada."
        },
        {
          question: "What are dormant funds in Israel?",
          answer:
            "Dormant funds are money and assets whose owners or heirs have lost contact with the institution holding them: bank accounts and deposits, provident, pension and study funds (keren hishtalmut), insurance policies, and sometimes rights in real estate. Often the owner moved, emigrated from Israel or died, and the family does not know the funds exist."
        },
        {
          question: "Can I search for dormant funds myself, for free?",
          answer:
            "Yes. The Bank of Israel runs Har HaKesef 2, a free search for dormant bank accounts and deposits. Israel's Ministry of Finance runs Har HaKesef (\"Money Mountain\"), a free search for pension savings and life-insurance policies, and the Administrator General offers a free search for abandoned property. Legal help is usually needed after a match is found: proving entitlement, obtaining an inheritance order or probate order, dealing with an institution that will not release the funds, heirs who live abroad, or an old, complex estate."
        },
        {
          question: "How do I find money left by a relative who died?",
          answer:
            "Search the official databases under the deceased's name too, including former names and alternative spellings. To release the funds, institutions usually require a death certificate and an Israeli inheritance order or probate order. In provident funds, the money is paid to the beneficiaries the member designated, and only if there are none to the heirs under an inheritance order. In pension funds, a survivors' pension is paid first to the spouse and children; only if there are no survivors is the money paid to the designated beneficiaries, and if there are none, to the heirs."
        },
        {
          question: "What is an Israeli inheritance order, and who issues it?",
          answer:
            "An inheritance order (tzav yerusha) declares who a deceased person's heirs are when there is no will. A probate order (tzav kiyum tzava'a) confirms a will. In Israel they are issued by the Registrar of Inheritance Affairs, the Family Court or a religious court. Banks, funds and insurers usually require one of them before releasing a deceased person's money."
        },
        {
          question: "What is a forensic genealogist?",
          answer:
            "A forensic (probate) genealogist researches family relationships from civil, religious and archival records to identify a deceased person's legal heirs and prove how they are related. The results are a documented family tree and a genealogical expert opinion that can be submitted to a court or to the Registrar of Inheritance Affairs."
        },
        {
          question: "When is a genealogical expert opinion needed?",
          answer:
            "When some heirs are unknown, live abroad, or their relationship to the deceased is hard to prove, for example in estates of people who emigrated decades ago or of Holocaust victims. The opinion documents the search and its findings and helps show the court that reasonable diligence was used to locate all heirs."
        },
        {
          question: "I was contacted by Ofer Grunfeld Law Firm about funds in Israel. How can I verify this?",
          answer:
            "Please verify independently. Check that Ofer Grunfeld appears as a licensed lawyer in the Israel Bar Association's public directory, search Har HaKesef, Har HaKesef 2 and the Administrator General's database yourself, and ask for written documentation before signing any power of attorney. You can reach the firm directly at +972-52-325-2920 or ofergrunfeld@gmail.com."
        }
      ]
    },
    meta: {
      title: "Ofer Grunfeld Law Firm | Heir Tracing & Dormant Funds, Israel",
      description:
        "Israeli attorney and forensic genealogist since 1993: locating dormant funds and unclaimed property in Israel, tracing heirs worldwide, and genealogical expert opinions for courts.",
      ogImageAlt: "Ofer Grunfeld Law Firm - heir tracing, dormant funds and forensic genealogy, Israel"
    },
    contact: {
      kicker: "Next Step",
      title: "Discuss Your Case Confidentially",
      subtitle: "",
      phoneLabel: "Phone",
      faxLabel: "Office fax",
      emailLabel: "Email",
      addressLabel: "Office",
      officeHoursLabel: "Office Hours",
      officeHours: "Every day, 08:00-18:00",
      ctaTitle: "Book a Consultation",
      ctaText: "Tell me what you know and I will guide you.",
      ctaButton: "Open Contact Options"
    },
    footer: {
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      rights: "All rights reserved."
    },
    popup: {
      title: "Choose a Contact Method",
      subtitle: "",
      whatsapp: "WhatsApp",
      email: "Email",
      call: "Phone Call",
      close: "Close",
      phoneTitle: "Call Options",
      callDirect: "Regular Call",
      callWhatsapp: "Call via WhatsApp",
      mapTitle: "Navigation Options",
      openGoogleMaps: "Open in Google Maps",
      openWaze: "Open in Waze"
    },
    common: {
      next: "Next",
      previous: "Previous"
    },
    contactData: {
      phone: "+972-523-252920",
      fax: "+972-9-891-2254",
      whatsappNumber: "972523252920",
      email: "ofergrunfeld@gmail.com",
      address: "1 HaNevel St., Kadima-Tzoran, Israel",
      mapQuery: "1 Hanevel St, Kadima, Israel"
    }
  },
  he: {
    nav: {
      brand: "עופר גרינפלד, עורך דין, גנאולוג",
      about: "אודות",
      forensic: "גנאולוגיה פורנזית",
      testimonials: "המלצות",
      contact: "יצירת קשר",
      consultation: "קביעת פגישת ייעוץ",
      openMenu: "פתח תפריט",
      closeMenu: "סגור תפריט"
    },
    hero: {
      badge: "עופר גרינפלד, עו״ד, גנאולוג",
      title: "איתור והשבת כספים רדומים,\nנכסים אבודים וזכויות ירושה",
      subtitle:
        "משרדנו עוסק באיתור כספים רדומים ורכוש אבוד ובהשבתם לבעליהם, לרבות זכויות בנכסים פיננסיים ומקרקעין כגון חשבונות בנק, פוליסות ביטוח, קופות גמל, קרנות השתלמות, מלוות חובה ונכסי נדל״ן. השירות ניתן גם לתושבי ישראל לשעבר ולאזרחים זרים.",
      whatsappLabel: "ווטסאפ/נייד",
      primaryCta: "קביעת פגישת ייעוץ",
      scrollHint: "גללו לשירותים"
    },
    tabs: {
      about: "אודות",
      forensic: "גנאולוגיה פורנזית",
      testimonials: "המלצות"
    },
    about: {
      kicker: "גישה אישית",
      title: "אודות",
      subtitle:
        "אני מלווה אישית תיקים רגישים של ירושה וכספים רדומים עם עדכונים ברורים, אסטרטגיה מעשית ואחריות מלאה.",
      description:
        "העבודה שלי משלבת ייצוג משפטי עם גנאולוגיה פורנזית כדי לאתר יורשים, להוכיח זכאות ולהשיב כספים ונכסים בארץ ובעולם.",
      extra:
        "המשרד עוסק גם בגנאולוגיה, לרבות חקר אילנות יוחסין, הוכחת יורשים, איתור אנשים, יורשים, מוטבים, מנותקי קשר, וכן איתור רכוש במסגרת הליכי עיזבון בינלאומיים. עו\"ד עופר גרינפלד מייעץ לעורכי דין, מנהלי עיזבונות, יזמים, חוקרים פרטיים ומתווכים, ועורך חוות דעת גנאולוגיות לבתי המשפט. תחומי עיסוקו כוללים סכסוכי ירושה, עיזבונות מורכבים, תכנון משפטי-כלכלי בהליכי קדם-עיזבון והעברה בין-דורית.",
      profile: {
        name: "עופר גרינפלד",
        role: "עו״ד וגנאולוג משפטי",
        bio: "אני משלב אסטרטגיה משפטית עם ניתוח גנאולוגי כדי לקדם תביעות מורכבות ולהוביל תוצאות בפועל בתיקי כספים רדומים."
      }
    },
    forensic: {
      kicker: "שירותי ליבה",
      title: "גנאולוגיה פורנזית לפתרון משפטי",
      subtitle:
        "שירותים משפטיים וגנאולוגיים ממוקדים לכספים רדומים, יורשים חסרים ומחלוקות ירושה מורכבות.",
      services: [
        {
          title: "איתור יורשים",
          description: "זיהוי ואיתור יורשים בארץ ובעולם באמצעות רישומים רשמיים ומחקר גנאולוגי והיסטורי"
        },
        {
          title: "איתור רכוש וכספים רדומים",
          description: "חשבונות בנק ישנים, כספים פנסיונים שנשכחו ונדל\"ן היסטורי"
        },
        {
          title: "איתור עבור מוסדות",
          description: "איתור מנותקי קשר, עמיתים, מבוטחים,\nואיתור מוטבים"
        },
        {
          title: "עצי שורשים",
          description: "בניית אילן יוחסין מאומת על בסיס מסמכים פורמאליים וארכיוניים"
        },
        {
          title: "ליטיגציה בסכסוכי ירושה",
          description: "מענה לשאלות משפטיות, הכנה והגשת כתבי טענות וראיות, ניהול תיק משפטי מתחילתו ועד סופו"
        }
      ]
    },
    testimonials: {
      kicker: "אמון הלקוחות",
      title: "מה לקוחות מספרים",
      subtitle: "חוות דעת אמיתיות מישראל, ארה״ב, אוסטרליה ואירופה.",
      items: [
        {
          quote:
            "רציתי להודות לך עופר על השירות המדהים והזריז על הטיפול בכסף של סבתי. זה היה כל כך זריז והכל באמינות ובמקצועיות. זו היתה הפתעה מדהימה, תודה רבה.",
          author: "אפרת מגורי",
          role: "ישראל"
        },
        {
          quote:
            "During the few months beginning when Ofer got in touch with me in Australia about some funds in Israel I did not know existed, and ending this week when the funds retrieval was complete and he closed my file, I found Ofer polite, courteous, attentive, responsive, organised, conscientious, effective and efficient. In short, Ofer is a professional with a keen sense of client service. He knows how to achieve results! I have no ifs, buts or maybes - my experience as Ofer's client was 100% positive, and so I unreservedly recommend him and his service.",
          author: "Dr. Ross Ulman",
          role: "מאסק וייל, ויקטוריה, אוסטרליה"
        },
        {
          quote:
            "We contacted with Ofer in early 2019. Apparently we had dormant funds in Israel that we never knew about! He was professional, efficent, and very personable. Highly recommend.",
          author: "Dr. Michael Clarence Lewis",
          role: "דטרויט, מישיגן, ארה\"ב"
        },
        {
          quote: "Competent, thorough and trustworthy!",
          author: "Michael Kallay",
          role: "סיאטל, וושינגטון, ארה\"ב"
        },
        {
          quote:
            "Thank you so much for a great job. We wouldn’t be able to do all of it by ourselves. I would recommend you to anybody looking for a good financial, and not only, lawyer.",
          author: "Zenia Barnea",
          role: "שיקגו, אילינוי, ארה\"ב"
        },
        {
          quote:
            "Ofer thanks for the great and professional service from you. From the first contact and during the quick procedure, you were always very clear, very open and reliable. I thought that everything went very smoothly despite the enormous bureaucratic web. Hope you can help many people.",
          author: "Manja Windmuller",
          role: "הולנד"
        },
        {
          quote:
            "Congratulations! Ofer Grunfeld has accompanied us, with tenacity and judicious advice, during the last months and the completion of the steps. Francine & Serge.",
          author: "Serge Szmidt",
          role: "צרפת"
        },
        {
          quote:
            "After living in the US for almost 40 years I didn’t think that we had any funds left in Israel, and then Ofer came into the picture. I must admit, I was skeptical at first and probed him with all the questions in the world. Ofer answered all my questions with much patience, and presented all the documents and references to my full satisfaction. To make a long story short, Ofer demonstrated that he is a true professional, and knowledgeable in finding and retrieving funds that I didn’t even know existed. He kept us updated in every step of the way. We got all our dormant money after a long and tedious battle with the reluctant institutions in Israel. There is nothing to lose, since no fees are being paid upfront. Only after successfully depositing the funds in your bank account will you be asked to pay.",
          author: "Motti Benhaim",
          role: "לוס אנג'לס, קליפורניה, ארה\"ב"
        },
        {
          quote:
            "I would like to thank Ofer for the work he did for me, finding money that I had long forgotten existed. He is honest and diligent. Todah Rabah.",
          author: "Michael Shacham",
          role: "ניו ג'רזי, ארה\"ב"
        },
        {
          quote:
            "Ofer was very helpful and top professional. He helped us to retrieve large sums of money that we did not know existed. We recommend his services.",
          author: "Nadav Hadari",
          role: "אוסטרליה"
        },
        {
          quote:
            "Ofer found dormant funds of ours after 30 years. It was amazing! He dealt with everything in such a professional way, truly represented our interests in the best way possible and acted on our behalf with the various institutions. He even came with us to some of the authorities to help us through the paper work. I cannot recommend Ofer highly enough.",
          author: "Lorna Zelunzuk",
          role: "אוסטרליה"
        },
        {
          quote:
            "I would like to thank Ofer much for his help getting funds I forgot about. It was hard work against a stuburn insurance company, but when Ofer is on your side you can be assure the money will get to your bank account - even in far Australia.",
          author: "Zvi Sherman",
          role: "אוסטרליה"
        },
        {
          quote:
            "עופר גרינפלד תודה רבה. הצלחת לעשות את מה שאף עורך דין לא הצליח. שמחה שהוצאת לאימי את כל הכספים שהגיעו לה. כל הכבוד.",
          author: "אורטל קראל שנקר",
          role: "ישראל"
        },
        {
          quote:
            "המלצה חמה מניסיון אישי טרי לאיתור כספים רדומים. כל מי שקורא את הפוסט שיצור קשר עם עו\"ד עופר גרינפלד. הוא גם נחמד, הוא גם מקצועי, ונראה שיודע מה ואיך לחפש. בקיצור ולעניין, המלצה חמה לכולם.",
          author: "Ran Zuker",
          role: "ישראל"
        },
        {
          quote: "ממליץ בחום.",
          author: "Oren Snir",
          role: "אוסטרליה"
        },
        {
          quote:
            "Efficient, kind and professional legal service. We recovered funds that we didn't know we had. Thank you Ofer.",
          author: "Marta Gerdel de Behar",
          role: "דרום אפריקה"
        },
        {
          quote: "עופר תודה רבה, טוב שיש אנשים כמוך, מקצועי, יסודי ובעל תוצאות, ממליץ בחום, עו\"ד בחסד עליון.",
          author: "Moshe Perez",
          role: "ישראל"
        },
        {
          quote: "עופר יקר, תודה על עזרתך הרבה באיתור כספים אבודים. ממליצה להיעזר בך בחום רב.",
          author: "Neomi Kapach Ben-Ari",
          role: "ישראל"
        },
        {
          quote:
            "אם אתם מחפשים שירותיות, מקצועיות, הגינות, איכפתיות ויושרה, עו\"ד עופר גרינפלד הוא האדם הנכון. בן אדם שאכפת לו לא רק מכסף אלא בעיקר מאנשים.",
          author: "רוני גונן",
          role: "ישראל"
        },
        {
          quote:
            "I have had the pleasure of cooperating with Ofer for a number of years. Ofer first appeared in my life when he offered to help me solve some of my genealogy searches in Israel which had become bogged down. Since then I have sought, found and solved difficult genealogy cases. As a genealogist myself I can testify that Ofer's worldwide project of finding and recovering lost and unclaimed funds in Israel for former Israelis is an important task that brings benefit to all.",
          author: "David Lewin",
          role: "לונדון, בריטניה"
        }
      ]
    },
    faq: {
      kicker: "שאלות ותשובות",
      title: "שאלות נפוצות",
      updated: "עודכן לאחרונה",
      items: [
        {
          question: "מיהו עו\"ד עופר גרינפלד?",
          answer:
            "עו\"ד עופר גרינפלד (באנגלית Ofer Grunfeld, ולעיתים נכתב בטעות Greenfield או Greenfeld) הוא עורך דין ישראלי וגנאולוג משפטי, העוסק בעריכת דין משנת 1993. משרדו, ברחוב הנבל 1 בקדימה-צורן, עוסק באיתור והשבת כספים רדומים ונכסים אבודים, איתור יורשים בישראל ובעולם, הכנת אילנות יוחסין וחוות דעת גנאולוגיות לבתי משפט, וליטיגציה בסכסוכי ירושה. המשרד מטפל בלקוחות בישראל ובחו\"ל, ובהם אזרחים זרים וישראלים לשעבר רבים המתגוררים בחו\"ל, בעיקר בארה\"ב ובקנדה."
        },
        {
          question: "מהם כספים רדומים?",
          answer:
            "כספים רדומים הם כספים ונכסים שבעליהם או יורשיהם איבדו קשר עם הגוף שמחזיק בהם: חשבונות בנק ופיקדונות, קופות גמל, קרנות פנסיה וקרנות השתלמות, פוליסות ביטוח, ולעיתים גם זכויות במקרקעין. במקרים רבים הבעלים עבר דירה, היגר מישראל או נפטר, והמשפחה אינה יודעת שהכספים קיימים."
        },
        {
          question: "האם אפשר לבדוק בעצמי וללא תשלום?",
          answer:
            "כן. בנק ישראל מפעיל את \"הר הכסף 2\", מנוע חיפוש חינמי לאיתור חשבונות בנק ופיקדונות ללא תנועה. משרד האוצר מפעיל את \"הר הכסף\", מאגר חינמי לאיתור חסכונות פנסיוניים ופוליסות ביטוח חיים, והאפוטרופוס הכללי מאפשר חיפוש ללא תשלום של נכסים עזובים. ליווי משפטי נדרש בדרך כלל אחרי האיתור: הוכחת זכאות, הוצאת צו ירושה או צו קיום צוואה, טיפול מול מוסד שמערים קשיים, יורשים המתגוררים בחו\"ל או עיזבון ישן ומורכב."
        },
        {
          question: "איך מאתרים כספים של קרוב משפחה שנפטר?",
          answer:
            "מחפשים במאגרים הרשמיים גם על שם הנפטר, כולל שמות קודמים ואיותים שונים. כדי לקבל את הכספים נדרשים בדרך כלל תעודת פטירה וצו ירושה או צו קיום צוואה. בקופות גמל הכספים משולמים למוטבים שהעמית מינה, ורק בהיעדר מוטבים הם עוברים ליורשים על פי צו ירושה. בקרנות פנסיה משולמת תחילה קצבת שארים לבן/בת הזוג ולילדים; רק בהיעדר שארים הכספים עוברים למוטבים, ובהיעדרם ליורשים."
        },
        {
          question: "מהו צו ירושה ומי נותן אותו?",
          answer:
            "צו ירושה קובע מי הם יורשי הנפטר כשאין צוואה, וצו קיום צוואה מאשר צוואה. בישראל הם ניתנים על ידי הרשם לענייני ירושה, בית המשפט לענייני משפחה או בית דין דתי. בנקים, קופות וחברות ביטוח דורשים בדרך כלל אחד מהם לפני שחרור כספים של נפטר."
        },
        {
          question: "מהו גנאולוג משפטי (גנאולוג פורנזי)?",
          answer:
            "גנאולוג משפטי חוקר קשרי משפחה על בסיס רישומים רשמיים, דתיים וארכיוניים כדי לזהות מי הם היורשים על פי דין ולהוכיח את הקשר שלהם לנפטר. תוצרי העבודה הם אילן יוחסין מתועד וחוות דעת גנאולוגית שניתן להגיש לבית המשפט או לרשם לענייני ירושה."
        },
        {
          question: "מתי נדרשת חוות דעת גנאולוגית?",
          answer:
            "כאשר חלק מהיורשים אינם ידועים, מתגוררים בחו\"ל, או שקשה להוכיח את הקרבה המשפחתית, למשל בעיזבונות של מי שהיגרו לפני עשרות שנים או של נספי שואה. חוות הדעת מתעדת את החיפוש ואת ממצאיו, ומסייעת להראות לבית המשפט שנעשתה שקידה סבירה לאיתור כל היורשים."
        },
        {
          question: "פנו אליי ממשרדו של עו\"ד עופר גרינפלד בעניין כספים. איך אוכל לוודא?",
          answer:
            "מומלץ לבדוק בעצמכם: לוודא ברשימת עורכי הדין של לשכת עורכי הדין בישראל שעופר גרינפלד רשום כעורך דין, לחפש בעצמכם ב\"הר הכסף\", ב\"הר הכסף 2\" ובמאגר האפוטרופוס הכללי, ולבקש מסמכים בכתב לפני חתימה על ייפוי כוח. ניתן לפנות למשרד ישירות בטלפון 052-325-2920 או בדוא\"ל ofergrunfeld@gmail.com."
        }
      ]
    },
    meta: {
      title: "עו״ד עופר גרינפלד | איתור יורשים וכספים רדומים, גנאולוגיה משפטית",
      description:
        "משרד עו״ד וגנאולוג משפטי: איתור כספים רדומים ורכוש אבוד, איתור יורשים בארץ ובעולם, חוות דעת גנאולוגיות לבתי משפט וסכסוכי ירושה. קדימה-צורן, משנת 1993.",
      ogImageAlt: "עו״ד עופר גרינפלד - עורך דין וגנאולוג משפטי"
    },
    contact: {
      kicker: "הצעד הבא",
      title: "שיחה ממוקדת על המקרה שלכם",
      subtitle: "",
      phoneLabel: "טלפון",
      faxLabel: "פקס משרד",
      emailLabel: "אימייל",
      addressLabel: "משרד",
      officeHoursLabel: "שעות פעילות",
      officeHours: "כל יום, 08:00-18:00",
      ctaTitle: "קביעת פגישת ייעוץ",
      ctaText: "ספרו לי מה ידוע לכם, ואכוון אתכם לשלב הבא בצורה ברורה ומעשית.",
      ctaButton: "פתח אפשרויות יצירת קשר"
    },
    footer: {
      privacy: "מדיניות פרטיות",
      terms: "תנאי שימוש",
      rights: "כל הזכויות שמורות."
    },
    popup: {
      title: "בחרו דרך יצירת קשר",
      subtitle: "",
      whatsapp: "וואטסאפ",
      email: "אימייל",
      call: "שיחת טלפון",
      close: "סגור",
      phoneTitle: "אפשרויות שיחה",
      callDirect: "שיחה רגילה",
      callWhatsapp: "שיחה בוואטסאפ",
      mapTitle: "אפשרויות ניווט",
      openGoogleMaps: "פתיחה בגוגל מפות",
      openWaze: "פתיחה ב-Waze"
    },
    common: {
      next: "הבא",
      previous: "הקודם"
    },
    contactData: {
      phone: "+972-523-252920",
      fax: "09-891-2254",
      whatsappNumber: "972523252920",
      email: "ofergrunfeld@gmail.com",
      address: "רח׳ הנבל 1, קדימה-צורן, ישראל",
      mapQuery: "רחוב הנבל 1 קדימה"
    }
  }
};

// Each page is built in one language (/ is Hebrew, /en/ is English); switching languages is a link.
export function LanguageProvider({ children, initialLanguage = "he" }) {
  const language = initialLanguage;
  const direction = language === "he" ? "rtl" : "ltr";

  // The prerendered <html> already has lang/dir; this covers dev, where /en/ serves the Hebrew shell.
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = direction;
  }, [language, direction]);

  const value = useMemo(
    () => ({ language, direction, t: translations[language] }),
    [direction, language]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }

  return context;
}

