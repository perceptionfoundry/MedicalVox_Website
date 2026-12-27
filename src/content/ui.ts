// Words of the page frame and the plain sections. They never reach the browser as script.
import type { Lang } from "./lang";

const en = {
  skip: "Skip to content",
  mainNav: "Main", footerNav: "All pages", legalNav: "Legal", menu: "Menu",
  otherLanguage: "Deutsch", otherLanguageShort: "DE",
  bookDemo: "Book a demo", seeProduct: "See the whole visit",
  again: "Play again",
  fictional: "Fictional consultation, shown for illustration.",
  noCookies: "This website sets no cookies and tracks nobody.",
  staging: (open: number) => `Staging build. ${open === 1 ? "1 statement on this page still needs" : `${open} statements on this page still need`} sign-off.`,
  showOpen: "Mark them",
  sourceLabel: "Source", survey: "Marburger Bund, MB-Monitor 2024, 9,649 respondents (German, PDF)",
  why: {
    counts: ["No", "One", "Two", "Three", "Four", "Five", "Six"], more: "More about this", check: "Before you sign",
    checks: ["1 word added by the AI", "Tests: nobody spoke about this", "Diagnosis: nobody spoke about this"],
    inTitle: "In", outTitle: "Out", in: "Visits, patients, merged numbers", out: "Signed notes, letters, corrections",
    network: "Connection drops", ai: "AI server is away", his: "Hospital system is down",
    ways: "Choose an interface", failures: "Choose what fails", ends: "The contract ends",
  },
  place: { border: "Your hospital, or its operator", tablet: "Tablet", site: "MedicalVox", ai: "AI server", system: "Hospital system", signin: "Hospital sign-in", accounts: "staff accounts", storage: "Storage and database", outside: "MedicalVox, the company", none: "No patient data", sound: "sound", soundText: "sound and text", signed: "signed only" },
  no: { legend: "The patient speaks", record: "In the record", spoken: "Spoken", english: "English", german: "German", names: { ar: "Arabic", ur: "Urdu", de: "German" } },
  docs: { legend: "Choose a document", note: "The signed note", signed: "Dr Weber, signed", patient: "Patient: Karl Sample", design: "Choose a hospital’s design", paper: "Own letter paper", logo: "Logo and one colour", invented: "Invented hospital", doctor: "The doctor enters this", sign: "The doctor signs here", more: "The whole visit, step by step" },
  state: { tested: "What we test", open: "What is still open", testing: "How we test", table: "Where we are today" },
  questions: ["Where is the recording stored?", "Who can read a note?", "What happens if the AI is wrong?", "Does it replace our hospital system?", "Which systems can it connect to?", "What if the network, the AI server or our system fails?", "What happens to our records when the contract ends?", "What is not finished yet?"],
  integration: "How the connection works", patientData: "More about patient data",
  notFound: "This page does not exist.", notFoundText: "It may have moved. These pages lead on:",
};
export type Ui = typeof en;

const de: Ui = {
  skip: "Zum Inhalt springen",
  mainNav: "Hauptmenü", footerNav: "Alle Seiten", legalNav: "Rechtliches", menu: "Menü",
  otherLanguage: "English", otherLanguageShort: "EN",
  bookDemo: "Demo vereinbaren", seeProduct: "Den ganzen Besuch ansehen",
  again: "Noch einmal abspielen",
  fictional: "Erfundenes Gespräch, nur zur Veranschaulichung.",
  noCookies: "Diese Website setzt keine Cookies und verfolgt niemanden.",
  staging: open => `Testfassung. ${open === 1 ? "1 Aussage auf dieser Seite ist" : `${open} Aussagen auf dieser Seite sind`} noch nicht freigegeben.`,
  showOpen: "Markieren",
  sourceLabel: "Quelle", survey: "Marburger Bund, MB-Monitor 2024, 9.649 Befragte (PDF)",
  why: {
    counts: ["Keine", "Ein", "Zwei", "Drei", "Vier", "Fünf", "Sechs"], more: "Mehr dazu", check: "Vor der Unterschrift",
    checks: ["1 Wort von der KI ergänzt", "Befunde: Darüber wurde nicht gesprochen", "Diagnose: Darüber wurde nicht gesprochen"],
    inTitle: "Herein", outTitle: "Hinaus", in: "Besuche, Patientendaten, zusammengeführte Nummern", out: "Unterschriebene Dokumentation, Briefe, Korrekturen",
    network: "Verbindung reißt ab", ai: "KI-Server fehlt", his: "Krankenhaussystem steht",
    ways: "Schnittstelle wählen", failures: "Ausfall wählen", ends: "Der Vertrag endet",
  },
  place: { border: "Ihr Krankenhaus oder sein Betreiber", tablet: "Tablet", site: "MedicalVox", ai: "KI-Server", system: "Krankenhaussystem", signin: "Krankenhaus-Anmeldung", accounts: "Konten des Personals", storage: "Speicher und Datenbank", outside: "Das Unternehmen MedicalVox", none: "Keine Patientendaten", sound: "Ton", soundText: "Ton und Text", signed: "nur Unterschriebenes" },
  no: { legend: "Gesprochen wird", record: "In der Dokumentation", spoken: "Gesprochen", english: "Englisch", german: "Deutsch", names: { ar: "Arabisch", ur: "Urdu", de: "Deutsch" } },
  docs: { legend: "Dokument wählen", note: "Die unterschriebene Dokumentation", signed: "Dr. Weber, unterschrieben", patient: "Patient: Karl Muster", design: "Gestaltung eines Krankenhauses wählen", paper: "Eigenes Briefpapier", logo: "Logo und eine Farbe", invented: "Erfundenes Krankenhaus", doctor: "Wird ärztlich eingetragen", sign: "Ärztliche Unterschrift", more: "Der ganze Besuch, Schritt für Schritt" },
  state: { tested: "Was wir prüfen", open: "Was noch offen ist", testing: "Wie wir prüfen", table: "Wo wir heute stehen" },
  questions: ["Wo wird die Aufnahme gespeichert?", "Wer kann die Dokumentation lesen?", "Was passiert, wenn die KI sich irrt?", "Ersetzt es unser Krankenhaussystem?", "Mit welchen Systemen lässt es sich verbinden?", "Was ist, wenn Netzwerk, KI-Server oder unser System ausfallen?", "Was geschieht mit unserer Dokumentation, wenn der Vertrag endet?", "Was ist noch nicht fertig?"],
  integration: "So funktioniert die Anbindung", patientData: "Mehr zu den Patientendaten",
  notFound: "Diese Seite gibt es nicht.", notFoundText: "Vielleicht ist sie umgezogen. Hier geht es weiter:",
};
export const UI: Record<Lang, Ui> = { en, de };
