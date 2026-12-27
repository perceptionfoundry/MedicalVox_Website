import type { Lang } from "./lang";

const en = {
  skip: "Skip to content",
  mainNav: "Main", footerNav: "All pages", legalNav: "Legal", menu: "Menu",
  otherLanguage: "Deutsch", otherLanguageShort: "DE",
  bookDemo: "Book a demo", seeProduct: "See the whole visit",
  said: "What was said", written: "What was written",
  doctor: "Doctor", patient: "Patient",
  smallTalk: "Small talk. Not in the note.",
  empty: "Nobody spoke about this.",
  draft: "AI draft",
  fictional: "Fictional consultation, shown for illustration.",
  announce: (line: string, sources: string) => `${line} From: ${sources}`,
  source: (who: string, time: string, words: string) => `${who}, ${time}: “${words}”`,
  noCookies: "This website sets no cookies and tracks nobody.",
  notReady: "This page is built in the next step.",
  staging: (open: number) => `Staging build. ${open} statements on this page still need sign-off.`,
  showOpen: "Mark them",
  notFound: "This page does not exist.", notFoundText: "It may have moved. These pages lead on:",
};
export type Ui = typeof en;

const de: Ui = {
  skip: "Zum Inhalt springen",
  mainNav: "Hauptmenü", footerNav: "Alle Seiten", legalNav: "Rechtliches", menu: "Menü",
  otherLanguage: "English", otherLanguageShort: "EN",
  bookDemo: "Demo vereinbaren", seeProduct: "Den ganzen Besuch ansehen",
  said: "Was gesagt wurde", written: "Was dokumentiert wurde",
  doctor: "Ärztin", patient: "Patient",
  smallTalk: "Nebengespräch. Nicht in der Dokumentation.",
  empty: "Darüber wurde nicht gesprochen.",
  draft: "KI-Entwurf",
  fictional: "Erfundenes Gespräch, nur zur Veranschaulichung.",
  announce: (line, sources) => `${line} Aus: ${sources}`,
  source: (who, time, words) => `${who}, ${time}: „${words}“`,
  noCookies: "Diese Website setzt keine Cookies und verfolgt niemanden.",
  notReady: "Diese Seite entsteht im nächsten Schritt.",
  staging: open => `Testfassung. ${open} Aussagen auf dieser Seite sind noch nicht freigegeben.`,
  showOpen: "Markieren",
  notFound: "Diese Seite gibt es nicht.", notFoundText: "Vielleicht ist sie umgezogen. Hier geht es weiter:",
};
export const UI: Record<Lang, Ui> = { en, de };
