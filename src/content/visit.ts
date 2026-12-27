import type { Text } from "./lang";

/** The fictional visit that every part of the site shows. */
export interface Spoken { id: string; time: string; who: "doctor" | "patient"; text: Text; smallTalk?: true }
export interface NoteLine { id: string; text: Text; from: string[] }
export interface Section { id: string; title: Text; lines: NoteLine[] }

export const SPOKEN: Spoken[] = [
  { id: "parking", time: "00:04", who: "doctor", smallTalk: true,
    text: { en: "Did you find a parking space all right?", de: "Haben Sie gut einen Parkplatz gefunden?" } },
  { id: "cough", time: "00:12", who: "patient",
    text: { en: "I’ve had this cough for three days.", de: "Ich habe seit drei Tagen diesen Husten." } },
  { id: "chest", time: "00:19", who: "patient",
    text: { en: "No, no chest pain.", de: "Nein, keine Brustschmerzen." } },
  { id: "lungs", time: "01:26", who: "doctor",
    text: { en: "Your lungs sound clear on both sides.", de: "Die Lunge klingt auf beiden Seiten frei." } },
  { id: "rest", time: "02:03", who: "doctor",
    text: { en: "Please rest, and come back on Friday if it isn’t better.",
            de: "Schonen Sie sich, und kommen Sie am Freitag wieder, wenn es nicht besser ist." } },
];

export const NOTE: Section[] = [
  { id: "history", title: { en: "History", de: "Anamnese" }, lines: [
    { id: "n-cough", from: ["cough"], text: { en: "Cough for three days.", de: "Husten seit drei Tagen." } },
    { id: "n-chest", from: ["chest"], text: { en: "No chest pain.", de: "Keine Brustschmerzen." } } ] },
  { id: "examination", title: { en: "Examination", de: "Untersuchung" }, lines: [
    { id: "n-lungs", from: ["lungs"], text: { en: "Lungs clear on both sides.", de: "Lunge beidseits frei." } } ] },
  { id: "tests", title: { en: "Tests", de: "Befunde" }, lines: [] },
  { id: "diagnosis", title: { en: "Diagnosis", de: "Diagnose" }, lines: [] },
  { id: "treatment", title: { en: "Treatment", de: "Therapie" }, lines: [
    { id: "n-rest", from: ["rest"], text: { en: "Rest. Return on Friday if no better.",
                                            de: "Schonung. Wiedervorstellung am Freitag, falls keine Besserung." } } ] },
  { id: "summary", title: { en: "Summary", de: "Epikrise" }, lines: [
    { id: "n-summary", from: ["cough", "chest", "lungs", "rest"],
      text: { en: "Three days of cough without chest pain, lungs clear. Rest and return on Friday if no better.",
              de: "Seit drei Tagen Husten ohne Brustschmerzen, Lunge frei. Schonung, Wiedervorstellung am Freitag, falls keine Besserung." } } ] },
];
