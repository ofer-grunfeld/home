import type { Strings } from "./types";

const lt: Strings = {
  nav: {
    label: "Pagrindinis meniu",
    brand: "Ofer Grunfeld Law Firm",
    about: "Apie mane",
    forensic: "Teisinė genealogija",
    testimonials: "Atsiliepimai",
    faq: "Klausimai",
    contact: "Kontaktai",
    menu: "Meniu",
    skip: "Pereiti prie turinio"
  },
  language: {
    label: "Kalba",
    all: "Visos kalbos"
  },
  hero: {
    title: ["Užmirštų lėšų, neatsiimto", "turto ir paveldėjimo teisių", "paieška ir susigrąžinimas"],
    subtitle: "Paslaugos taip pat teikiamos buvusiems Izraelio gyventojams ir užsienio piliečiams.",
    primaryCta: "Registruotis konsultacijai"
  },
  about: {
    name: "Ofer Grunfeld",
    role: "Izraelio advokatas ir teisinis genealogas",
    facts: [
      "Advokato praktika nuo 1993 m.",
      "Konsultuoja advokatus, testamentų vykdytojus, privačius detektyvus ir nekilnojamojo turto agentus",
      "Teikia teismams genealogines eksperto išvadas",
      "Sudėtingų palikimų administravimas, paveldėjimo planavimas ir turto perdavimas iš kartos į kartą"
    ],
    checkTitle: "Ar susisiekiau su jumis?",
    checkText: "Prašau tai patikrinti savarankiškai: susiraskite mano vardą ir pavardę viešame Izraelio advokatų asociacijos (Israel Bar Association) advokatų sąraše.",
    checkMore: "Kaip dar galiu tai patikrinti?"
  },
  forensic: {
    title: "Teisinė genealogija teisiniams klausimams spręsti",
    tree: {
      label: "Giminės medžio schema: seneliai, jų vaikai ir įpėdiniai",
      grandmother: "Senelė",
      grandfather: "Senelis",
      uncle: "Dėdė",
      mother: "Motina",
      heir: "Įpėdinis"
    },
    services: [
      {
        title: "Įpėdinių paieška",
        description: "Įpėdinių nustatymas ir paieška visame pasaulyje, remiantis oficialiais įrašais ir istoriniais tyrimais"
      },
      {
        title: "Užmirštos lėšos ir turtas",
        description: "Senos banko sąskaitos, užmirštos pensijų fondų lėšos, draudimo polisai, kaupiamieji fondai, kvalifikacijos kėlimo fondai, privalomosios paskolos valstybei (milveh hova) ir neatsiimtas nekilnojamasis turtas"
      },
      {
        title: "Asmenų paieška institucijoms",
        description: "Asmenų, su kuriais nutrūko ryšys, fondų dalyvių, apdraustųjų ir naudos gavėjų paieška"
      },
      {
        title: "Giminės medžiai",
        description: "Giminės medžių sudarymas remiantis oficialiais ir archyviniais dokumentais"
      },
      {
        title: "Paveldėjimo ginčai teisme",
        description: "Konsultacijos teisiniais klausimais, prašymų ir ieškinių teikimas bei bylų vedimas"
      }
    ]
  },
  testimonials: {
    title: "Ką sako klientai",
    more: "Dar {n} atsiliepimų",
    translated: "išversta",
    original: {
      en: "Rodyti originalą anglų kalba",
      he: "Rodyti originalą hebrajų kalba"
    },
    reviews: {
      magori: {
        place: "Izraelis",
        text: "Norėjau padėkoti Jums, Ofer, už nuostabų ir greitą darbą tvarkant mano močiutės pinigų reikalus. Viskas vyko taip greitai, patikimai ir profesionaliai. Tai buvo nuostabi staigmena, labai ačiū."
      },
      ulman: {
        place: "Musk Vale, Viktorija, Australija",
        text: "Per tuos kelis mėnesius, nuo tada, kai Ofer susisiekė su manimi Australijoje dėl lėšų Izraelyje, apie kurias nežinojau, iki šios savaitės, kai lėšos buvo galutinai susigrąžintos ir jis užbaigė mano bylą, įsitikinau, kad Ofer yra mandagus, paslaugus, dėmesingas, operatyvus, organizuotas, pareigingas, rezultatyvus ir efektyvus. Trumpai tariant, Ofer yra profesionalas, puikiai suprantantis, ką reiškia rūpintis klientu. Jis žino, kaip pasiekti rezultatų! Jokių „jeigu“, „bet“ ar „galbūt“: mano, kaip Ofer kliento, patirtis buvo 100 % teigiama, todėl be jokių išlygų rekomenduoju jį ir jo paslaugas."
      },
      lewis: {
        place: "Detroitas, Mičiganas, JAV",
        text: "Su Ofer susisiekėme 2019 m. pradžioje. Pasirodo, Izraelyje turėjome užmirštų lėšų, apie kurias niekada nežinojome! Jis buvo profesionalus, efektyvus ir labai malonus. Labai rekomenduoju."
      },
      kallay: {
        place: "Sietlas, Vašingtono valstija, JAV",
        text: "Kompetentingas, kruopštus ir patikimas!"
      },
      barnea: {
        place: "Čikaga, Ilinojus, JAV",
        text: "Labai ačiū už puikų darbą. Patys viso to nebūtume padarę. Rekomenduočiau Jus kiekvienam, kas ieško gero advokato finansiniams, ir ne tik, reikalams."
      },
      windmuller: {
        place: "Olandija",
        text: "Ofer, ačiū už puikų ir profesionalų Jūsų darbą. Nuo pirmojo kontakto ir per visą greitą procedūrą visada viską aiškinote labai aiškiai, buvote labai atviras ir patikimas. Manau, kad viskas vyko labai sklandžiai, nepaisant milžiniškų biurokratinių pinklių. Tikiuosi, kad galėsite padėti daugeliui žmonių."
      },
      szmidt: {
        place: "Prancūzija",
        text: "Sveikiname! Ofer Grunfeld atkakliai ir su išmintingais patarimais lydėjo mus pastaraisiais mėnesiais, kol visi etapai buvo užbaigti. Francine ir Serge."
      },
      benhaim: {
        place: "Los Andželas, Kalifornija, JAV",
        text: "Po beveik 40 metų gyvenimo JAV nemaniau, kad Izraelyje dar turime kokių nors lėšų, ir tada atsirado Ofer. Turiu pripažinti, kad iš pradžių abejojau ir uždaviau jam visus įmanomus klausimus. Ofer labai kantriai atsakė į visus mano klausimus ir pateikė visus dokumentus bei nuorodas, ir tai mane visiškai patenkino. Trumpai tariant, Ofer įrodė, kad yra tikras profesionalas, išmanantis, kaip rasti ir susigrąžinti lėšas, apie kurias aš net nežinojau. Jis informavo mus apie kiekvieną žingsnį. Visus savo užmirštus pinigus atgavome po ilgos ir varginančios kovos su nenoriai bendradarbiaujančiomis Izraelio institucijomis. Neturite ko prarasti, nes iš anksto nieko mokėti nereikia. Sumokėti jūsų paprašys tik tada, kai lėšos bus sėkmingai įskaitytos į jūsų banko sąskaitą."
      },
      shacham: {
        place: "Naujasis Džersis, JAV",
        text: "Noriu padėkoti Ofer už darbą, kurį jis dėl manęs atliko, surasdamas pinigus, kuriuos seniai pamiršau. Jis sąžiningas ir stropus. Todah Rabah."
      },
      hadari: {
        place: "Australija",
        text: "Ofer labai padėjo ir buvo aukščiausio lygio profesionalas. Jis padėjo mums susigrąžinti dideles pinigų sumas, apie kurias nežinojome. Rekomenduojame jo paslaugas."
      },
      zelunzuk: {
        place: "Australija",
        text: "Ofer po 30 metų rado mūsų užmirštas lėšas. Tai buvo nuostabu! Jis viską sutvarkė taip profesionaliai, iš tiesų kuo geriausiai atstovavo mūsų interesams ir mūsų vardu bendravo su įvairiomis institucijomis. Jis net kartu su mumis ėjo į kai kurias įstaigas, kad padėtų sutvarkyti dokumentus. Man trūksta žodžių, kad pakankamai rekomenduočiau Ofer."
      },
      sherman: {
        place: "Australija",
        text: "Noriu labai padėkoti Ofer už pagalbą gaunant lėšas, kurias pamiršau. Tai buvo sunkus darbas kovojant su užsispyrusia draudimo bendrove, bet kai Ofer yra jūsų pusėje, galite būti tikri, kad pinigai pasieks jūsų banko sąskaitą, net ir tolimojoje Australijoje."
      },
      shenkar: {
        place: "Izraelis",
        text: "Ofer Grunfeld, labai ačiū. Jums pavyko padaryti tai, ko nepavyko jokiam kitam advokatui. Džiaugiuosi, kad išrūpinote mano mamai visas jai priklausiusias lėšas. Šaunuolis!"
      },
      zuker: {
        place: "Izraelis",
        text: "Šilta rekomendacija iš visai neseniai įgytos asmeninės patirties ieškant užmirštų lėšų. Kiekvienas, kas skaito šį įrašą, tesusisiekia su advokatu Ofer Grunfeld. Jis ir malonus, ir profesionalus, ir matyti, kad žino, ko ir kaip ieškoti. Trumpai ir aiškiai: šiltai rekomenduoju visiems."
      },
      snir: {
        place: "Australija",
        text: "Šiltai rekomenduoju."
      },
      behar: {
        place: "Pietų Afrika",
        text: "Efektyvios, malonios ir profesionalios teisinės paslaugos. Atgavome lėšas, apie kurias nežinojome. Ačiū, Ofer."
      },
      perez: {
        place: "Izraelis",
        text: "Ofer, labai ačiū. Gera, kad yra tokių žmonių kaip Jūs: profesionalus, kruopštus ir pasiekiantis rezultatų. Šiltai rekomenduoju, advokatas iš Dievo malonės."
      },
      benari: {
        place: "Izraelis",
        text: "Brangus Ofer, ačiū už didelę Jūsų pagalbą ieškant prarastų lėšų. Labai šiltai rekomenduoju kreiptis į Jus pagalbos."
      },
      gonen: {
        place: "Izraelis",
        text: "Jei ieškote paslaugumo, profesionalumo, sąžiningumo, rūpesčio ir dorumo, advokatas Ofer Grunfeld yra tinkamas žmogus. Tai žmogus, kuriam rūpi ne tik pinigai, bet pirmiausia žmonės."
      },
      lewin: {
        place: "Londonas, Jungtinė Karalystė",
        text: "Jau ne vienerius metus turiu malonumą bendradarbiauti su Ofer. Pirmą kartą Ofer mano gyvenime pasirodė, kai pasiūlė man padėti, nes kelios mano genealoginės paieškos Izraelyje buvo įstrigusios. Nuo to laiko ieškojau, radau ir išsprendžiau sudėtingų genealoginių atvejų. Genealogija yra ir mano užsiėmimas, todėl galiu paliudyti, kad pasaulinis Ofer projektas, kuriuo buvusiems izraeliečiams ieškoma ir susigrąžinama prarastų ir neatsiimtų lėšų Izraelyje, yra svarbus darbas, naudingas visiems."
      }
    }
  },
  faq: {
    title: "Dažniausiai užduodami klausimai",
    updated: "Paskutinį kartą atnaujinta",
    items: [
      {
        question: "Kas yra Ofer Grunfeld?",
        answer: "Ofer Grunfeld (jo pavardė kartais klaidingai rašoma Ofer Greenfield arba Ofer Greenfeld) yra Izraelio advokatas ir teisinis genealogas, advokato praktika besiverčiantis nuo 1993 m. Tarp jo klientų yra daug buvusių Izraelio gyventojų, dabar gyvenančių užsienyje, ypač Jungtinėse Amerikos Valstijose ir Kanadoje."
      },
      {
        question: "Kas yra užmirštos lėšos Izraelyje?",
        answer: "Užmirštos lėšos – tai turtas, kurio savininkai ar įpėdiniai prarado ryšį su jį laikančia institucija. Dažnai savininkas būna persikėlęs, emigravęs iš Izraelio arba miręs, o šeima nežino, kad tokių lėšų yra."
      },
      {
        question: "Ar užmirštų lėšų galima ieškoti savarankiškai ir nemokamai?",
        answer: "Taip. Izraelio bankas administruoja nemokamą paieškos sistemą Har HaKesef 2, kurioje galima ieškoti užmirštų banko sąskaitų ir indėlių. Izraelio finansų ministerija administruoja nemokamą paieškos sistemą Har HaKesef, kurioje galima ieškoti pensijų santaupų ir gyvybės draudimo polisų, o Generalinis administratorius (Administrator General) siūlo nemokamą apleisto turto paiešką. Teisinės pagalbos paprastai prireikia tada, kai kas nors randama: reikia įrodyti teisę į lėšas, gauti paveldėjimo nutartį arba testamento patvirtinimo nutartį, spręsti klausimą su institucija, kuri lėšų neišmoka, kai įpėdiniai gyvena užsienyje arba kai palikimas senas ir sudėtingas."
      },
      {
        question: "Kaip rasti mirusio giminaičio paliktas lėšas?",
        answer: "Oficialiose duomenų bazėse ieškokite ir mirusiojo vardu, įskaitant ankstesnius vardus ir pavardes ir kitus rašybos variantus. Kad išmokėtų lėšas, institucijos paprastai reikalauja mirties liudijimo ir Izraelyje išduotos paveldėjimo nutarties arba testamento patvirtinimo nutarties. Kaupiamuosiuose fonduose santaupos išmokamos fondo dalyvio paskirtiems naudos gavėjams ir tik tada, kai jų nėra, įpėdiniams pagal paveldėjimo nutartį. Pensijų fonduose pirmiausia sutuoktiniui ir vaikams mokama maitintojo netekimo pensija; tik jei nėra asmenų, kuriems ši pensija priklauso, lėšos išmokamos paskirtiems naudos gavėjams, o jei nėra ir jų, įpėdiniams."
      },
      {
        question: "Kas yra Izraelio paveldėjimo nutartis ir kas ją išduoda?",
        answer: "Paveldėjimo nutartimi (tzav yerusha) nustatoma, kas yra mirusiojo įpėdiniai, kai testamento nėra. Testamento patvirtinimo nutartimi (tzav kiyum tzava'a) patvirtinamas testamentas. Izraelyje jas išduoda Paveldėjimo reikalų registratorius, Šeimos bylų teismas arba religinis teismas."
      },
      {
        question: "Kas yra teisinis genealogas?",
        answer: "Teisinis (paveldėjimo) genealogas tiria giminystės ryšius pagal civilinės būklės, religinių bendruomenių ir archyvų įrašus, kad nustatytų teisėtus mirusiojo įpėdinius ir įrodytų jų giminystę. Darbo rezultatas – dokumentais pagrįstas giminės medis ir genealoginė eksperto išvada, kurią galima pateikti teismui arba Paveldėjimo reikalų registratoriui."
      },
      {
        question: "Kada reikia genealoginės eksperto išvados?",
        answer: "Kai dalis įpėdinių nežinomi, gyvena užsienyje arba jų giminystę su mirusiuoju sunku įrodyti, pavyzdžiui, prieš kelis dešimtmečius emigravusių žmonių arba Holokausto aukų palikimų bylose. Išvadoje aprašoma paieškos eiga ir jos rezultatai, ir ji padeda parodyti teismui, kad visų įpėdinių buvo ieškoma pakankamai rūpestingai."
      },
      {
        question: "Ar Ofer Grunfeld turi advokato licenciją?",
        answer: "Taip. Jei bendradarbiaujate su juo dėl bylos, jis gali atsiųsti jums savo licencijos numerį."
      },
      {
        question: "Su manimi susisiekė Ofer Grunfeld Law Firm dėl lėšų Izraelyje. Kaip galiu tai patikrinti?",
        answer: "Savarankiškai atlikite paiešką oficialiose duomenų bazėse ir, prieš pasirašydami bet kokį įgaliojimą, paprašykite rašytinių dokumentų."
      }
    ]
  },
  meta: {
    title: "Ofer Grunfeld Law Firm | Užmirštos lėšos ir palikimas Izraelyje",
    description: "Izraelio advokatas ir teisinis genealogas nuo 1993 m.: užmirštos lėšos ir neatsiimtas turtas Izraelyje, įpėdinių paieška visame pasaulyje, eksperto išvados teismams.",
    ogImageAlt: "Ofer Grunfeld Law Firm: įpėdinių paieška, užmirštos lėšos ir teisinė genealogija, Izraelis"
  },
  contact: {
    title: "Aptarkite savo bylą konfidencialiai",
    text: "Papasakokite, ką žinote, o aš patarsiu, ką daryti toliau.",
    message: "Laba diena, Ofer, norėčiau užsiregistruoti konsultacijai.",
    whatsapp: "WhatsApp",
    call: "Skambinti",
    office: "Biuras",
    addressLabel: "Adresas",
    hoursLabel: "Darbo laikas",
    hours: "Kasdien 08:00–18:00 (Izraelio laiku)",
    emailLabel: "El. paštas",
    faxLabel: "Faksas",
    address: "1 HaNevel St., Kadima-Tzoran, Izraelis",
    answersIn: "Ofer atsako anglų ir hebrajų kalbomis."
  },
  footer: {
    privacy: "Privatumo politika",
    rights: "Visos teisės saugomos."
  }
};

export default lt;
