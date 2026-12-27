import type { Lang } from "./lang";

const en = {
  privacy: "Please don’t include any patient information.",
  required: "All fields are needed unless they are marked “optional”.", optional: "optional",
  name: "Your name", email: "Work email", mail: "Email", organisation: "Hospital or company", role: "Your role", country: "Country", topic: "What interests you most?", subject: "Subject", partners: "Partnership", message: "Message",
  topics: { "": "No preference", clinicians: "For clinicians", integration: "IT and integration", "data-protection": "Data protection", partners: "Partners" } as Record<string, string>,
  demo: "Request a demo", contact: "Send message", sending: "Sending …",
  sentTitle: "Thank you. Your message is on its way.", sentText: "We answer to the email address you gave.",
  failedTitle: "Your message could not be sent.", failedText: "What you typed is still here. Please try again, or write to us:", plainFailed: "Please try again, or write to us:",
  invalidTitle: "Please check the marked fields.", busy: "That was too many messages in a short time. Please wait ten minutes, or write to us:", early: "That was very quick. Please press the button once more.",
  missing: "Please fill this in.", invalid: "Please check this entry.", invalidEmail: "Please enter an address such as name@hospital.org.", long: "This is too long.",
  trap: "Leave this field empty",
};
const de: typeof en = {
  privacy: "Bitte geben Sie keine Patientendaten an.",
  required: "Alle Felder sind nötig, wenn nicht „freiwillig“ dabeisteht.", optional: "freiwillig",
  name: "Ihr Name", email: "Dienstliche E-Mail", mail: "E-Mail", organisation: "Krankenhaus oder Unternehmen", role: "Ihre Funktion", country: "Land", topic: "Was interessiert Sie am meisten?", subject: "Betreff", partners: "Partnerschaft", message: "Nachricht",
  topics: { "": "Keine Angabe", clinicians: "Für Ärztinnen und Ärzte", integration: "IT und Integration", "data-protection": "Datenschutz", partners: "Partner" },
  demo: "Demo anfragen", contact: "Nachricht senden", sending: "Wird gesendet …",
  sentTitle: "Vielen Dank. Ihre Nachricht ist unterwegs.", sentText: "Wir antworten an die angegebene E-Mail-Adresse.",
  failedTitle: "Ihre Nachricht konnte nicht gesendet werden.", failedText: "Ihre Eingaben sind noch da. Bitte versuchen Sie es noch einmal, oder schreiben Sie uns:", plainFailed: "Bitte versuchen Sie es noch einmal, oder schreiben Sie uns:",
  invalidTitle: "Bitte prüfen Sie die markierten Felder.", busy: "Das waren zu viele Nachrichten in kurzer Zeit. Bitte warten Sie zehn Minuten, oder schreiben Sie uns:", early: "Das ging sehr schnell. Bitte drücken Sie noch einmal auf die Schaltfläche.",
  missing: "Bitte ausfüllen.", invalid: "Bitte prüfen Sie diese Angabe.", invalidEmail: "Bitte geben Sie eine Adresse wie name@krankenhaus.de ein.", long: "Das ist zu lang.",
  trap: "Dieses Feld bitte leer lassen",
};
export const FORM: Record<Lang, typeof en> = { en, de };
