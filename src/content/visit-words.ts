// Words that go with the fictional visit. Loaded by the browser, so keep it short.
import type { Lang } from "./lang";

const en = {
  said: "What was said", written: "What was written",
  doctor: "Doctor", patient: "Patient",
  smallTalk: "Small talk. Not in the note.",
  empty: "Nobody spoke about this.",
  draft: "AI draft",
  announce: (line: string, sources: string) => `${line} From: ${sources}`,
  source: (who: string, time: string, words: string) => `${who}, ${time}: “${words}”`,
};
const de: typeof en = {
  said: "Was gesagt wurde", written: "Was dokumentiert wurde",
  doctor: "Ärztin", patient: "Patient",
  smallTalk: "Nebengespräch. Nicht in der Dokumentation.",
  empty: "Darüber wurde nicht gesprochen.",
  draft: "KI-Entwurf",
  announce: (line, sources) => `${line} Aus: ${sources}`,
  source: (who, time, words) => `${who}, ${time}: „${words}“`,
};
export const WORDS: Record<Lang, typeof en> = { en, de };
