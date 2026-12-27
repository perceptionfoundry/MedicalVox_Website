import type { Lang, Text } from "./lang";

export interface Page {
  id: string;
  path: Text;
  title: Text;
  /** Title and description also appear in search results and shared links, so they need the same sign-off as claims.ts. */
  description: Text;
  status: "approved" | "needs-signoff";
}

const page = (id: string, path: [string, string], title: [string, string], description: [string, string], status: Page["status"] = "needs-signoff"): Page => ({
  id, status,
  path: { en: `/en/${path[0]}`, de: `/de/${path[1]}` },
  title: { en: title[0], de: title[1] },
  description: { en: description[0], de: description[1] },
});

export const PAGES = [
  page("home", ["", ""], ["Clinical notes you can trace back", "Dokumentation, die sich belegen lässt"],
    ["MedicalVox drafts the clinical note from the conversation, and letters and certificates from the signed note. A doctor signs each one.",
     "MedicalVox entwirft die Dokumentation aus dem Gespräch und daraus Briefe und Bescheinigungen. Unterschrieben wird immer ärztlich."]),
  page("product", ["product", "produkt"], ["Product", "Produkt"],
    ["One visit from today’s list to the signed note.", "Ein Besuch, von der Tagesliste bis zur unterschriebenen Dokumentation."]),
  page("integration", ["integration", "integration"], ["Integration", "Integration"],
    ["How MedicalVox connects to the systems a hospital already runs.", "Wie sich MedicalVox mit den vorhandenen Systemen eines Krankenhauses verbindet."]),
  page("patient-data", ["patient-data", "patientendaten"], ["Patient data", "Patientendaten"],
    ["What is stored, where, and who can see it.", "Was gespeichert wird, wo, und wer es sehen kann."]),
  page("testing", ["testing", "pruefung"], ["How we test", "Wie wir prüfen"],
    ["What we test, how, and what is still open.", "Was wir prüfen, wie, und was noch offen ist."]),
  page("partners", ["partners", "partner"], ["Partners", "Partner"],
    ["For hospital IT providers and makers of hospital systems.", "Für IT-Dienstleister und Hersteller von Krankenhaussystemen."]),
  page("demo", ["demo", "demo"], ["Book a demo", "Demo vereinbaren"],
    ["Ask for a demonstration of MedicalVox.", "Vereinbaren Sie eine Vorführung von MedicalVox."]),
  page("contact", ["contact", "kontakt"], ["Contact", "Kontakt"],
    ["How to reach us.", "So erreichen Sie uns."]),
  page("portal", ["portal", "portal"], ["Portal", "Portal"],
    ["For administrators at hospitals and IT providers.", "Für die Verwaltung in Krankenhäusern und bei IT-Dienstleistern."]),
  page("about", ["about", "ueber-uns"], ["About", "Über uns"],
    ["Who builds MedicalVox, and why.", "Wer MedicalVox entwickelt, und warum."]),
  page("legal-notice", ["legal-notice", "impressum"], ["Legal notice", "Impressum"],
    ["Who is responsible for this website.", "Wer für diese Website verantwortlich ist."]),
  page("privacy", ["privacy", "datenschutz"], ["Privacy notice", "Datenschutz"],
    ["What this website does with data.", "Was diese Website mit Daten macht."]),
  page("accessibility", ["accessibility", "barrierefreiheit"], ["Accessibility", "Barrierefreiheit"],
    ["How accessible this website is.", "Wie barrierefrei diese Website ist."]),
];

export const find = (id: string): Page => {
  const found = PAGES.find(p => p.id === id);
  if (!found) throw new Error(`no page ${id}`);
  return found;
};
export const link = (id: string, lang: Lang) => find(id).path[lang];
