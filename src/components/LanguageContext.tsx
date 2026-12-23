import React, { createContext, useContext, useEffect, useMemo } from "react";

const LanguageContext = createContext(null);

// Date the page text last changed. Bump it with any content edit; the build copies it into <lastmod> in sitemap.xml and "Last updated" in llms.txt.
export const CONTENT_UPDATED = "2026-12-23";

export const translations = {
  en: {
    nav: {
      label: "Main",
      brand: "Ofer Grunfeld Law Firm",
      about: "About",
      forensic: "Forensic Genealogy",
      testimonials: "Testimonials",
      faq: "FAQ",
      contact: "Contact",
      menu: "Menu",
      skip: "Skip to content"
    },
    hero: {
      title: ["Finding and Recovering", "Dormant Funds, Unclaimed", "Property and Estate Rights"],
      subtitle: "Also available to former Israeli residents and foreign citizens.",
      primaryCta: "Schedule Consultation"
    },
    about: {
      name: "Ofer Grunfeld",
      role: "Attorney and forensic genealogist",
      facts: [
        "Practising law since 1993",
        "Advises lawyers, executors, private investigators, and real-estate agents",
        "Provides genealogical expert opinions to the courts",
        "Complex estate administration, estate planning, and intergenerational asset transfer"
      ],
      checkTitle: "Did I contact you?",
      checkText: "Please verify independently: look up my name in the Israel Bar Association's public directory.",
      checkMore: "How else can I verify this?"
    },
    forensic: {
      title: "Forensic Genealogy for Legal Resolution",
      tree: {
        label: "Family tree diagram: grandparents, their children, and the heirs",
        grandmother: "Grandmother",
        grandfather: "Grandfather",
        uncle: "Uncle",
        mother: "Mother",
        heir: "Heir"
      },
      services: [
        {
          title: "Heir Tracing",
          description:
            "Identifying and locating heirs all around the globe using official records and historical research"
        },
        {
          title: "Dormant Funds & Unclaimed Property",
          description:
            "Old bank accounts, dormant pension funds, insurance policies, provident funds, training funds, compulsory state loans (milveh hova) and unclaimed real-estate"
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
      title: "What Clients Say",
      // First on the page, in this order; everyone else sits behind the "more" control.
      lead: ["Dr. Ross Ulman", "Lorna Zelunzuk", "David Lewin"],
      more: "more testimonials",
      translated: "translated",
      original: "Show the Hebrew original",
      items: [
        {
          quote:
            "רציתי להודות לך עופר על השירות המדהים והזריז על הטיפול בכסף של סבתי. זה היה כל כך זריז והכל באמינות ובמקצועיות. זו היתה הפתעה מדהימה, תודה רבה.",
          author: "אפרת מגורי",
          role: "Israel",
          translationAuthor: "Efrat Magori",
          translation:
            "I wanted to thank you, Ofer, for the amazing and fast service in handling my grandmother's funds. Everything was done so quickly, with reliability and professionalism. It was an amazing surprise. Thank you very much."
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
            "Thank you very much, Ofer Grunfeld. You succeeded in doing what no other attorney managed to do. I am happy that you recovered all the funds my mother was entitled to. Well done."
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
      title: "Frequently Asked Questions",
      updated: "Last updated",
      items: [
        {
          question: "Who is Ofer Grunfeld?",
          answer:
            "Ofer Grunfeld, Adv. (his name is sometimes misspelled Ofer Greenfield or Ofer Greenfeld) is an Israeli attorney and forensic genealogist who has practised law since 1993. Clients include many former Israeli residents now living abroad, especially in the United States and Canada."
        },
        {
          question: "What are dormant funds in Israel?",
          answer:
            "Dormant funds are assets whose owners or heirs have lost contact with the institution holding them. Often the owner moved, emigrated from Israel or died, and the family does not know the funds exist."
        },
        {
          question: "Can I search for dormant funds myself, for free?",
          answer:
            "Yes. The Bank of Israel runs Har HaKesef 2, a free search for dormant bank accounts and deposits. Israel's Ministry of Finance runs Har HaKesef, a free search for pension savings and life-insurance policies, and the Administrator General offers a free search for abandoned property. Legal help is usually needed after a match is found: proving entitlement, obtaining an inheritance order or probate order, dealing with an institution that will not release the funds, heirs who live abroad, or an old, complex estate."
        },
        {
          question: "How do I find funds left by a relative who died?",
          answer:
            "Search the official databases under the deceased's name too, including former names and alternative spellings. To release the funds, institutions usually require a death certificate and an Israeli inheritance order or probate order. In provident funds, the savings are paid to the beneficiaries the member designated, and only if there are none to the heirs under an inheritance order. In pension funds, a survivors' pension is paid first to the spouse and children; only if there are no survivors are the funds paid to the designated beneficiaries, and if there are none, to the heirs."
        },
        {
          question: "What is an Israeli inheritance order, and who issues it?",
          answer:
            "An inheritance order (tzav yerusha) declares who a deceased person's heirs are when there is no will. A probate order (tzav kiyum tzava'a) confirms a will. In Israel they are issued by the Registrar of Inheritance Affairs, the Family Court or a religious court."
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
          question: "Does Ofer Grunfeld have a law license?",
          answer:
            "Yes. If you are working with him on a case, he can send you his license number."
        },
        {
          question: "I was contacted by Ofer Grunfeld Law Firm about funds in Israel. How can I verify this?",
          answer:
            "Search the official databases yourself, and ask for written documentation before signing any power of attorney."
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
      title: "Discuss Your Case Confidentially",
      text: "Tell me what you know and I will guide you.",
      message: "Hello Ofer, I would like to schedule a consultation.",
      whatsapp: "WhatsApp",
      call: "Phone Call",
      office: "Office",
      addressLabel: "Address",
      hoursLabel: "Office hours",
      hours: "Every day, 08:00-18:00",
      emailLabel: "Email",
      faxLabel: "Fax"
    },
    footer: {
      privacy: "Privacy Policy",
      rights: "All rights reserved."
    },
    contactData: {
      phone: "+972-52-325-2920",
      phoneLink: "+972523252920",
      fax: "+972-9-891-2254",
      email: "ofergrunfeld@gmail.com",
      address: "1 HaNevel St., Kadima-Tzoran, Israel",
      mapQuery: "1 Hanevel St, Kadima, Israel"
    }
  },
  he: {
    nav: {
      label: "ניווט ראשי",
      brand: "עו״ד עופר גרינפלד",
      about: "אודות",
      forensic: "גנאולוגיה פורנזית",
      testimonials: "המלצות",
      faq: "שאלות נפוצות",
      contact: "יצירת קשר",
      menu: "תפריט",
      skip: "דילוג לתוכן"
    },
    hero: {
      title: ["איתור והשבת", "כספים רדומים, נכסים אבודים", "וזכויות ירושה"],
      subtitle: "השירות ניתן גם לתושבי ישראל לשעבר ולאזרחים זרים.",
      primaryCta: "קביעת פגישת ייעוץ"
    },
    about: {
      name: "עופר גרינפלד",
      role: "עו״ד וגנאולוג משפטי",
      facts: [
        "עוסק בעריכת דין משנת 1993",
        "מייעץ לעורכי דין, מנהלי עיזבונות, יזמים, חוקרים פרטיים ומתווכים",
        "עורך חוות דעת גנאולוגיות לבתי המשפט",
        "עיזבונות מורכבים, תכנון משפטי-כלכלי בהליכי קדם-עיזבון והעברה בין-דורית"
      ],
      checkTitle: "קיבלתם ממני פנייה?",
      checkText: "מומלץ לבדוק בעצמכם: חפשו את שמי ברשימת עורכי הדין של לשכת עורכי הדין בישראל.",
      checkMore: "איך עוד אפשר לוודא?"
    },
    forensic: {
      title: "גנאולוגיה פורנזית לפתרון משפטי",
      tree: {
        label: "תרשים אילן יוחסין: סבא וסבתא, ילדיהם והיורשים",
        grandmother: "סבתא",
        grandfather: "סבא",
        uncle: "דוד",
        mother: "אם",
        heir: "יורש/ת"
      },
      services: [
        {
          title: "איתור יורשים",
          description: "זיהוי ואיתור יורשים בארץ ובעולם באמצעות רישומים רשמיים ומחקר גנאולוגי והיסטורי"
        },
        {
          title: "איתור רכוש וכספים רדומים",
          description: "חשבונות בנק ישנים, כספים פנסיוניים שנשכחו, פוליסות ביטוח, קופות גמל, קרנות השתלמות, מלוות חובה ונדל״ן היסטורי"
        },
        {
          title: "איתור עבור מוסדות",
          description: "איתור מנותקי קשר, עמיתים, מבוטחים, ואיתור מוטבים"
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
      title: "מה לקוחות מספרים",
      // First on the page, in this order; everyone else sits behind the "more" control.
      lead: ["Dr. Ross Ulman", "Lorna Zelunzuk", "David Lewin"],
      more: "המלצות נוספות",
      translated: "מתורגם",
      original: "הצגת המקור באנגלית",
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
          role: "מאסק וייל, ויקטוריה, אוסטרליה",
          translation:
            "בחודשים שעברו מאז שעופר יצר איתי קשר באוסטרליה בעניין כספים בישראל שלא ידעתי על קיומם, ועד השבוע, כשהשבת הכספים הושלמה והתיק שלי נסגר, מצאתי בעופר אדם מנומס, אדיב, קשוב, זמין, מאורגן, מסור, אפקטיבי ויעיל. בקיצור, עופר הוא איש מקצוע עם חוש מפותח לשירות. הוא יודע להשיג תוצאות! בלי שום אבל ובלי שום אולי: החוויה שלי כלקוח של עופר הייתה חיובית במאה אחוז, ולכן ההמלצה שלי עליו ועל שירותיו היא ללא הסתייגות."
        },
        {
          quote:
            "We contacted with Ofer in early 2019. Apparently we had dormant funds in Israel that we never knew about! He was professional, efficent, and very personable. Highly recommend.",
          author: "Dr. Michael Clarence Lewis",
          role: "דטרויט, מישיגן, ארה\"ב",
          translation:
            "יצרנו קשר עם עופר בתחילת 2019. התברר שיש לנו בישראל כספים רדומים שמעולם לא ידענו עליהם! הוא היה מקצועי, יעיל ונעים מאוד. מומלץ בחום."
        },
        {
          quote: "Competent, thorough and trustworthy!",
          author: "Michael Kallay",
          role: "סיאטל, וושינגטון, ארה\"ב",
          translation:
            "מיומן, יסודי ואמין!"
        },
        {
          quote:
            "Thank you so much for a great job. We wouldn’t be able to do all of it by ourselves. I would recommend you to anybody looking for a good financial, and not only, lawyer.",
          author: "Zenia Barnea",
          role: "שיקגו, אילינוי, ארה\"ב",
          translation:
            "תודה רבה על עבודה נהדרת. לא היינו מצליחים לעשות את כל זה לבד. ההמלצה שלי עליך נתונה לכל מי שמחפש עורך דין טוב לענייני כספים, ולא רק."
        },
        {
          quote:
            "Ofer thanks for the great and professional service from you. From the first contact and during the quick procedure, you were always very clear, very open and reliable. I thought that everything went very smoothly despite the enormous bureaucratic web. Hope you can help many people.",
          author: "Manja Windmuller",
          role: "הולנד",
          translation:
            "עופר, תודה על השירות הנהדר והמקצועי. מהקשר הראשון ולאורך כל ההליך המהיר היית תמיד ברור מאוד, פתוח מאוד ואמין. בעיניי הכול התנהל בצורה חלקה מאוד, למרות הסבך הבירוקרטי העצום. מקווה שתוכל לעזור לאנשים רבים."
        },
        {
          quote:
            "Congratulations! Ofer Grunfeld has accompanied us, with tenacity and judicious advice, during the last months and the completion of the steps. Francine & Serge.",
          author: "Serge Szmidt",
          role: "צרפת",
          translation:
            "ברכות! עופר גרינפלד ליווה אותנו בנחישות ובעצות נבונות בחודשים האחרונים ועד להשלמת השלבים. פרנסין וסרג׳."
        },
        {
          quote:
            "After living in the US for almost 40 years I didn’t think that we had any funds left in Israel, and then Ofer came into the picture. I must admit, I was skeptical at first and probed him with all the questions in the world. Ofer answered all my questions with much patience, and presented all the documents and references to my full satisfaction. To make a long story short, Ofer demonstrated that he is a true professional, and knowledgeable in finding and retrieving funds that I didn’t even know existed. He kept us updated in every step of the way. We got all our dormant money after a long and tedious battle with the reluctant institutions in Israel. There is nothing to lose, since no fees are being paid upfront. Only after successfully depositing the funds in your bank account will you be asked to pay.",
          author: "Motti Benhaim",
          role: "לוס אנג'לס, קליפורניה, ארה\"ב",
          translation:
            "אחרי כמעט 40 שנה בארצות הברית לא חשבתי שנשארו לנו כספים בישראל, ואז עופר נכנס לתמונה. עליי להודות שבהתחלה היו לי ספקות, ושאלתי אותו את כל השאלות שבעולם. עופר ענה על כל שאלותיי בסבלנות רבה, והציג את כל המסמכים והאסמכתאות לשביעות רצוני המלאה. בקיצור, עופר הוכיח שהוא איש מקצוע אמיתי, שיודע לאתר ולהשיב כספים שכלל לא ידעתי על קיומם. הוא עדכן אותנו בכל שלב. קיבלנו את כל הכספים הרדומים שלנו אחרי מאבק ארוך ומייגע מול המוסדות בישראל, שלא ששו לשתף פעולה. אין מה להפסיד, כי לא משלמים שום שכר טרחה מראש. רק אחרי שהכספים הופקדו בהצלחה בחשבון הבנק שלכם תתבקשו לשלם."
        },
        {
          quote:
            "I would like to thank Ofer for the work he did for me, finding money that I had long forgotten existed. He is honest and diligent. Todah Rabah.",
          author: "Michael Shacham",
          role: "ניו ג'רזי, ארה\"ב",
          translation:
            "תודה לעופר על העבודה שעשה עבורי, ועל כך שמצא כסף ששכחתי מזמן שהוא קיים. הוא ישר וחרוץ. תודה רבה."
        },
        {
          quote:
            "Ofer was very helpful and top professional. He helped us to retrieve large sums of money that we did not know existed. We recommend his services.",
          author: "Nadav Hadari",
          role: "אוסטרליה",
          translation:
            "עופר עזר מאוד והיה מקצועי ביותר. הוא עזר לנו להשיב סכומי כסף גדולים שלא ידענו על קיומם. אנחנו ממליצים על שירותיו."
        },
        {
          quote:
            "Ofer found dormant funds of ours after 30 years. It was amazing! He dealt with everything in such a professional way, truly represented our interests in the best way possible and acted on our behalf with the various institutions. He even came with us to some of the authorities to help us through the paper work. I cannot recommend Ofer highly enough.",
          author: "Lorna Zelunzuk",
          role: "אוסטרליה",
          translation:
            "עופר מצא כספים רדומים שלנו אחרי 30 שנה. זה היה מדהים! הוא טיפל בהכול בצורה מקצועית כל כך, ייצג באמת את האינטרסים שלנו בצורה הטובה ביותר ופעל בשמנו מול המוסדות השונים. הוא אפילו הגיע איתנו לכמה מהרשויות כדי לעזור לנו עם הניירת. אין לי די מילים להמליץ על עופר."
        },
        {
          quote:
            "I would like to thank Ofer much for his help getting funds I forgot about. It was hard work against a stuburn insurance company, but when Ofer is on your side you can be assure the money will get to your bank account - even in far Australia.",
          author: "Zvi Sherman",
          role: "אוסטרליה",
          translation:
            "תודה רבה לעופר על העזרה בהשגת כספים ששכחתי מהם. זו הייתה עבודה קשה מול חברת ביטוח עקשנית, אבל כשעופר לצידכם אתם יכולים להיות בטוחים שהכסף יגיע לחשבון הבנק שלכם, אפילו באוסטרליה הרחוקה."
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
          role: "דרום אפריקה",
          translation:
            "שירות משפטי יעיל, אדיב ומקצועי. קיבלנו בחזרה כספים שלא ידענו שיש לנו. תודה עופר."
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
          role: "לונדון, בריטניה",
          translation:
            "זה כמה שנים שיש לי העונג לשתף פעולה עם עופר. הוא הופיע בחיי לראשונה כשהציע לעזור לי לפתור כמה מהחיפושים הגנאולוגיים שלי בישראל, שנתקעו. מאז חיפשתי, מצאתי ופתרתי מקרים גנאולוגיים קשים. הגנאולוגיה היא גם המקצוע שלי, ולכן ביכולתי להעיד שהמיזם העולמי של עופר, איתור והשבה של כספים אבודים ולא נדרשים בישראל עבור ישראלים לשעבר, הוא משימה חשובה שמביאה תועלת לכולם."
        }
      ]
    },
    faq: {
      title: "שאלות נפוצות",
      updated: "עודכן לאחרונה",
      items: [
        {
          question: "מיהו עו\"ד עופר גרינפלד?",
          answer:
            "עו\"ד עופר גרינפלד (באנגלית Ofer Grunfeld, ולעיתים נכתב בטעות Greenfield או Greenfeld) הוא עורך דין ישראלי וגנאולוג משפטי, העוסק בעריכת דין משנת 1993. המשרד מטפל בישראלים לשעבר רבים המתגוררים בחו\"ל, בעיקר בארה\"ב ובקנדה."
        },
        {
          question: "מהם כספים רדומים?",
          answer:
            "כספים רדומים הם כספים ונכסים שבעליהם או יורשיהם איבדו קשר עם הגוף שמחזיק בהם. במקרים רבים הבעלים עבר דירה, היגר מישראל או נפטר, והמשפחה אינה יודעת שהכספים קיימים."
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
            "צו ירושה קובע מי הם יורשי הנפטר כשאין צוואה, וצו קיום צוואה מאשר צוואה. בישראל הם ניתנים על ידי הרשם לענייני ירושה, בית המשפט לענייני משפחה או בית דין דתי."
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
          question: "האם לעופר גרינפלד יש רישיון עריכת דין?",
          answer:
            "כן. אם אתם עובדים איתו על תיק, הוא יכול לשלוח לכם את מספר הרישיון."
        },
        {
          question: "פנו אליי ממשרדו של עו\"ד עופר גרינפלד בעניין כספים. איך אוכל לוודא?",
          answer:
            "חפשו בעצמכם במאגרים הרשמיים, ובקשו מסמכים בכתב לפני חתימה על ייפוי כוח."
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
      title: "שיחה ממוקדת על המקרה שלכם",
      text: "ספרו לי מה ידוע לכם, ואכוון אתכם לשלב הבא בצורה ברורה ומעשית.",
      message: "היי עופר, אשמח לקבוע פגישת ייעוץ.",
      whatsapp: "וואטסאפ",
      call: "שיחת טלפון",
      office: "משרד",
      addressLabel: "כתובת",
      hoursLabel: "שעות פעילות",
      hours: "כל יום, 08:00-18:00",
      emailLabel: "אימייל",
      faxLabel: "פקס"
    },
    footer: {
      privacy: "מדיניות פרטיות",
      rights: "כל הזכויות שמורות."
    },
    contactData: {
      phone: "052-325-2920",
      phoneLink: "+972523252920",
      fax: "09-891-2254",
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
    () => ({ language, t: translations[language] }),
    [language]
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

