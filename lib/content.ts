import { MAX_HOURS, PRICES, rwf, totalFor, type InfoSlug, type Lang, type ServiceKey } from "./site";

const FIRST = rwf(PRICES.firstHour);
const EXTRA = rwf(PRICES.extraHour);
const DEPOSIT = rwf(PRICES.deposit);

export type QA = { q: string; a: string };
export type Service = {
  /** Short name for the menu. */
  nav: string;
  name: string;
  price: string;
  priceNote: string;
  short: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  goodForTitle: string;
  goodFor: string[];
  stepsTitle: string;
  steps: string[];
  faq: QA[];
};
export type Info = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  sections: { title: string; body: string[] }[];
};
export type Content = {
  ui: Record<
    | "book" | "services" | "about" | "faq" | "contact" | "terms" | "otherLang"
    | "price" | "seeMore" | "questions" | "otherServices" | "callUs" | "skip" | "menu",
    string
  >;
  home: {
    metaTitle: string;
    metaDescription: string;
    h1: string;
    intro: string;
    choose: string;
    howTitle: string;
    how: { title: string; body: string }[];
    trustTitle: string;
    trust: { title: string; body: string }[];
  };
  form: Record<
    | "title" | "date" | "time" | "pickup" | "destination" | "pickupHint"
    | "destinationHint" | "car" | "carChoose" | "carLabel" | "manual" | "automatic" | "drivers" | "notes" | "notesHint"
    | "hours" | "fewer" | "more" | "hoursHelp" | "total" | "deposit" | "eventAsk" | "eventLink" | "submit" | "after" | "greeting",
    string
  >;
  services: Record<ServiceKey, Service>;
  info: Record<InfoSlug, Info>;
};

const en: Content = {
  ui: {
    book: "Book a driver",
    services: "Services",
    about: "About",
    faq: "Questions",
    contact: "Contact",
    terms: "Terms and privacy",
    otherLang: "Kinyarwanda",
    price: "Price",
    seeMore: "Read more",
    questions: "Common questions",
    otherServices: "Other ways to hire a driver",
    callUs: "Call or WhatsApp",
    skip: "Skip to content",
    menu: "Main menu",
  },
  home: {
    metaTitle: "Umusare: hire a trusted driver in Kigali for your own car",
    metaDescription: `Hire a driver in Kigali for your own car: a sober driver after a night out, or a driver for a few hours or a day. ${FIRST} for the first hour. Book on WhatsApp.`,
    h1: "A trusted driver for your own car",
    intro:
      `Tell us how many hours you need. We send a driver in Kigali who drives you in your own car. ${FIRST} for the first hour, then ${EXTRA} for each extra hour.`,
    choose: "What people book us for",
    howTitle: "How it works",
    how: [
      { title: "Send your trip", body: "Fill in the form. It opens WhatsApp with your details ready to send." },
      { title: "We confirm", body: `We send you the driver's name and phone number. You then pay ${DEPOSIT} of the total.` },
      { title: "Your driver comes to you", body: "They meet you at your car and drive you where you need to go." },
    ],
    trustTitle: "Before you hand over your keys",
    trust: [
      { title: "You know who is coming", body: "We send you the driver's name and phone number before pickup." },
      { title: "You can check the licence", body: "Ask to see the driver's licence and ID when they arrive." },
      { title: "We record the car's condition", body: "The driver takes photos of your car with you before and after the trip." },
      { title: "The price is agreed first", body: "You know what you will pay before the driver sets off." },
    ],
  },
  form: {
    title: "Book a driver",
    date: "Date",
    time: "Pickup time",
    pickup: "Pickup place",
    destination: "Destination",
    pickupHint: "Kimihurura, near the roundabout",
    destinationHint: "Kibagabaga",
    car: "Is your car manual or automatic?",
    carLabel: "Car",
    carChoose: "Choose one",
    manual: "Manual",
    automatic: "Automatic",
    drivers: "Number of drivers",
    notes: "Anything else? (optional)",
    notesHint: "Stops on the way, type of event",
    hours: "How many hours?",
    fewer: "One hour less",
    more: "One hour more",
    hoursHelp: `For more than ${MAX_HOURS} hours or a night away, write to us on WhatsApp.`,
    total: "Total",
    deposit: `${DEPOSIT} before the driver leaves, the rest at the end. Fuel is not included.`,
    eventAsk: "Need several drivers?",
    eventLink: "Ask for event drivers",
    submit: "Continue on WhatsApp",
    after: "Nothing is booked until we confirm on WhatsApp.",
    greeting: "Hello Umusare, I would like to book a driver.",
  },
  services: {
    night: {
      nav: "Sober driver",
      name: "Sober driver",
      price: `${FIRST} for the first hour`,
      priceNote: `then ${EXTRA} for each extra hour`,
      short: "Had a drink? A sober driver takes you and your car home.",
      metaTitle: "Sober driver in Kigali: get home safely in your own car",
      metaDescription: `Been drinking? A sober driver in Kigali comes to you and drives you home in your own car. ${FIRST} for the first hour. Book on WhatsApp.`,
      h1: "Sober driver in Kigali",
      intro:
        "If you have been drinking, don't drive. A sober driver comes to where you are and takes you home in your own car, so it is there in the morning.",
      goodForTitle: "Good for",
      goodFor: [
        "Dinners, bars and nights out",
        "Weddings and family parties",
        "Work events and late meetings",
        "Any night you are too tired to drive",
      ],
      stepsTitle: "How to book for tonight",
      steps: [
        "Book before 6 pm if you can. We plan our drivers for the night at that time.",
        "Tell us where you will be and roughly when you want to leave.",
        "Message us when you are ready. Your driver meets you at your car.",
      ],
      faq: [
        { q: "Which nights do you work?", a: "Friday and Saturday nights. For other nights, ask us and we will tell you if a driver is free." },
        { q: "Can I book late at night?", a: "You can ask at any time, but we can only accept if a driver is free. Booking before 6 pm is the safest choice." },
        { q: "How does the driver get home?", a: "That is included in the price we confirm with you." },
        { q: "What if my plans change?", a: `Tell us on WhatsApp as early as you can. If you cancel before the driver leaves, we return your ${DEPOSIT}. If the driver has already left, we keep it.` },
        { q: "What if the trip takes longer?", a: `We count the time from when the driver arrives. Each extra hour costs ${EXTRA}.` },
      ],
    },
    day: {
      nav: "Driver for a day",
      name: "Driver for a day",
      price: `${FIRST} for the first hour`,
      priceNote: `then ${EXTRA} for each extra hour. 8 hours is ${rwf(totalFor(8))}`,
      short: "A driver for errands, meetings, the airport or a trip upcountry.",
      metaTitle: "Hire a driver for a day in Kigali, in your own car",
      metaDescription: `Hire a driver in Kigali for one day in your own car: meetings, errands, airport and upcountry trips. 8 hours is ${rwf(totalFor(8))}. Book on WhatsApp.`,
      h1: "Hire a driver for the day in Kigali",
      intro:
        "You have a car but need someone to drive it. Hire a driver for a few hours or a full day and use the time to work, rest or look after your guests.",
      goodForTitle: "Good for",
      goodFor: [
        "A day of meetings or errands",
        "Airport pickup and drop-off",
        "Trips outside Kigali",
        "Visiting family, or days when you cannot drive",
      ],
      stepsTitle: "How to book for a day",
      steps: [
        "Book at least one day before, so we can choose the right driver.",
        "Tell us the start time, the places you will visit and when you expect to finish.",
        "We agree the hours and the price before the day.",
      ],
      faq: [
        { q: "Do you also provide the car?", a: "No. Our drivers drive your own car." },
        { q: "What is not included in the price?", a: "Fuel and parking. For trips with a night away, the driver's room and meals are also extra. We agree this before you book." },
        { q: "Can I book the same driver again?", a: "Yes. Tell us the driver's name and we will ask if they are free." },
        { q: "Can I book for several days?", a: "Yes. Send us the dates and we will give you one price." },
      ],
    },
    event: {
      nav: "Event drivers",
      name: "Event drivers",
      price: "Price on request",
      priceNote: "depends on drivers and hours",
      short: "Several drivers for a wedding, party or company event.",
      metaTitle: "Event drivers in Kigali for weddings, parties and companies",
      metaDescription:
        "Book drivers in Kigali for a wedding, party or company event, so your guests get home safely in their own cars. Ask for a price on WhatsApp.",
      h1: "Drivers for your event in Kigali",
      intro:
        "Give your guests a safe way home. We plan drivers for your event, and they take guests home in the guests' own cars.",
      goodForTitle: "Good for",
      goodFor: [
        "Weddings and introductions",
        "Company parties and staff dinners",
        "Bars, hotels and restaurants",
        "Birthdays and private parties",
      ],
      stepsTitle: "How to book for an event",
      steps: [
        "Write to us at least one week before.",
        "Tell us the date, the place, and how many guests may need a driver.",
        "We send you a price and confirm how many drivers we can bring.",
      ],
      faq: [
        { q: "How many drivers do I need?", a: "It depends on how many guests drive and when they leave. Tell us the number of guests and we will suggest a number." },
        { q: "Can guests pay for their own trip?", a: "Yes. You can pay for everyone, or guests can pay for themselves. We agree this before the event." },
        { q: "Do you work with bars and hotels?", a: "Yes. Write to us and we can agree on a regular plan for your customers." },
      ],
    },
  },
  info: {
    about: {
      metaTitle: "About Umusare, driver service in Kigali",
      metaDescription: "Umusare sends drivers in Kigali who drive you in your own car, at night, for a day or for an event.",
      h1: "About Umusare",
      intro: "Umusare is a driver service in Kigali. We do one thing: we send you a driver for your own car.",
      sections: [
        { title: "Why we do it", body: ["People need to get home safely after a night out, and many do not want to leave their car behind. Others have a car but need a driver for a day. We help with both."] },
        { title: "What we don't do", body: ["We do not rent cars, deliver parcels or move furniture."] },
      ],
    },
    faq: {
      metaTitle: "Questions about hiring a driver in Kigali",
      metaDescription: "Prices, booking, payment and safety: answers about hiring an Umusare driver in Kigali for your own car.",
      h1: "Questions about hiring a driver",
      intro: "If your question is not here, write to us on WhatsApp.",
      sections: [],
    },
    contact: {
      metaTitle: "Contact Umusare, driver service in Kigali",
      metaDescription: "Contact Umusare on WhatsApp, by phone or by email to hire a driver in Kigali.",
      h1: "Contact us",
      intro: "WhatsApp is the fastest way to reach us.",
      sections: [],
    },
    "terms-conditions": {
      metaTitle: "Terms and privacy | Umusare",
      metaDescription: "The terms for booking an Umusare driver, and how we use your information.",
      h1: "Terms and privacy",
      intro: "Please read this before you book.",
      sections: [
        { title: "Booking", body: ["A booking is confirmed only when we confirm it on WhatsApp with a price.", "If we cannot find a driver, we will tell you as soon as we know."] },
        { title: "Your car", body: ["Your car must be legal to drive, with valid insurance and documents.", "Before you book, check that your insurance covers another person driving your car.", "Take photos of the car with the driver before and after the trip. Remove cash and valuables."] },
        { title: "Accidents and damage", body: ["If something happens, tell us immediately and follow the law on reporting accidents.", "We agree with you in writing who is responsible for damage before the first trip."] },
        { title: "Payment and cancelling", body: [`The price is ${FIRST} for the first hour and ${EXTRA} for each extra hour, counted from when the driver arrives. Fuel and parking are not included. Event prices are agreed separately.`, `You pay ${DEPOSIT} after we send the driver's name and phone number, and before the driver leaves. It is part of the total.`, `We return the ${DEPOSIT} if our driver does not come, or if you cancel before the driver leaves. We keep it if you cancel after the driver has left.`] },
        { title: "Safety", body: ["A driver may refuse or stop a trip if the car is unsafe, or if anyone threatens them."] },
        { title: "Your information", body: ["The booking form does not save your details on this website. It opens WhatsApp, and you choose whether to send the message.", "We use the details you send to arrange your trip, and share with the driver only what they need.", "This website uses Google Analytics to count visits. To see or delete the information we hold about you, email us."] },
      ],
    },
  },
};

const rw: Content = {
  ui: {
    book: "Saba umushoferi",
    services: "Serivisi",
    about: "Abo turi bo",
    faq: "Ibibazo",
    contact: "Twandikire",
    terms: "Amategeko n'ibanga",
    otherLang: "English",
    price: "Igiciro",
    seeMore: "Soma byinshi",
    questions: "Ibibazo bikunze kubazwa",
    otherServices: "Izindi serivisi z'abashoferi",
    callUs: "Hamagara cyangwa wandike kuri WhatsApp",
    skip: "Jya ku bikubiye ku rupapuro",
    menu: "Ibikubiye ku rubuga",
  },
  home: {
    metaTitle: "Umusare: umushoferi wizewe i Kigali utwara imodoka yawe",
    metaDescription: `Shaka umushoferi i Kigali utwara imodoka yawe, wanyoye cyangwa ukeneye umushoferi w'amasaha make cyangwa umunsi. Isaha ya mbere ni ${FIRST}. Saba kuri WhatsApp.`,
    h1: "Umushoferi wizewe utwara imodoka yawe",
    intro:
      `Tubwire amasaha ukeneye. Tukoherereza umushoferi i Kigali, akagutwara mu modoka yawe. Isaha ya mbere ni ${FIRST}, buri saha yiyongereyeho ni ${EXTRA}.`,
    choose: "Ibyo abantu badusabira",
    howTitle: "Uko bikorwa",
    how: [
      { title: "Ohereza urugendo rwawe", body: "Uzuza ifishi. Ifungura WhatsApp irimo amakuru yawe yiteguye koherezwa." },
      { title: "Turakwemeza", body: `Tukoherereza izina na nimero ya telefone by'umushoferi. Nyuma wishyura ${DEPOSIT} kuri ayo yose.` },
      { title: "Umushoferi aza aho uri", body: "Muhurira ku modoka yawe, akakugeza aho ujya." },
    ],
    trustTitle: "Mbere yo gutanga imfunguzo",
    trust: [
      { title: "Umenya uje kugutwara", body: "Tukoherereza izina na nimero ya telefone by'umushoferi mbere y'uko aza." },
      { title: "Ushobora kureba uruhushya", body: "Saba umushoferi kukwereka uruhushya rwo gutwara n'indangamuntu ahageze." },
      { title: "Dufotora imodoka", body: "Umushoferi afotora imodoka yawe muri kumwe, mbere na nyuma y'urugendo." },
      { title: "Igiciro cyumvikanwaho mbere", body: "Umenya amafaranga uzishyura mbere y'uko umushoferi ahaguruka." },
    ],
  },
  form: {
    title: "Saba umushoferi",
    date: "Itariki",
    time: "Isaha",
    pickup: "Aho agusanga",
    destination: "Aho ujya",
    pickupHint: "Kimihurura, hafi ya rond-point",
    destinationHint: "Kibagabaga",
    car: "Imodoka yawe ni manuel cyangwa automatique?",
    carLabel: "Imodoka",
    carChoose: "Hitamo",
    manual: "Manuel",
    automatic: "Automatique",
    drivers: "Umubare w'abashoferi",
    notes: "Hari ikindi wongeraho? (si ngombwa)",
    notesHint: "Aho muzahagarara, ubwoko bw'ibirori",
    hours: "Amasaha angahe?",
    fewer: "Gabanya isaha imwe",
    more: "Ongeraho isaha imwe",
    hoursHelp: `Niba ukeneye amasaha arenga ${MAX_HOURS} cyangwa kurara mu rugendo, twandikire kuri WhatsApp.`,
    total: "Yose hamwe",
    deposit: `${DEPOSIT} mbere y'uko umushoferi ahaguruka, asigaye ku musozo. Lisansi ntibariwemo.`,
    eventAsk: "Ukeneye abashoferi benshi?",
    eventLink: "Saba abashoferi b'ibirori",
    submit: "Komereza kuri WhatsApp",
    after: "Umushoferi aboneka ari uko tubikwemeje kuri WhatsApp.",
    greeting: "Muraho Umusare, ndashaka umushoferi.",
  },
  services: {
    night: {
      nav: "Nijoro",
      name: "Umushoferi wa nijoro",
      price: `${FIRST} ku isaha ya mbere`,
      priceNote: `buri saha yiyongereyeho ni ${EXTRA}`,
      short: "Wanyoye? Umushoferi utanyoye akugeza mu rugo mu modoka yawe.",
      metaTitle: "Umushoferi wa nijoro i Kigali: taha amahoro wanyoye",
      metaDescription: `Wanyoye inzoga? Umushoferi utanyoye aza aho uri i Kigali, akagucyura mu modoka yawe. Isaha ya mbere ni ${FIRST}. Saba kuri WhatsApp.`,
      h1: "Umushoferi ugucyura nijoro i Kigali",
      intro:
        "Niba wanyoye inzoga, ntutware. Umushoferi utanyoye aza aho uri akagucyura mu modoka yawe, mu gitondo ukayisanga mu rugo.",
      goodForTitle: "Bikwiriye",
      goodFor: [
        "Gusangira, akabari no gusohoka nijoro",
        "Ubukwe n'ibirori by'umuryango",
        "Ibirori by'akazi n'inama zitinda",
        "Ijoro ryose unaniwe ku buryo utatwara",
      ],
      stepsTitle: "Uko wasaba umushoferi w'iri joro",
      steps: [
        "Niba bishoboka, saba mbere ya saa kumi n'ebyiri z'umugoroba. Ni bwo dupanga abashoferi b'ijoro.",
        "Tubwire aho uzaba uri n'isaha uteganya gutahiraho.",
        "Twandikire witeguye gutaha. Umushoferi agusanga ku modoka yawe.",
      ],
      faq: [
        { q: "Mukora mu yahe majoro?", a: "Ku wa gatanu no ku wa gatandatu nijoro. Ku yandi majoro, tubaze tukubwire niba hari umushoferi uhari." },
        { q: "Nshobora gusaba bwije cyane?", a: "Wabaza igihe cyose, ariko twemera ari uko hari umushoferi uhari. Ibyiza ni ugusaba mbere ya saa kumi n'ebyiri z'umugoroba." },
        { q: "Umushoferi ataha ate?", a: "Biba bibariwe mu giciro tukwemeza." },
        { q: "Gahunda ihindutse bigenda bite?", a: `Tubwire kuri WhatsApp hakiri kare. Iyo uhagaritse umushoferi atarahaguruka, tugusubiza ${DEPOSIT} wishyuye. Iyo yamaze guhaguruka, ntasubizwa.` },
        { q: "Urugendo rurenze igihe bigenda bite?", a: `Tubara igihe uhereye umushoferi ageze aho uri. Buri saha yiyongereyeho ni ${EXTRA}.` },
      ],
    },
    day: {
      nav: "Umunsi wose",
      name: "Umushoferi w'umunsi",
      price: `${FIRST} ku isaha ya mbere`,
      priceNote: `buri saha yiyongereyeho ni ${EXTRA}. Amasaha 8 ni ${rwf(totalFor(8))}`,
      short: "Umushoferi wo kugufasha mu mirimo, inama, ku kibuga cy'indege cyangwa mu ntara.",
      metaTitle: "Shaka umushoferi w'umunsi umwe i Kigali",
      metaDescription: `Shaka umushoferi i Kigali ugutwara umunsi wose mu modoka yawe: inama, imirimo, ikibuga cy'indege n'intara. Amasaha 8 ni ${rwf(totalFor(8))}.`,
      h1: "Umushoferi w'umunsi umwe i Kigali",
      intro:
        "Ufite imodoka ariko ukeneye uyitwara? Shaka umushoferi w'amasaha make cyangwa umunsi wose, igihe cyawe ugikoreshe mu kazi, mu kuruhuka cyangwa mu kwita ku bashyitsi.",
      goodForTitle: "Bikwiriye",
      goodFor: [
        "Umunsi w'inama cyangwa w'imirimo myinshi",
        "Kujya no kuva ku kibuga cy'indege",
        "Ingendo zo hanze ya Kigali",
        "Gusura umuryango, cyangwa iminsi udashobora gutwara",
      ],
      stepsTitle: "Uko wasaba umushoferi w'umunsi",
      steps: [
        "Saba nibura umunsi umwe mbere, kugira ngo duhitemo umushoferi ukwiriye.",
        "Tubwire isaha yo gutangira, aho muzajya n'igihe muteganya gusoreza.",
        "Twumvikana ku masaha no ku giciro mbere y'uwo munsi.",
      ],
      faq: [
        { q: "Mutanga n'imodoka?", a: "Oya. Abashoferi bacu batwara imodoka yawe." },
        { q: "Ni iki kitari mu giciro?", a: "Lisansi na parikingi. Iyo murara mu rugendo, icumbi n'ifunguro by'umushoferi na byo byishyurwa ukwabyo. Tubyumvikanaho mbere." },
        { q: "Nshobora kongera gusaba umushoferi umwe?", a: "Yego. Tubwire izina rye tumubaze niba ahari." },
        { q: "Nshobora gusaba iminsi myinshi?", a: "Yego. Twoherereze amatariki tuguhe igiciro kimwe." },
      ],
    },
    event: {
      nav: "Ibirori",
      name: "Abashoferi b'ibirori",
      price: "Baza igiciro",
      priceNote: "biterwa n'umubare w'abashoferi n'amasaha",
      short: "Abashoferi benshi b'ubukwe, ibirori cyangwa igikorwa cy'ikigo.",
      metaTitle: "Abashoferi b'ubukwe n'ibirori i Kigali",
      metaDescription:
        "Saba abashoferi b'ubukwe, ibirori cyangwa igikorwa cy'ikigo i Kigali, abashyitsi batahe amahoro mu modoka zabo. Baza igiciro kuri WhatsApp.",
      h1: "Abashoferi b'ibirori byawe i Kigali",
      intro:
        "Fasha abashyitsi bawe gutaha amahoro. Dutegura abashoferi b'ibirori byawe, bagacyura abashyitsi mu modoka zabo.",
      goodForTitle: "Bikwiriye",
      goodFor: [
        "Ubukwe no gusaba",
        "Ibirori by'ikigo n'iby'abakozi",
        "Utubari, amahoteli na resitora",
        "Isabukuru n'ibirori byo mu rugo",
      ],
      stepsTitle: "Uko wasaba abashoferi b'ibirori",
      steps: [
        "Twandikire nibura icyumweru kimwe mbere.",
        "Tubwire itariki, aho bizabera, n'umubare w'abashyitsi bashobora gukenera umushoferi.",
        "Tukoherereza igiciro, tukemeza n'umubare w'abashoferi tuzazana.",
      ],
      faq: [
        { q: "Nkeneye abashoferi bangahe?", a: "Biterwa n'umubare w'abashyitsi batwara n'igihe batahira. Tubwire umubare w'abashyitsi tukugire inama." },
        { q: "Abashyitsi bashobora kwiyishyurira?", a: "Yego. Ushobora kwishyurira bose, cyangwa buri wese akiyishyurira. Tubyumvikanaho mbere y'ibirori." },
        { q: "Mukorana n'utubari n'amahoteli?", a: "Yego. Twandikire twumvikane kuri gahunda ihoraho y'abakiriya banyu." },
      ],
    },
  },
  info: {
    about: {
      metaTitle: "Ibyerekeye Umusare, serivisi y'abashoferi i Kigali",
      metaDescription: "Umusare yohereza abashoferi i Kigali bagutwara mu modoka yawe, nijoro, umunsi wose cyangwa mu birori.",
      h1: "Ibyerekeye Umusare",
      intro: "Umusare ni serivisi y'abashoferi i Kigali. Dukora ikintu kimwe: tukoherereza umushoferi utwara imodoka yawe.",
      sections: [
        { title: "Impamvu tubikora", body: ["Abantu bakeneye gutaha amahoro iyo basohotse, kandi benshi ntibifuza gusiga imodoka yabo. Abandi bafite imodoka ariko bakeneye umushoferi w'umunsi. Bose turabafasha."] },
        { title: "Ibyo tudakora", body: ["Ntidukodesha imodoka, ntitugeza imizigo ku bantu, kandi ntitwimura ibikoresho byo mu nzu."] },
      ],
    },
    faq: {
      metaTitle: "Ibibazo ku gushaka umushoferi i Kigali",
      metaDescription: "Ibiciro, gusaba, kwishyura n'umutekano: ibisubizo ku gushaka umushoferi wa Umusare i Kigali.",
      h1: "Ibibazo ku gushaka umushoferi",
      intro: "Niba ikibazo cyawe kitarimo, twandikire kuri WhatsApp.",
      sections: [],
    },
    contact: {
      metaTitle: "Twandikire | Umusare, abashoferi i Kigali",
      metaDescription: "Vugisha Umusare kuri WhatsApp, kuri telefone cyangwa kuri imeyili ushake umushoferi i Kigali.",
      h1: "Twandikire",
      intro: "WhatsApp ni yo nzira yihuse yo kutugeraho.",
      sections: [],
    },
    "terms-conditions": {
      metaTitle: "Amategeko n'ibanga | Umusare",
      metaDescription: "Amategeko yo gusaba umushoferi wa Umusare, n'uko dukoresha amakuru yawe.",
      h1: "Amategeko n'ibanga",
      intro: "Banza usome ibi mbere yo gusaba umushoferi.",
      sections: [
        { title: "Gusaba umushoferi", body: ["Umushoferi aba yemejwe ari uko tubikwemeje kuri WhatsApp tukaguha n'igiciro.", "Iyo tubuze umushoferi, tukumenyesha tukibimenya."] },
        { title: "Imodoka yawe", body: ["Imodoka yawe igomba kuba yemerewe kugenda mu muhanda, ifite ubwishingizi n'ibyangombwa bifite agaciro.", "Mbere yo gusaba, reba niba ubwishingizi bwawe bwishingira undi muntu utwaye imodoka yawe.", "Fotora imodoka uri kumwe n'umushoferi mbere na nyuma y'urugendo. Kuramo amafaranga n'ibintu by'agaciro."] },
        { title: "Impanuka n'ibyangiritse", body: ["Habaye ikibazo, hita utubwira kandi ukurikize amategeko yo kumenyekanisha impanuka.", "Twumvikana mu nyandiko uwishyura ibyangiritse mbere y'urugendo rwa mbere."] },
        { title: "Kwishyura no guhagarika", body: [`Isaha ya mbere ni ${FIRST}, buri saha yiyongereyeho ni ${EXTRA}, tubara uhereye umushoferi ageze aho uri. Lisansi na parikingi ntibibariwemo. Igiciro cy'ibirori cyumvikanwaho ukwacyo.`, `Wishyura ${DEPOSIT} tumaze kukoherereza izina na nimero by'umushoferi, mbere y'uko ahaguruka. Aba ari mu mafaranga yose hamwe.`, `Tugusubiza ${DEPOSIT} iyo umushoferi wacu ataje, cyangwa iyo uhagaritse atarahaguruka. Ntasubizwa iyo uhagaritse yamaze guhaguruka.`] },
        { title: "Umutekano", body: ["Umushoferi ashobora kwanga cyangwa guhagarika urugendo iyo imodoka idatekanye, cyangwa iyo hari umuteye ubwoba."] },
        { title: "Amakuru yawe", body: ["Ifishi ntibika amakuru yawe kuri uru rubuga. Ifungura WhatsApp, ukihitiramo kohereza ubutumwa.", "Amakuru utwoherereza tuyakoresha mu gutegura urugendo rwawe, umushoferi tukamuha gusa ayo akeneye.", "Uru rubuga rukoresha Google Analytics mu kubara abarusura. Niba ushaka kureba cyangwa gusiba amakuru yawe dufite, twandikire kuri imeyili."] },
      ],
    },
  },
};

export const content: Record<Lang, Content> = { en, rw };
