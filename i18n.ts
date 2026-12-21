// English and German text for the app. German uses Swiss spelling (ss, no ß).
import { createContext, useContext } from 'react';

export type Lang = 'en' | 'de';
export const LANGS: Lang[] = ['en', 'de'];

/** The phone's language if it is German, otherwise English. */
export function deviceLang(): Lang {
  try {
    const loc = Intl.DateTimeFormat().resolvedOptions().locale;
    return loc.toLowerCase().startsWith('de') ? 'de' : 'en';
  } catch {
    return 'en';
  }
}

const en = {
  numLocale: 'en-GB',
  langLabel: 'Language',
  // header
  tonight: 'Tonight in Zürich',
  today: 'Today in Zürich',
  comingUp: 'Coming up',
  myTickets: 'My tickets',
  myCard: 'My card',
  // tabs
  tabDiscover: 'Discover',
  tabTickets: 'Tickets',
  tabCard: 'My card',
  // discover
  week: 'This week',
  month: 'This month',
  season: 'Season',
  searchPh: 'Search a title, composer or venue',
  search: 'Search',
  all: 'All',
  saved: (n: number) => `♡ Saved ${n}`,
  summary: (n: string, one: boolean, from: string, to: string) => `${n} ${one ? 'performance' : 'performances'} · ${from} to ${to}`,
  dayToday: 'Today',
  dayTomorrow: 'Tomorrow',
  noMatch: 'No performances match these filters.',
  clear: 'Clear filters',
  // tonight deck
  deckTonight: 'Tonight',
  deckToday: 'Today',
  deckTomorrow: 'Tomorrow',
  deckNext: 'Next up',
  shows: (n: number) => `${n} ${n === 1 ? 'show' : 'shows'}`,
  later: 'Later this week',
  free: 'Free',
  // rows and booking
  book: 'Book',
  booked: 'Booked',
  details: 'Details',
  tba: 'tba',
  tbaLong: 'time to be announced',
  freeEntry: 'Free entry',
  under30: 'Under 30',
  lastMinute: 'Last-minute price',
  save: 'Save',
  unsave: 'Remove from saved',
  under30Price: (p: string) => `under 30 ${p}`,
  demoTicket: 'Demo ticket',
  notValid: 'Not valid for entry',
  cancel: 'Cancel booking',
  venuePage: 'Venue page ↗',
  past: 'This performance has already taken place.',
  freeText: 'Entry is free for everyone. Check the venue page in case seats need to be reserved.',
  publicTicket: 'Public ticket',
  noPrice: 'The public price for this date isn\u2019t listed here yet. The venue\u2019s own page has it.',
  buyVenue: 'Buy on the venue site ↗',
  withCard: 'Under 30, with the card',
  lmShort: ' last minute',
  bestSeat: 'The best seat still free in the categories the venue releases. One ticket per card.',
  confirm: 'I am under 30 and will show a photo ID at the door',
  bookFor: (p: number) => `Book for CHF ${p}`,
  demoFine: 'Demo booking: no real ticket is issued and nothing is paid.',
  close: 'Close',
  when: 'When',
  where: 'Where',
  // tickets
  noTickets: 'No tickets yet. Pick a show in Discover and tap Book.',
  // card
  rules: [
    'For anyone aged 16 to 29 with a photo ID',
    'CHF 25 for 12 months',
    'One ticket per card for each performance, up to six months ahead',
    'Opera and ballet CHF 15, theatre and musicals CHF 12, concerts CHF 10, or half the top public price if that is lower',
    'CHF 2 less from two hours before the show',
    'Free cancellation up to 24 hours before',
  ],
  cardNote: 'A sample card. With the real one you show this screen and your ID at the door.',
  howCard: 'How the card works',
  cardFine:
    'classicard Zürich is a concept prototype. It is not affiliated with ClassicCard Berlin or with any venue listed. The programme and public prices are samples, not real listings.',
  validTo: (d: string) => `valid to ${d}`,
  ticketsBooked: (n: number) => `${n} ${n === 1 ? 'ticket' : 'tickets'} booked`,
  cardA11y: (d: string, n: number) => `Sample membership card, under 30, valid to ${d}, ${n} tickets booked`,
};

export type Strings = typeof en;

const de: Strings = {
  numLocale: 'de-CH',
  langLabel: 'Sprache',
  tonight: 'Heute Abend in Zürich',
  today: 'Heute in Zürich',
  comingUp: 'Demnächst',
  myTickets: 'Meine Tickets',
  myCard: 'Meine Karte',
  tabDiscover: 'Entdecken',
  tabTickets: 'Tickets',
  tabCard: 'Meine Karte',
  week: 'Diese Woche',
  month: 'Diesen Monat',
  season: 'Saison',
  searchPh: 'Titel, Komponist oder Haus suchen',
  search: 'Suche',
  all: 'Alle',
  saved: (n) => `♡ Gemerkt ${n}`,
  summary: (n, one, from, to) => `${n} ${one ? 'Vorstellung' : 'Vorstellungen'} · ${from} bis ${to}`,
  dayToday: 'Heute',
  dayTomorrow: 'Morgen',
  noMatch: 'Keine Vorstellungen passen zu diesen Filtern.',
  clear: 'Filter zurücksetzen',
  deckTonight: 'Heute Abend',
  deckToday: 'Heute',
  deckTomorrow: 'Morgen',
  deckNext: 'Als Nächstes',
  shows: (n) => `${n} ${n === 1 ? 'Vorstellung' : 'Vorstellungen'}`,
  later: 'Später diese Woche',
  free: 'Gratis',
  book: 'Buchen',
  booked: 'Gebucht',
  details: 'Details',
  tba: 'offen',
  tbaLong: 'Zeit noch offen',
  freeEntry: 'Eintritt frei',
  under30: 'Unter 30',
  lastMinute: 'Last-Minute-Preis',
  save: 'Merken',
  unsave: 'Nicht mehr merken',
  under30Price: (p) => `unter 30 ${p}`,
  demoTicket: 'Demo-Ticket',
  notValid: 'Nicht gültig für den Einlass',
  cancel: 'Buchung stornieren',
  venuePage: 'Seite des Hauses ↗',
  past: 'Diese Vorstellung hat schon stattgefunden.',
  freeText: 'Der Eintritt ist für alle frei. Auf der Seite des Hauses steht, ob man Plätze reservieren muss.',
  publicTicket: 'Normales Ticket',
  noPrice: 'Der Normalpreis für dieses Datum fehlt hier noch. Die Seite des Hauses hat ihn.',
  buyVenue: 'Beim Haus kaufen ↗',
  withCard: 'Unter 30, mit der Karte',
  lmShort: ' Last Minute',
  bestSeat: 'Der beste freie Platz in den Kategorien, die das Haus freigibt. Ein Ticket pro Karte.',
  confirm: 'Ich bin unter 30 und zeige am Einlass einen Ausweis mit Foto',
  bookFor: (p) => `Für CHF ${p} buchen`,
  demoFine: 'Demo-Buchung: Es gibt kein echtes Ticket und nichts wird bezahlt.',
  close: 'Schliessen',
  when: 'Wann',
  where: 'Wo',
  noTickets: 'Noch keine Tickets. Wähl unter Entdecken eine Vorstellung und tipp auf Buchen.',
  rules: [
    'Für alle von 16 bis 29 mit einem Ausweis mit Foto',
    'CHF 25 für 12 Monate',
    'Ein Ticket pro Karte und Vorstellung, bis sechs Monate im Voraus',
    'Oper und Ballett CHF 15, Theater und Musicals CHF 12, Konzerte CHF 10, oder die Hälfte des höchsten Normalpreises, wenn das günstiger ist',
    'CHF 2 weniger ab zwei Stunden vor Beginn',
    'Gratis stornieren bis 24 Stunden vorher',
  ],
  cardNote: 'Eine Beispielkarte. Mit der echten zeigst du diesen Bildschirm und deinen Ausweis am Einlass.',
  howCard: 'So funktioniert die Karte',
  cardFine:
    'classicard Zürich ist ein Konzept-Prototyp. Er gehört weder zu ClassicCard Berlin noch zu einem der genannten Häuser. Programm und Normalpreise sind Beispiele, keine echten Spielpläne.',
  validTo: (d) => `gültig bis ${d}`,
  ticketsBooked: (n) => `${n} ${n === 1 ? 'Ticket' : 'Tickets'} gebucht`,
  cardA11y: (d, n) => `Beispiel-Mitgliederkarte, unter 30, gültig bis ${d}, ${n} Tickets gebucht`,
};

export const STRINGS: Record<Lang, Strings> = { en, de };

type Ctx = { lang: Lang; s: Strings; setLang: (l: Lang) => void };
export const LangContext = createContext<Ctx>({ lang: 'en', s: en, setLang: () => {} });
export const useLang = () => useContext(LangContext);

// The sample programme's English details, in German.
const DET_DE: Record<string, string> = {
  'Lunchtime organ recital': 'Orgelkonzert am Mittag',
  Comedy: 'Komödie',
  'Swiss cabaret': 'Schweizer Kabarett',
  'Touring musical': 'Gastspiel-Musical',
  'Contemporary dance': 'Zeitgenössischer Tanz',
  'Music theatre': 'Musiktheater',
};
export const det = (x: string, l: Lang) => (l === 'de' ? (DET_DE[x] ?? x) : x);
