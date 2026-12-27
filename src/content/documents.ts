import type { ClaimId } from "./claims";
import type { Text } from "./lang";

/**
 * The documents shown on the home page. They follow the engine's templates (AI_Module notes/templates.py):
 * which sections exist, which of them come from the note, and which only the doctor can fill.
 */
export interface Part { title: Text; lines?: string[] }
export interface Doc { id: string; name: Text; about: ClaimId; parts: Part[] }

const DIAGNOSIS: Part = { title: { en: "Diagnosis", de: "Diagnose" } };
const HISTORY: Part = { title: { en: "History", de: "Anamnese" }, lines: ["n-cough", "n-chest"] };
const FINDINGS: Part = { title: { en: "Findings", de: "Befund" }, lines: ["n-lungs"] };
const TREATMENT: Part = { title: { en: "Treatment", de: "Therapie" }, lines: ["n-rest"] };
const TO: Part = { title: { en: "To", de: "An" } };

export const DOCS: Doc[] = [
  { id: "referral", name: { en: "Referral letter", de: "Überweisungsschreiben" }, about: "docs-referral",
    parts: [TO, { title: { en: "Question for the specialist", de: "Fragestellung" } }, HISTORY, FINDINGS, DIAGNOSIS, TREATMENT] },
  { id: "gp", name: { en: "Letter to the GP", de: "Hausarztbrief" }, about: "docs-gp",
    parts: [TO, HISTORY, FINDINGS, DIAGNOSIS, TREATMENT] },
  { id: "sick", name: { en: "Sick certificate", de: "Arbeitsunfähigkeits\u00adbescheinigung" }, about: "docs-sick",
    parts: [{ title: { en: "Unfit for work from", de: "Arbeitsunfähig ab" } }, { title: { en: "Until", de: "Bis" } }, DIAGNOSIS] },
  { id: "patient", name: { en: "Patient information", de: "Patienteninformation" }, about: "docs-patient",
    parts: [{ title: { en: "Your visit", de: "Ihr Besuch" }, lines: ["n-cough"] }, { title: { en: "What we found", de: "Unser Befund" } }, { title: { en: "Your treatment", de: "Ihre Behandlung" }, lines: ["n-rest"] }] },
];
