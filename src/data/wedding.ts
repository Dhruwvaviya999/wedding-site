/**
 * ============================================================================
 *  WEDDING DATA: the ONE file to edit for names, dates, venues and contacts.
 * ============================================================================
 *
 *  Every wedding-specific fact lives here, in all three languages:
 *    gu = Gujarati (default, printed card text kept verbatim)
 *    hi = Hindi    (natural, simple Hindi)
 *    en = English
 *
 *  UI wording (buttons, section headings, labels) lives in src/i18n/.
 *
 *  Search this file for "TODO(verify" to find everything that must be checked
 *  against the printed card before sending the link to guests.
 *
 *  IMPORTANT: the five card photos were NOT available while this site was
 *  built. Text marked "DRAFT" was written to fit the design and must be
 *  replaced with the exact card text. Lists that could only come from the
 *  photos are left empty; their sections stay hidden until you fill them in.
 *
 *  Paths (music, PDFs, photos) are relative to the site root, without a
 *  leading slash. Put the files in /public.
 */

export type Lang = 'gu' | 'hi' | 'en';
export type L10n = Record<Lang, string>;
export type L10nLines = Record<Lang, string[]>;

export type EventIcon =
  | 'chandla'
  | 'lagan'
  | 'ganesh'
  | 'mandap'
  | 'mameru'
  | 'bhojan'
  | 'aagman'
  | 'samaiyu'
  | 'hastmelap';

export interface WeddingEvent {
  id: string;
  /** 24-hour IST time, "HH:MM". */
  time: string;
  /** Optional end time, "HH:MM". */
  endTime?: string;
  icon: EventIcon;
  /** Event name exactly as printed on the card (gu), plus hi/en. */
  name: L10n;
  /** Short note printed next to the time, if any. */
  note?: L10n;
  /** One-line explanation shown when the guest taps the event (written for the site, not from the card). */
  about: L10n;
}

export interface Venue {
  id: 'residence' | 'hall';
  /** Small label above the name, e.g. the card's "અવસરનું આંગણું". */
  label: L10n;
  name: L10n;
  address: L10n;
  /** Short form used on the card and in the PDF. */
  short: L10n;
  /** Text Google Maps should search for. */
  mapQuery: string;
  /** Optional exact pin, e.g. a https://maps.app.goo.gl/... link. Overrides mapQuery for the "Open in Maps" button. */
  mapsUrl?: string;
}

export interface Day {
  id: 'day1' | 'day2';
  /** "YYYY-MM-DD" */
  date: string;
  title: L10n;
  /** Hindu calendar date as printed on the card. */
  tithi: L10n;
  venue: Venue['id'];
  /** Used for "Add to calendar". ISO 8601 with the +05:30 offset. */
  calendar: { start: string; end: string };
  events: WeddingEvent[];
}

export interface Person {
  prefix: L10n;
  name: L10n;
}

/** A short piece from the card: a heading, its lines (verse or names) and, optionally, who it is from. */
export interface CardPiece {
  id: string;
  title: L10n;
  lines: L10nLines;
  /** e.g. the children's names under "મીઠો ટહુકો". */
  signature?: L10n;
}

export interface Family {
  surname: L10n;
  father: L10n;
  mother: L10n;
  village: L10n;
  residence: L10n;
}

export interface WeddingConfig {
  siteUrl: string;
  couple: { bride: Person; groom: Person };
  brideFamily: Family;
  groomFamily: Family;
  kuldevi: L10n;
  invocations: L10n[];
  shloka: { lines: L10nLines; meaning: L10n };
  invitation: {
    heading: L10n;
    tagline: L10n;
    request: L10n;
    brideParentage: L10n;
    groomParentage: L10n;
    blessingAsk: L10n;
  };
  countdownTarget: string;
  celebrationEnds: string;
  weddingDate: string;
  venues: Record<Venue['id'], Venue>;
  days: Day[];
  inviter: { name: L10n; address: L10n; phones: string[] };
  poem: L10nLines;
  /** મામેરૂ: pieces from the card's maternal-family page, shown above the blessings. */
  mameru: CardPiece[];
  blessings: L10n[];
  /** `startsColumn` forces a name to begin the second column on wide screens (keeps a pair together). */
  familyList: (L10n & { startsColumn?: boolean })[];
  gallery: string[];
  music: { src: string };
  art: { krishnaRadha: string };
  pdf: L10n;
}

const venues: Record<Venue['id'], Venue> = {
  residence: {
    id: 'residence',
    label: {
      gu: 'અવસરનું રૂડું આંગણું',
      hi: 'उत्सव का सुंदर आँगन',
      en: 'Where the celebrations begin',
    },
    name: {
      gu: 'શ્રી લેવા પાટીદાર સમાજ હોલ',
      hi: 'श्री लेवा पाटीदार समाज हॉल',
      en: 'Shri Leva Patidar Samaj Hall',
    },
    address: {
      gu: 'રૂમ નં. ૮૦૧, સત્યમ ઓરનેટ, પ્લોટ નં. ૧૧૭, સેક્ટર ૮એ, ઐરોલી, નવી મુંબઈ',
      hi: 'रूम नं. 801, सत्यम ऑर्नेट, प्लॉट नं. 117, सेक्टर 8A, ऐरोली, नवी मुंबई',
      en: 'Room No. 801, Satyam Ornate, Plot No. 117, Sector 8A, Airoli, Navi Mumbai',
    },
    short: {
      gu: 'સત્યમ ઓરનેટ, સેક્ટર ૮એ, ઐરોલી',
      hi: 'सत्यम ऑर्नेट, सेक्टर 8A, ऐरोली',
      en: 'Satyam Ornate, Sector 8A, Airoli',
    },
    mapQuery: 'Satyam Ornate, Plot 117, Sector 8A, Airoli, Navi Mumbai, Maharashtra',
    // Optional: paste the exact Google Maps pin link here if the search result is not the right building.
    mapsUrl: undefined,
  },
  hall: {
    id: 'hall',
    label: { gu: 'શુભ લગ્ન સ્થળ', hi: 'शुभ विवाह स्थल', en: 'Wedding venue' },
    name: {
      gu: 'શ્રી લેવા પાટીદાર સમાજ હોલ',
      hi: 'श्री लेवा पाटीदार समाज हॉल',
      en: 'Shri Leva Patidar Samaj Hall',
    },
    // One card page prints "જિલ્લો થાણા", another "જિ. રાયગડ". Airoli is in Thane district, so Thane is used.
    address: {
      gu: 'પ્લોટ નં. ૨૪/૪એ, ૨૪/૫, સેક્ટર ૧૫, ઐરોલી, નવી મુંબઈ, જિલ્લો થાણા',
      hi: 'प्लॉट नं. 24/4A, 24/5, सेक्टर 15, ऐरोली, नवी मुंबई, ज़िला ठाणे',
      en: 'Plot No. 24/4A, 24/5, Sector 15, Airoli, Navi Mumbai, Dist. Thane',
    },
    short: {
      gu: 'સેક્ટર ૧૫, ઐરોલી, નવી મુંબઈ',
      hi: 'सेक्टर 15, ऐरोली, नवी मुंबई',
      en: 'Sector 15, Airoli, Navi Mumbai',
    },
    mapQuery: 'Shri Leva Patidar Samaj Hall, Sector 15, Airoli, Navi Mumbai, Maharashtra',
    // Optional: paste the exact Google Maps pin link for the hall here.
    mapsUrl: undefined,
  },
};

const days: Day[] = [
  {
    id: 'day1',
    date: '2027-02-02',
    title: {
      gu: 'લગ્નોત્સવ ના મધુર અવસરો',
      hi: 'विवाह उत्सव के मधुर अवसर',
      en: 'Sweet moments before the wedding',
    },
    // The card prints "પોષવદ સુદ ૧૧". By the lunar calendar 2 Feb 2027 is in the waning
    // fortnight (vad), so "પોષ વદ ૧૧" is used here.
    tithi: {
      gu: 'સંવત ૨૦૮૩ ના પોષ વદ ૧૧ ને મંગળવાર',
      hi: 'संवत 2083, पौष वद 11, मंगलवार',
      en: 'Vikram Samvat 2083, Posh Vad 11, Tuesday',
    },
    venue: 'residence',
    calendar: { start: '2027-02-02T08:30:00+05:30', end: '2027-02-02T14:00:00+05:30' },
    events: [
      {
        id: 'chandla',
        time: '08:30',
        icon: 'chandla',
        name: { gu: 'ચાંદલા વિધિ', hi: 'चांदला विधि', en: 'Chandla Vidhi' },
        about: {
          gu: 'કંકુ-ચોખાના ચાંદલાથી બંને પરિવારના નવા સંબંધને શુભ આશીર્વાદ.',
          hi: 'कुमकुम-चावल के तिलक से दोनों परिवारों के नए रिश्ते को शुभ आशीर्वाद।',
          en: 'The tilak ceremony: kumkum and rice bless the new bond between the two families.',
        },
      },
      {
        id: 'lagan',
        time: '09:30',
        icon: 'lagan',
        name: { gu: 'લગ્ન લખવાના', hi: 'लग्न लेखन', en: 'Lagn Lakhvana' },
        about: {
          gu: 'ગોરમહારાજના હસ્તે શુભ મુહૂર્ત સાથે લગ્નપત્રિકા લખવાની વિધિ.',
          hi: 'पंडितजी द्वारा शुभ मुहूर्त के साथ लग्न-पत्रिका लिखने की रस्म।',
          en: 'The family priest writes the lagna patrika and fixes the auspicious muhurat.',
        },
      },
      {
        id: 'ganesh',
        time: '10:30',
        icon: 'ganesh',
        name: { gu: 'ગણેશ સ્થાપના', hi: 'गणेश स्थापना', en: 'Ganesh Sthapana' },
        about: {
          gu: 'સર્વ કાર્ય નિર્વિઘ્ને પાર પડે તે માટે શ્રી ગણેશજીનું સ્થાપન અને પૂજન.',
          hi: 'सभी कार्य निर्विघ्न पूरे हों, इसके लिए श्री गणेशजी की स्थापना और पूजन।',
          en: 'Lord Ganesh is installed and worshipped so that every ritual ahead goes smoothly.',
        },
      },
      {
        id: 'mandap',
        time: '11:00',
        icon: 'mandap',
        name: { gu: 'મંડવા રોપણ', hi: 'मंडप रोपण', en: 'Mandva Ropan' },
        about: {
          gu: 'માણેકસ્તંભ રોપી લગ્નમંડપનું શુભ મુહૂર્ત.',
          hi: 'माणेक स्तंभ लगाकर विवाह-मंडप का शुभ मुहूर्त।',
          en: 'The mandap muhurat: the first pillar (manek stambh) is planted with prayers.',
        },
      },
      {
        id: 'mameru',
        time: '12:00',
        icon: 'mameru',
        name: { gu: 'રૂડું મામેરું', hi: 'मामेरू', en: 'Mameru' },
        about: {
          gu: 'ગામ રાપરના વાવીયા પરિવાર (મોસાળ) તરફથી કન્યા માટે પ્રેમભર્યું રૂડું મામેરું.',
          hi: 'रापर गाँव के वावीया परिवार (ननिहाल) की ओर से दुल्हन के लिए प्यार भरा मामेरू।',
          en: "The bride's maternal family, the Vaviyas of Rapar, arrive with loving gifts for her.",
        },
      },
      {
        id: 'lunch',
        time: '12:30',
        icon: 'bhojan',
        name: { gu: 'સ્વરુચિ ભોજન', hi: 'स्वरुचि भोजन', en: 'Lunch' },
        about: {
          gu: 'સૌ સ્વજનો સાથે મળી પ્રેમથી ભોજન.',
          hi: 'सभी स्वजनों के साथ प्रेम से भोजन।',
          en: 'Lunch together with the whole family.',
        },
      },
    ],
  },
  {
    id: 'day2',
    date: '2027-02-03',
    title: { gu: 'શુભ લગ્ન', hi: 'शुभ विवाह', en: 'The wedding day' },
    // The card prints "પોષ વદ સુદ ૧૨". By the lunar calendar 3 Feb 2027 is Posh vad 12.
    tithi: {
      gu: 'સંવત ૨૦૮૩ ના પોષ વદ ૧૨ ને બુધવાર',
      hi: 'संवत 2083, पौष वद 12, बुधवार',
      en: 'Vikram Samvat 2083, Posh Vad 12, Wednesday',
    },
    venue: 'hall',
    calendar: { start: '2027-02-03T15:00:00+05:30', end: '2027-02-03T22:00:00+05:30' },
    events: [
      {
        id: 'aagman',
        time: '15:00',
        icon: 'aagman',
        name: { gu: 'જાન આગમન', hi: 'बारात आगमन', en: 'Jaan Aagman' },
        about: {
          gu: 'વરરાજા અને જાનૈયાઓનું લગ્ન સ્થળે શુભ આગમન.',
          hi: 'दूल्हे और बारातियों का विवाह स्थल पर शुभ आगमन।',
          en: "The groom and his family's wedding party arrive at the hall.",
        },
      },
      {
        id: 'samaiyu',
        time: '16:30',
        icon: 'samaiyu',
        name: { gu: 'સામૈયું', hi: 'सामैया', en: 'Samaiyu' },
        about: {
          gu: 'ઢોલ-શરણાઈના સૂરે વરરાજા અને જાનૈયાઓનું ભવ્ય સ્વાગત.',
          hi: 'ढोल-शहनाई के सुरों के साथ दूल्हे और बारातियों का भव्य स्वागत।',
          en: "The groom's party is welcomed with dhol, shehnai and aarti.",
        },
      },
      {
        id: 'hastmelap',
        time: '18:00',
        icon: 'hastmelap',
        name: { gu: 'હસ્ત મેળાપ', hi: 'हस्त मेलाप', en: 'Hast Melap' },
        note: { gu: 'શુભ ચોઘડિયે', hi: 'शुभ चौघड़िया में', en: 'auspicious choghadiya' },
        about: {
          gu: 'અગ્નિદેવ તથા બ્રાહ્મણની સાક્ષીએ ખેસ અને પાનેતરની અતૂટ ગાંઠ બાંધી નવયુગલ પ્રભુતામાં પગલાં માંડશે.',
          hi: 'अग्निदेव और ब्राह्मण की साक्षी में खेस और पानेतर की अटूट गाँठ बाँधकर नवयुगल प्रभुता में पग रखेंगे।',
          en: 'With Agni and the priest as witnesses, the khes and the panetar are tied in an unbreakable knot and the couple take their first steps together.',
        },
      },
      {
        id: 'dinner',
        time: '19:00',
        endTime: '22:00',
        icon: 'bhojan',
        name: { gu: 'સ્વરુચિ ભોજન', hi: 'स्वरुचि भोजन', en: 'Dinner' },
        about: {
          gu: 'આનંદભેર સૌ સાથે સ્વરુચિ ભોજન.',
          hi: 'सबके साथ आनंद से भोजन।',
          en: 'Dinner with family and friends.',
        },
      },
    ],
  },
];

export const wedding: WeddingConfig = {
  /**
   * Public address of the site, no trailing slash. Used for share previews,
   * guest links and the QR code in the PDF.
   * TODO(verify): change this after you deploy, then run `npm run build:pdf` again.
   */
  siteUrl: 'https://pooja-weds-mayur.vercel.app',

  couple: {
    bride: {
      prefix: { gu: 'ચિ.', hi: 'चि.', en: '' },
      name: { gu: 'પૂજા', hi: 'पूजा', en: 'Pooja' },
    },
    groom: {
      prefix: { gu: 'ચિ.', hi: 'चि.', en: '' },
      name: { gu: 'મયુર', hi: 'मयूर', en: 'Mayur' },
    },
  },

  brideFamily: {
    surname: { gu: 'હનાત', hi: 'हनात', en: 'Hanat' },
    father: {
      gu: 'શ્રી વાલજીભાઈ રવજીભાઈ હનાત',
      hi: 'श्री वालजीभाई रवजीभाई हनात',
      en: 'Shri Valjibhai Ravjibhai Hanat',
    },
    mother: {
      gu: 'સૌ. ગંગાબેન વાલજીભાઈ હનાત',
      hi: 'श्रीमती गंगाबेन वालजीभाई हनात',
      en: 'Smt. Gangaben Valjibhai Hanat',
    },
    village: { gu: 'નાની રવ (કચ્છ)', hi: 'नानी रव (कच्छ)', en: 'Nani Rav, Kutch' },
    residence: { gu: 'ઐરોલી, નવી મુંબઈ', hi: 'ऐरोली, नवी मुंबई', en: 'Airoli, Navi Mumbai' },
  },

  groomFamily: {
    surname: { gu: 'દુબરિયા', hi: 'दुबरिया', en: 'Dubariya' },
    father: {
      gu: 'શ્રી દેવરાજભાઈ ખીમજીભાઈ દુબરિયા',
      hi: 'श्री देवराजभाई खीमजीभाई दुबरिया',
      en: 'Shri Devrajbhai Khimjibhai Dubariya',
    },
    mother: {
      gu: 'સૌ. પાર્વતીબેન દેવરાજભાઈ દુબરિયા',
      hi: 'श्रीमती पार्वतीबेन देवराजभाई दुबरिया',
      en: 'Smt. Parvatiben Devrajbhai Dubariya',
    },
    village: { gu: 'દેસલપર (કચ્છ)', hi: 'देसलपर (कच्छ)', en: 'Desalpar, Kutch' },
    residence: { gu: 'ડોંબિવલી, મુંબઈ', hi: 'डोंबिवली, मुंबई', en: 'Dombivli, Mumbai' },
  },

  kuldevi: {
    gu: 'શ્રી બહુચરાજી માતાજી, શ્રી રવેચી માતાજી',
    hi: 'श्री बहुचराजी माताजी, श्री रवेची माताजी',
    en: 'Shri Bahucharaji Mataji, Shri Ravechi Mataji',
  },

  invocations: [
    { gu: '॥ શ્રી ગણેશાય નમઃ ॥', hi: '॥ श्री गणेशाय नमः ॥', en: 'Shri Ganeshaya Namah' },
    { gu: '॥ જય શ્રી બહુચરાજી માતાય નમઃ ॥', hi: '॥ जय श्री बहुचराजी माताय नमः ॥', en: 'Jai Shri Bahucharaji Mataya Namah' },
    { gu: '॥ જય શ્રી રવેચી માતાય નમઃ ॥', hi: '॥ जय श्री रवेची माताय नमः ॥', en: 'Jai Shri Ravechi Mataya Namah' },
  ],

  shloka: {
    lines: {
      gu: ['વક્રતુંડ મહાકાય સૂર્યકોટિ સમપ્રભ ।', 'નિર્વિઘ્નં કુરુ મે દેવ સર્વકાર્યેષુ સર્વદા ॥'],
      hi: ['वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।', 'निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥'],
      en: ['Vakratunda Mahakaya Suryakoti Samaprabha', 'Nirvighnam Kuru Me Deva Sarvakaryeshu Sarvada'],
    },
    /** Meaning, shown under the shloka in Hindi and English (empty in Gujarati, as on the card). */
    meaning: {
      gu: '',
      hi: 'हे विशालकाय, करोड़ों सूर्यों के समान तेजस्वी गणपति, मेरे सभी कार्य सदा निर्विघ्न पूरे करें।',
      en: 'O mighty Lord Ganesh, radiant as a million suns, keep every task of ours free of obstacles, always.',
    },
  },

  /** Text inside the card (Page 1) and on page 2 of the PDF. */
  invitation: {
    heading: { gu: 'શુભ લગ્નોત્સવ', hi: 'शुभ विवाह समारोह', en: 'Wedding Ceremony' },
    tagline: {
      gu: 'પ્રેમ, જીવન અને સહજીવનનો ઉત્સવ',
      hi: 'प्रेम, जीवन और साथ का उत्सव',
      en: 'A celebration of love, life and togetherness',
    },
    request: {
      gu: 'શ્રી ગણેશ અને કુળદેવીની અસીમ કૃપાથી અમારી સુપુત્રીના શુભ લગ્ન નિર્ધાર્યા છે.',
      hi: 'श्री गणेश और कुलदेवी की असीम कृपा से हमारी सुपुत्री का शुभ विवाह तय हुआ है।',
      en: 'With the blessings of Lord Ganesh and our Kuldevi, we joyfully invite you to the wedding of',
    },
    brideParentage: {
      gu: 'અ.સૌ. ગંગાબેન વાલજીભાઈ રવજીભાઈ હનાત ની સુપુત્રી',
      hi: 'श्री वालजीभाई रवजीभाई हनात एवं श्रीमती गंगाबेन की सुपुत्री',
      en: 'Daughter of Shri Valjibhai Ravjibhai Hanat & Smt. Gangaben Hanat',
    },
    groomParentage: {
      gu: 'અ.સૌ. પાર્વતીબેન દેવરાજભાઈ ખીમજીભાઈ દુબરીયા ના સુપુત્ર',
      hi: 'श्री देवराजभाई खीमजीभाई दुबरिया एवं श्रीमती पार्वतीबेन के सुपुत्र',
      en: 'Son of Shri Devrajbhai Khimjibhai Dubariya & Smt. Parvatiben Dubariya',
    },
    blessingAsk: {
      gu: 'સ્વપ્નભર્યા નવયુગલને આશીર્વાદ આપવા આપ સહકુટુંબ પધારી અમારા ઉલ્લાસમાં અભિવૃદ્ધિ કરશોજી.',
      hi: 'स्वप्नों से भरे नवयुगल को आशीर्वाद देने आप सपरिवार पधारकर हमारे उल्लास को बढ़ाएँ।',
      en: 'Do join us with your family to bless the young couple and add to our joy.',
    },
  },

  /** Hast Melap, the main ceremony. The countdown runs to this moment. */
  countdownTarget: '2027-02-03T18:00:00+05:30',
  /** After this moment the countdown is replaced by a thank-you message. */
  celebrationEnds: '2027-02-03T22:00:00+05:30',
  /** The main wedding date (used on the cover ribbon). */
  weddingDate: '2027-02-03',

  venues,
  days,

  /** The inviter, shown on the cover and in the contact section. */
  inviter: {
    name: {
      gu: 'શ્રી વાલજીભાઈ રવજીભાઈ હનાત',
      hi: 'श्री वालजीभाई रवजीभाई हनात',
      en: 'Shri Valjibhai Ravjibhai Hanat',
    },
    address: venues.residence.address,
    phones: ['9870594966', '8169206364'],
  },

  /** The letter on the invitation card, shown under "સ્નેહી શ્રી". */
  poem: {
    gu: [
      'રૂડાં અવસરના કાગળ પર, શ્રદ્ધાની શાહીમાં બોળી,',
      'હોંશે હોંશે શબ્દોના સાથિયા પૂરી,',
      'હસતાં ખીલતાં પુષ્પથી લખી છે આ કુમ કુમ કંકોતરી.',
      'અમારાં કુળદેવી પરમ કૃપાળુ શ્રી બહુચરાજી માતાજીની',
      'અસીમ કૃપાથી આવ્યો છે અનેરો અવસર,',
      'ઉત્સવ બની હનાત પરિવારના આંગણે ઉજવાશે રૂડો અવસર.',
    ],
    hi: [
      'शुभ अवसर के काग़ज़ पर, श्रद्धा की स्याही में डुबोकर,',
      'उमंग से शब्दों की रंगोली सजाकर,',
      'मुस्कुराते, खिलते फूलों से लिखी है यह कुमकुम कंकोत्री।',
      'हमारी कुलदेवी, परम कृपालु श्री बहुचराजी माताजी की',
      'असीम कृपा से आया है यह अनोखा अवसर,',
      'उत्सव बनकर हनात परिवार के आँगन में मनेगा यह शुभ अवसर।',
    ],
    en: [
      'On the paper of this happy occasion, dipped in the ink of faith,',
      'with words drawn joyfully like a rangoli,',
      'written with smiling, blooming flowers: this kumkum invitation.',
      'By the boundless grace of our Kuldevi,',
      'the ever-merciful Shri Bahucharaji Mataji, this rare occasion has come,',
      'to be celebrated as a festival in the courtyard of the Hanat family.',
    ],
  },

  /**
   * મામેરૂ: the bride's maternal family (Vaviya parivar, Rapar) page of the card, as printed:
   * the welcome verse, who brings the mameru, and the children's "sweet call".
   */
  mameru: [
    {
      id: 'nivedan',
      title: { gu: 'નમ્ર નિવેદન', hi: 'नम्र निवेदन', en: 'A Humble Request' },
      lines: {
        gu: [
          'પ્રેમથી આવનાર ને બહાના નથી હોતા, જીંદગીમાં હમેશા આવા ટાણા નથી હોતા,',
          'પોતાના હોય એને તેડા નથી હોતા, આવા સબંધોના કદી છેટા નથી હોતા,',
          'જો...જો... મારી બેનના લગ્નમાં આવવાનું ભુલાય નહી.',
        ],
        hi: [
          'प्रेम से आने वालों के बहाने नहीं होते, ज़िंदगी में हमेशा ऐसे मौके नहीं होते,',
          'जो अपने हों उन्हें न्योते नहीं होते, ऐसे रिश्तों में कभी दूरी नहीं होती,',
          'देखो... देखो... मेरी बहन की शादी में आना भूल न जाना।',
        ],
        en: [
          'Those who come with love need no excuse; life does not bring such occasions every day,',
          'those who are our own need no invitation; such bonds never know distance.',
          "Mind you... mind you... don't forget to come to my sister's wedding!",
        ],
      },
      signature: { gu: 'નિકીતા, સોનલ, ભાવેશ, રાકેશ, ધ્રુવ, જૈની', hi: 'निकीता, सोनल, भावेश, राकेश, ध्रुव, जैनी', en: 'Nikita, Sonal, Bhavesh, Rakesh, Dhruv, Jaini' },
    },
    {
      id: 'vadhamana',
      title: { gu: 'ઓસવાળના વધામણા', hi: 'ओसवाळ के वधामणा', en: 'The Osval Welcome' },
      lines: {
        gu: [
          'ઢોલ ઢબુક્યા મમતાના, ને વાગ્યા શરણાયુંના સુર,',
          'ઉંચે મેડીયે શ્રી ઉતર્યા ના મોસાડીયા રે લોલ...',
          'આવો ને જોવા જઈએ... આવો સંગાથે રે લોલ...',
          'ઢોલ શરણાયુંના સુરે લાવશે રૂડું મામેરૂ વાવીયા પરિવાર,',
          'નાચતા ગાતા આવશે ને રૂડું મામેરૂ હોંશે થી હનાત પરિવાર વધાવશો.',
        ],
        hi: [
          'ममता के ढोल ढबके, और बजे शहनाइयों के सुर,',
          'ऊँची मेड़ी पर श्री पधारे मोसालिये रे लोल...',
          'आओ न देखने चलें... आओ संग-साथ रे लोल...',
          'ढोल-शहनाई के सुर में सुंदर मामेरू लाएगा वावीया परिवार,',
          'नाचते-गाते आएँगे और सुंदर मामेरू को हर्ष से हनात परिवार वधाएगा।',
        ],
        en: [
          "The dhol beats with a mother's love, the shehnai lifts its tune,",
          'up on the high terrace the mosaliya have come, re lol...',
          'Come, let us go and see... come along together, re lol...',
          'To the dhol and shehnai, the Vaviya family brings the beautiful mameru,',
          'singing and dancing they will come, and the Hanat family will welcome it with joy.',
        ],
      },
    },
    {
      id: 'shobha',
      title: { gu: 'રૂડું મામેરૂ શોભાવશે', hi: 'सुंदर मामेरू की शोभा बढ़ाएँगे', en: 'The Mameru is Graced By' },
      lines: {
        gu: [
          'ગામ રાપરના અ.સૌ. અવલબેન આંબાભાઈ માંડણભાઈ વાવીયાના',
          'સુપુત્રો અને પુત્રવધુઓ',
          'અ.સૌ. કાન્તાબેન ભાણજીભાઈ વાવીયા',
          'અ.સૌ. મંજુબેન નારણભાઈ વાવીયા',
          'અ.સૌ. પુરીબેન ભરતભાઈ વાવીયા',
          'અ.સૌ. હેતલબેન મનજીભાઈ વાવીયા',
        ],
        hi: [
          'गाँव रापर के श्रीमती अवलबेन आंबाभाई मांडणभाई वावीया के',
          'सुपुत्र एवं पुत्रवधुएँ',
          'श्रीमती कांताबेन भाणजीभाई वावीया',
          'श्रीमती मंजुबेन नारणभाई वावीया',
          'श्रीमती पुरीबेन भरतभाई वावीया',
          'श्रीमती हेतलबेन मनजीभाई वावीया',
        ],
        en: [
          'The sons and daughters-in-law of',
          'Smt. Avalben Ambabhai Mandanbhai Vaviya of Rapar',
          'Kantaben & Bhanjibhai Vaviya',
          'Manjuben & Naranbhai Vaviya',
          'Puriben & Bharatbhai Vaviya',
          'Hetalben & Manjibhai Vaviya',
        ],
      },
    },
    {
      id: 'tahuko',
      title: { gu: 'મીઠો ટહુકો', hi: 'मीठी कूक', en: 'A Sweet Little Call' },
      lines: {
        gu: [
          'ઊડ પંખી આકાશમાં, પત્રિકા લઈ ચાંચમાં,',
          'પહાડ આવે તો પાર કરજે, મંદિર આવે તો દર્શન કરજે,',
          'નદી આવે તો સ્નાન કરજે, અમારા સગા સંબંધી મળે તો કહેજે કે',
          'અમારા ફઈ તથા માસીના લગ્નમાં જલુલ જલુલ પધારશો.',
        ],
        hi: [
          'उड़ पंछी आकाश में, पत्रिका लेकर चोंच में,',
          'पहाड़ आए तो पार करना, मंदिर आए तो दर्शन करना,',
          'नदी आए तो स्नान करना, हमारे सगे-संबंधी मिलें तो कहना कि',
          'हमारी बुआ और मौसी की शादी में जलूल जलूल पधारना।',
        ],
        en: [
          'Fly, little bird, across the sky, with our card held in your beak;',
          'if a mountain comes, cross over it; if a temple comes, bow to the Lord;',
          'if a river comes, bathe in it; and if you meet our kin, tell them:',
          "do, do come to our Fai and Masi's wedding!",
        ],
      },
      signature: { gu: 'ઈવાન, પક્ષ્વી, તક્ષ્વી, મીત, પ્રિન્સ', hi: 'ईवान, पक्ष्वी, तक्ष्वी, मीत, प्रिन्स', en: 'Ivan, Pakshvi, Takshvi, Meet, Prince' },
    },
  ],

  /** દિવ્ય આશીષ: late elders whose blessings are with the family, as on the card. */
  blessings: [
    { gu: 'સ્વ. ભચીબેન ગણેશાભાઈ દાના હનાત', hi: 'स्व. भचीबेन गणेशाभाई दाना हनात', en: 'Late Bhachiben Ganeshabhai Dana Hanat' },
    { gu: 'સ્વ. લાધીબેન રવજીભાઈ ગણેશાભાઈ દાના હનાત', hi: 'स्व. लाधीबेन रवजीभाई गणेशाभाई दाना हनात', en: 'Late Ladhiben Ravjibhai Ganeshabhai Dana Hanat' },
    { gu: 'સ્વ. ભુરાભાઈ ગણેશાભાઈ દાના હનાત', hi: 'स्व. भुराभाई गणेशाभाई दाना हनात', en: 'Late Bhurabhai Ganeshabhai Dana Hanat' },
    { gu: 'સ્વ. રવજીભાઈ ગણેશાભાઈ હનાત', hi: 'स्व. रवजीभाई गणेशाभाई हनात', en: 'Late Ravjibhai Ganeshabhai Hanat' },
  ],

  /** આગમનના અભિલાષી: the family list from the card (elders first, children last). */
  familyList: [
    { gu: 'ગં.સ્વ. તેજીબેન ભુરાભાઈ ગણેશાભાઈ હનાત', hi: 'गं.स्व. तेजीबेन भुराभाई गणेशाभाई हनात', en: 'Smt. Tejiben Bhurabhai Ganeshabhai Hanat' },
    { gu: 'અ.સૌ. અણંદીબેન તથા વેલજીભાઈ રવજીભાઈ હનાત', hi: 'श्रीमती अणंदीबेन एवं वेलजीभाई रवजीभाई हनात', en: 'Anandiben & Veljibhai Ravjibhai Hanat' },
    { gu: 'અ.સૌ. ગંગાબેન તથા વાલજીભાઈ રવજીભાઈ હનાત', hi: 'श्रीमती गंगाबेन एवं वालजीभाई रवजीभाई हनात', en: 'Gangaben & Valjibhai Ravjibhai Hanat' },
    { gu: 'અ.સૌ. અણંદીબેન તથા કાનજીભાઈ રવજીભાઈ હનાત', hi: 'श्रीमती अणंदीबेन एवं कानजीभाई रवजीभाई हनात', en: 'Anandiben & Kanjibhai Ravjibhai Hanat' },
    { gu: 'અ.સૌ. સુમિતાબેન તથા જીગરભાઈ વાલજીભાઈ હનાત', hi: 'श्रीमती सुमिताबेन एवं जीगरभाई वालजीभाई हनात', en: 'Sumitaben & Jigarbhai Valjibhai Hanat' },
    { gu: 'અ.સૌ. જીગ્નાબેન તથા દિપકભાઈ વેલજીભાઈ હનાત', hi: 'श्रीमती जिग्नाबेन एवं दीपकभाई वेलजीभाई हनात', en: 'Jignaben & Dipakbhai Veljibhai Hanat' },
    { gu: 'અ.સૌ. દિપાલીબેન તથા હિરેન્દ્રભાઈ વેલજીભાઈ હનાત', hi: 'श्रीमती दिपालीबेन एवं हिरेन्द्रभाई वेलजीभाई हनात', en: 'Dipaliben & Hirendrabhai Veljibhai Hanat' },
    { gu: 'અ.સૌ. અનસુયાબેન તથા ઘનશ્યામભાઈ વેલજીભાઈ હનાત', hi: 'श्रीमती अनसूयाबेन एवं घनश्यामभाई वेलजीभाई हनात', en: 'Anasuyaben & Ghanshyambhai Veljibhai Hanat' },
    // Starts the second column on wide screens, so this name sits directly above the next one.
    { gu: 'શ્રી લખમણભાઈ ભુરાભાઈ હનાત', hi: 'श्री लखमणभाई भुराभाई हनात', en: 'Shri Lakhmanbhai Bhurabhai Hanat', startsColumn: true },
    { gu: 'અ.સૌ. નાનુબેન તથા વેલજીભાઈ ભુરાભાઈ હનાત', hi: 'श्रीमती नानुबेन एवं वेलजीभाई भुराभाई हनात', en: 'Nanuben & Veljibhai Bhurabhai Hanat' },
    { gu: 'અ.સૌ. કાન્તાબેન તથા ભાણજીભાઈ આંબાભાઈ વાવીયા', hi: 'श्रीमती कांताबेन एवं भाणजीभाई आंबाभाई वावीया', en: 'Kantaben & Bhanjibhai Ambabhai Vaviya' },
    { gu: 'અ.સૌ. ગીતાબેન તથા દેવરાજભાઈ પરબતભાઈ ગાંધી', hi: 'श्रीमती गीताबेन एवं देवराजभाई परबतभाई गांधी', en: 'Gitaben & Devrajbhai Parbatbhai Gandhi' },
    { gu: 'કુ. નિકીતા વાલજીભાઈ હનાત', hi: 'कु. निकिता वालजीभाई हनात', en: 'Nikita Valjibhai Hanat' },
    { gu: 'કુ. સોનલ કાનજીભાઈ હનાત', hi: 'कु. सोनल कानजीभाई हनात', en: 'Sonal Kanjibhai Hanat' },
    { gu: 'કુ. ભાવેશ કાનજીભાઈ હનાત', hi: 'कु. भावेश कानजीभाई हनात', en: 'Bhavesh Kanjibhai Hanat' },
    { gu: 'કુ. રાકેશ કાનજીભાઈ હનાત', hi: 'कु. राकेश कानजीभाई हनात', en: 'Rakesh Kanjibhai Hanat' },
  ],

  /** Pre-wedding photos. Put files in public/photos/ and list them here, e.g. 'photos/01.webp'. Empty = section hidden. */
  gallery: [],

  /** Background music. If the file is missing, the music button shows as unavailable. */
  music: { src: 'audio/wedding-theme.mp3' },

  /** Optional artwork. If the file is missing, it is simply not shown. */
  art: { krishnaRadha: 'images/krishna-radha.png' },

  /** PDF downloads, created by `npm run build:pdf`. */
  pdf: { gu: 'invitation-gu.pdf', hi: 'invitation-hi.pdf', en: 'invitation-en.pdf' },
};

/** Venue for a given day. */
export function venueOf(day: Day): Venue {
  return wedding.venues[day.venue];
}

/** "Open in Google Maps" link for a venue. */
export function mapsLink(v: Venue): string {
  return v.mapsUrl ?? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v.mapQuery)}`;
}

/** Embeddable Google Map for a venue (no API key needed). */
export function mapsEmbed(v: Venue): string {
  return `https://www.google.com/maps?q=${encodeURIComponent(v.mapQuery)}&output=embed`;
}
