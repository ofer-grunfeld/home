// Every client review in the words it was written in. Translations and places are in src/strings/<language>.ts, by id.
export type Review = {
  id: string;
  lang: "en" | "he";
  // Hebrew names have a Latin spelling for the other languages.
  author: string | { he: string; latin: string };
  quote: string;
};

// First on the page, in this order; everyone else sits behind the "more" control.
export const LEAD = ["ulman", "zelunzuk", "lewin"];

export const reviews: Review[] = [
  {
    id: "magori",
    lang: "he",
    author: {
      he: "אפרת מגורי",
      latin: "Efrat Magori"
    },
    quote: "רציתי להודות לך עופר על השירות המדהים והזריז על הטיפול בכסף של סבתי. זה היה כל כך זריז והכל באמינות ובמקצועיות. זו היתה הפתעה מדהימה, תודה רבה."
  },
  {
    id: "ulman",
    lang: "en",
    author: "Dr. Ross Ulman",
    quote: "During the few months beginning when Ofer got in touch with me in Australia about some funds in Israel I did not know existed, and ending this week when the funds retrieval was complete and he closed my file, I found Ofer polite, courteous, attentive, responsive, organised, conscientious, effective and efficient. In short, Ofer is a professional with a keen sense of client service. He knows how to achieve results! I have no ifs, buts or maybes - my experience as Ofer's client was 100% positive, and so I unreservedly recommend him and his service."
  },
  {
    id: "lewis",
    lang: "en",
    author: "Dr. Michael Clarence Lewis",
    quote: "We contacted with Ofer in early 2019. Apparently we had dormant funds in Israel that we never knew about! He was professional, efficent, and very personable. Highly recommend."
  },
  {
    id: "kallay",
    lang: "en",
    author: "Michael Kallay",
    quote: "Competent, thorough and trustworthy!"
  },
  {
    id: "barnea",
    lang: "en",
    author: "Zenia Barnea",
    quote: "Thank you so much for a great job. We wouldn’t be able to do all of it by ourselves. I would recommend you to anybody looking for a good financial, and not only, lawyer."
  },
  {
    id: "windmuller",
    lang: "en",
    author: "Manja Windmuller",
    quote: "Ofer thanks for the great and professional service from you. From the first contact and during the quick procedure, you were always very clear, very open and reliable. I thought that everything went very smoothly despite the enormous bureaucratic web. Hope you can help many people."
  },
  {
    id: "szmidt",
    lang: "en",
    author: "Serge Szmidt",
    quote: "Congratulations! Ofer Grunfeld has accompanied us, with tenacity and judicious advice, during the last months and the completion of the steps. Francine & Serge."
  },
  {
    id: "benhaim",
    lang: "en",
    author: "Motti Benhaim",
    quote: "After living in the US for almost 40 years I didn’t think that we had any funds left in Israel, and then Ofer came into the picture. I must admit, I was skeptical at first and probed him with all the questions in the world. Ofer answered all my questions with much patience, and presented all the documents and references to my full satisfaction. To make a long story short, Ofer demonstrated that he is a true professional, and knowledgeable in finding and retrieving funds that I didn’t even know existed. He kept us updated in every step of the way. We got all our dormant money after a long and tedious battle with the reluctant institutions in Israel. There is nothing to lose, since no fees are being paid upfront. Only after successfully depositing the funds in your bank account will you be asked to pay."
  },
  {
    id: "shacham",
    lang: "en",
    author: "Michael Shacham",
    quote: "I would like to thank Ofer for the work he did for me, finding money that I had long forgotten existed. He is honest and diligent. Todah Rabah."
  },
  {
    id: "hadari",
    lang: "en",
    author: "Nadav Hadari",
    quote: "Ofer was very helpful and top professional. He helped us to retrieve large sums of money that we did not know existed. We recommend his services."
  },
  {
    id: "zelunzuk",
    lang: "en",
    author: "Lorna Zelunzuk",
    quote: "Ofer found dormant funds of ours after 30 years. It was amazing! He dealt with everything in such a professional way, truly represented our interests in the best way possible and acted on our behalf with the various institutions. He even came with us to some of the authorities to help us through the paper work. I cannot recommend Ofer highly enough."
  },
  {
    id: "sherman",
    lang: "en",
    author: "Zvi Sherman",
    quote: "I would like to thank Ofer much for his help getting funds I forgot about. It was hard work against a stuburn insurance company, but when Ofer is on your side you can be assure the money will get to your bank account - even in far Australia."
  },
  {
    id: "shenkar",
    lang: "he",
    author: {
      he: "אורטל קראל שנקר",
      latin: "Ortal Kral Shenkar"
    },
    quote: "עופר גרינפלד תודה רבה. הצלחת לעשות את מה שאף עורך דין לא הצליח. שמחה שהוצאת לאימי את כל הכספים שהגיעו לה. כל הכבוד."
  },
  {
    id: "zuker",
    lang: "he",
    author: "Ran Zuker",
    quote: "המלצה חמה מניסיון אישי טרי לאיתור כספים רדומים. כל מי שקורא את הפוסט שיצור קשר עם עו\"ד עופר גרינפלד. הוא גם נחמד, הוא גם מקצועי, ונראה שיודע מה ואיך לחפש. בקיצור ולעניין, המלצה חמה לכולם."
  },
  {
    id: "snir",
    lang: "he",
    author: "Oren Snir",
    quote: "ממליץ בחום."
  },
  {
    id: "behar",
    lang: "en",
    author: "Marta Gerdel de Behar",
    quote: "Efficient, kind and professional legal service. We recovered funds that we didn't know we had. Thank you Ofer."
  },
  {
    id: "perez",
    lang: "he",
    author: "Moshe Perez",
    quote: "עופר תודה רבה, טוב שיש אנשים כמוך, מקצועי, יסודי ובעל תוצאות, ממליץ בחום, עו\"ד בחסד עליון."
  },
  {
    id: "benari",
    lang: "he",
    author: "Neomi Kapach Ben-Ari",
    quote: "עופר יקר, תודה על עזרתך הרבה באיתור כספים אבודים. ממליצה להיעזר בך בחום רב."
  },
  {
    id: "gonen",
    lang: "he",
    author: {
      he: "רוני גונן",
      latin: "Roni Gonen"
    },
    quote: "אם אתם מחפשים שירותיות, מקצועיות, הגינות, איכפתיות ויושרה, עו\"ד עופר גרינפלד הוא האדם הנכון. בן אדם שאכפת לו לא רק מכסף אלא בעיקר מאנשים."
  },
  {
    id: "lewin",
    lang: "en",
    author: "David Lewin",
    quote: "I have had the pleasure of cooperating with Ofer for a number of years. Ofer first appeared in my life when he offered to help me solve some of my genealogy searches in Israel which had become bogged down. Since then I have sought, found and solved difficult genealogy cases. As a genealogist myself I can testify that Ofer's worldwide project of finding and recovering lost and unclaimed funds in Israel for former Israelis is an important task that brings benefit to all."
  }
];
