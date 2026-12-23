// Every client review in the words it was written in. Translations are in src/strings/<language>.ts, by id.
// No names without the client's written consent, and nothing about fees. The id is the country and a number.
export type Review = {
  id: string;
  lang: "en" | "he";
  quote: string;
};

// First on the page, in this order; everyone else sits behind the "more" control.
export const LEAD = ["au1", "au3", "gb1"];

export const reviews: Review[] = [
  {
    id: "il1",
    lang: "he",
    quote: "רציתי להודות לך עופר על השירות המדהים והזריז על הטיפול בכסף של סבתי. זה היה כל כך זריז והכל באמינות ובמקצועיות. זו היתה הפתעה מדהימה, תודה רבה."
  },
  {
    id: "au1",
    lang: "en",
    quote: "During the few months beginning when Ofer got in touch with me in Australia about some funds in Israel I did not know existed, and ending this week when the funds retrieval was complete and he closed my file, I found Ofer polite, courteous, attentive, responsive, organised, conscientious, effective and efficient. In short, Ofer is a professional with a keen sense of client service. He knows how to achieve results! I have no ifs, buts or maybes - my experience as Ofer's client was 100% positive, and so I unreservedly recommend him and his service."
  },
  {
    id: "us1",
    lang: "en",
    quote: "We contacted with Ofer in early 2019. Apparently we had dormant funds in Israel that we never knew about! He was professional, efficent, and very personable. Highly recommend."
  },
  {
    id: "us2",
    lang: "en",
    quote: "Competent, thorough and trustworthy!"
  },
  {
    id: "us3",
    lang: "en",
    quote: "Thank you so much for a great job. We wouldn’t be able to do all of it by ourselves. I would recommend you to anybody looking for a good financial, and not only, lawyer."
  },
  {
    id: "nl1",
    lang: "en",
    quote: "Ofer thanks for the great and professional service from you. From the first contact and during the quick procedure, you were always very clear, very open and reliable. I thought that everything went very smoothly despite the enormous bureaucratic web. Hope you can help many people."
  },
  {
    id: "fr1",
    lang: "en",
    quote: "Congratulations! Ofer Grunfeld has accompanied us, with tenacity and judicious advice, during the last months and the completion of the steps."
  },
  {
    id: "us4",
    lang: "en",
    quote: "After living in the US for almost 40 years I didn’t think that we had any funds left in Israel, and then Ofer came into the picture. I must admit, I was skeptical at first and probed him with all the questions in the world. Ofer answered all my questions with much patience, and presented all the documents and references to my full satisfaction. To make a long story short, Ofer demonstrated that he is a true professional, and knowledgeable in finding and retrieving funds that I didn’t even know existed. He kept us updated in every step of the way. We got all our dormant money after a long and tedious battle with the reluctant institutions in Israel."
  },
  {
    id: "us5",
    lang: "en",
    quote: "I would like to thank Ofer for the work he did for me, finding money that I had long forgotten existed. He is honest and diligent. Todah Rabah."
  },
  {
    id: "au2",
    lang: "en",
    quote: "Ofer was very helpful and top professional. He helped us to retrieve large sums of money that we did not know existed. We recommend his services."
  },
  {
    id: "au3",
    lang: "en",
    quote: "Ofer found dormant funds of ours after 30 years. It was amazing! He dealt with everything in such a professional way, truly represented our interests in the best way possible and acted on our behalf with the various institutions. He even came with us to some of the authorities to help us through the paper work. I cannot recommend Ofer highly enough."
  },
  {
    id: "au4",
    lang: "en",
    quote: "I would like to thank Ofer much for his help getting funds I forgot about. It was hard work against a stuburn insurance company, but when Ofer is on your side you can be assure the money will get to your bank account - even in far Australia."
  },
  {
    id: "il2",
    lang: "he",
    quote: "עופר גרינפלד תודה רבה. הצלחת לעשות את מה שאף עורך דין לא הצליח. שמחה שהוצאת לאימי את כל הכספים שהגיעו לה. כל הכבוד."
  },
  {
    id: "il3",
    lang: "he",
    quote: "המלצה חמה מניסיון אישי טרי לאיתור כספים רדומים. כל מי שקורא את הפוסט שיצור קשר עם עו\"ד עופר גרינפלד. הוא גם נחמד, הוא גם מקצועי, ונראה שיודע מה ואיך לחפש. בקיצור ולעניין, המלצה חמה לכולם."
  },
  {
    id: "au5",
    lang: "he",
    quote: "ממליץ בחום."
  },
  {
    id: "za1",
    lang: "en",
    quote: "Efficient, kind and professional legal service. We recovered funds that we didn't know we had. Thank you Ofer."
  },
  {
    id: "il4",
    lang: "he",
    quote: "עופר תודה רבה, טוב שיש אנשים כמוך, מקצועי, יסודי ובעל תוצאות, ממליץ בחום, עו\"ד בחסד עליון."
  },
  {
    id: "il5",
    lang: "he",
    quote: "עופר יקר, תודה על עזרתך הרבה באיתור כספים אבודים. ממליצה להיעזר בך בחום רב."
  },
  {
    id: "il6",
    lang: "he",
    quote: "אם אתם מחפשים שירותיות, מקצועיות, הגינות, איכפתיות ויושרה, עו\"ד עופר גרינפלד הוא האדם הנכון. בן אדם שאכפת לו לא רק מכסף אלא בעיקר מאנשים."
  },
  {
    id: "gb1",
    lang: "en",
    quote: "I have had the pleasure of cooperating with Ofer for a number of years. Ofer first appeared in my life when he offered to help me solve some of my genealogy searches in Israel which had become bogged down. Since then I have sought, found and solved difficult genealogy cases. As a genealogist myself I can testify that Ofer's worldwide project of finding and recovering lost and unclaimed funds in Israel for former Israelis is an important task that brings benefit to all."
  }
];
