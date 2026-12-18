import type { Lang } from '../data/wedding';

export type { Lang };

export const LANGS: Lang[] = ['gu', 'hi', 'en'];

/** Sections of the details page, in page order. */
export type SectionId =
  | 'hero'
  | 'invitation'
  | 'dates'
  | 'families'
  | 'events'
  | 'venue'
  | 'mameru'
  | 'blessings'
  | 'family'
  | 'gallery'
  | 'contact';

export interface InviteMessageData {
  guest: string;
  couple: string;
  date: string;
  link: string;
}

/**
 * Every UI string, in one typed shape. A key missing from gu.ts, hi.ts or en.ts
 * is a TypeScript error, so the three languages can never drift apart.
 */
export interface Dict {
  /** Name of the language in its own script. */
  langName: string;
  meta: {
    title: (couple: string) => string;
    description: (couple: string, date: string, venue: string) => string;
  };
  common: {
    shubhVivah: string;
    weekdays: [string, string, string, string, string, string, string];
    months: [string, string, string, string, string, string, string, string, string, string, string, string];
    /** Formats a 24h time. `h12` is already 1–12 and `mm` already localised. */
    time: (h24: number, h12: string, mm: string) => string;
    /** Joins two formatted times, e.g. "7:00 PM to 10:00 PM". */
    timeRange: (from: string, to: string) => string;
    close: string;
    loading: string;
    dayN: (n: string) => string;
  };
  card: {
    open: string;
    guestPrefix: string;
    guestGeneric: string;
    greeting: string;
    /** Greeting without an honorific, for a guest name that already has one (e.g. "શ્રી ..."). */
    dear: string;
    kuldevi: string;
  };
  nav: {
    menu: string;
    sections: Record<SectionId, string>;
    jumpTo: string;
    /** "Back to the card" link in the menu. */
    toCard: string;
  };
  hero: {
    countdownTitle: string;
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
    todayTitle: string;
    thankYouTitle: string;
    thankYouText: string;
    scroll: string;
    /** Small word joining the two names, e.g. "with". */
    with: string;
    /** Heading over the two big dates. */
    datesTitle: string;
    /** Weekday initials, Sunday first, for the column heads of the month calendar. */
    weekdayInitials: [string, string, string, string, string, string, string];
    /** The Hindu-calendar line under the month, e.g. "વિક્રમ સંવત ૨૦૮૩ · પોષ". Year already localised. */
    samvat: (year: string, month: string) => string;
    /** Small link on each date stub: jumps to that day's programme. */
    seeDay: string;
  };
  poem: {
    heading: string;
  };
  families: {
    heading: string;
    subheading: string;
    bride: string;
    groom: string;
    parents: string;
    village: string;
    residence: string;
    /** "હનાત પરિવાર" / "The Hanat Family": a family's name from its surname. */
    familyOf: (surname: string) => string;
  };
  events: {
    heading: string;
    subheading: string;
    /** Small hint above the day tabs, between two down arrows. */
    tapDay: string;
    venue: string;
    addToCalendar: string;
    google: string;
    ics: string;
    calendarTitle: (couple: string, dayLabel: string) => string;
    calendarDetails: string;
  };
  venue: {
    heading: string;
    subheading: string;
    openInMaps: string;
    mapTitle: (place: string) => string;
    loadingMap: string;
    address: string;
    /** Link that opens turn-by-turn directions to the venue. */
    directions: string;
  };
  blessings: {
    heading: string;
    subheading: string;
  };
  familyList: {
    heading: string;
    subheading: string;
    showAll: (count: string) => string;
    showLess: string;
  };
  gallery: {
    heading: string;
    subheading: string;
    photoAlt: (n: string) => string;
  };
  contact: {
    heading: string;
    subheading: string;
    call: (number: string) => string;
  };
  footer: {
    closing: string;
    awaiting: (family: string) => string;
    share: string;
    shareText: (couple: string, date: string, place: string) => string;
    copied: string;
    downloadPdf: string;
    /** Footer link back to the opening card ("/"). */
    backToCard: string;
  };
  music: {
    play: string;
    pause: string;
    unavailable: string;
  };
  inviteLink: {
    title: string;
    intro: string;
    guestName: string;
    guestPlaceholder: string;
    language: string;
    phone: string;
    phonePlaceholder: string;
    link: string;
    copy: string;
    copied: string;
    sendWhatsApp: string;
    preview: string;
    message: (d: InviteMessageData) => string;
    hint: string;
    needName: string;
    recent: string;
    clearRecent: string;
    linkLanguage: (name: string) => string;
    langNames: Record<Lang, string>;
    reuse: string;
    messagePreview: string;
  };
  print: {
    scanSite: string;
    scanMap: string;
    savePdf: string;
    contact: string;
    writeName: string;
    /** Joins the bride's and groom's names on the printed invitation, e.g. "સંગ" / "&". */
    with: string;
  };
  dev: {
    missingList: (what: string) => string;
  };
}
