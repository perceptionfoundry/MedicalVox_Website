import type { Lang } from "./lang";

const en = {
  title: "Examination", added: "Auscultation:", rest: " lungs clear on both sides.", raw: "Lungs clear on both sides.",
  said: "What was said", hint: "The highlighted word was added by the AI. Nobody said it.", clear: "The section is checked. It can be signed.",
  accept: "Accept the wording", change: "Use the spoken words", sign: "Sign as Dr Weber", first: "First accept or change the highlighted word.",
  signed: "Signed by a doctor. Drafted with AI.", doctor: "Dr Weber", again: "Start again", log: "Audit log",
  logAccepted: "Dr Weber accepted the wording", logChanged: "Dr Weber changed the wording", logSigned: "Dr Weber signed the note", logDraft: "AI draft written",
};
const de: typeof en = {
  title: "Untersuchung", added: "Auskultation:", rest: " Lunge beidseits frei.", raw: "Lunge beidseits frei.",
  said: "Was gesagt wurde", hint: "Das markierte Wort hat die KI ergänzt. Niemand hat es gesagt.", clear: "Der Abschnitt ist geprüft und kann unterschrieben werden.",
  accept: "Formulierung annehmen", change: "Gesprochene Worte nehmen", sign: "Als Dr. Weber unterschreiben", first: "Nehmen Sie zuerst das markierte Wort an, oder ändern Sie es.",
  signed: "Ärztlich unterschrieben. Mit KI entworfen.", doctor: "Dr. Weber", again: "Noch einmal", log: "Protokoll",
  logAccepted: "Dr. Weber hat die Formulierung angenommen", logChanged: "Dr. Weber hat die Formulierung geändert", logSigned: "Dr. Weber hat unterschrieben", logDraft: "KI-Entwurf erstellt",
};
export const SIGN: Record<Lang, typeof en> = { en, de };
