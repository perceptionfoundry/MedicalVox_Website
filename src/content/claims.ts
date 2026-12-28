import { PAGE_CLAIMS } from "./claims-pages";
import type { Text } from "./lang";

/**
 * Every factual sentence about the product. Pages reference them by id.
 * Only the owner sets `approved`, after the regulatory lead has signed the wording.
 * A production build leaves out whatever is not approved, and fails if that empties a section.
 */
export interface Claim extends Text {
  /** Where the fact was checked: a section of docs/SPEC.md. */
  source: string;
  state: "built" | "part-built" | "planned";
  status: "approved" | "needs-signoff";
}

export const CLAIMS = {
  ...PAGE_CLAIMS,
  "hero-title": {
    en: "Talk to your patient. Sign a note you can trace back.",
    de: "Sprechen Sie mit Ihren Patienten. Unterschreiben Sie, was sich belegen lässt.",
    source: "SPEC 4, The consultation", state: "built", status: "needs-signoff",
  },
  "hero-lead": {
    en: "MedicalVox drafts the note from the conversation. You check it and sign it, and it goes to your hospital’s system. Letters and certificates are drafted from it.",
    de: "MedicalVox entwirft die Dokumentation aus dem Gespräch. Sie prüfen und unterschreiben, danach geht sie in Ihr Krankenhaussystem. Briefe und Bescheinigungen entstehen daraus.",
    source: "SPEC 4, The consultation; In the hospital", state: "built", status: "needs-signoff",
  },
  "trace-intro": {
    en: "Choose a line in the note to see the words it came from.",
    de: "Wählen Sie eine Zeile der Dokumentation, um die Worte zu sehen, auf denen sie beruht.",
    source: "SPEC 4, The consultation", state: "built", status: "needs-signoff",
  },
  "footer-purpose": {
    en: "Clinical notes from the conversation, checked and signed by a doctor.",
    de: "Dokumentation aus dem Gespräch, ärztlich geprüft und unterschrieben.",
    source: "SPEC 4, The consultation", state: "built", status: "needs-signoff",
  },
  "problem-title": {
    en: "Employed doctors in Germany report about three hours of administrative work a day.",
    de: "Angestellte Ärztinnen und Ärzte in Deutschland berichten von rund drei Stunden Verwaltungsarbeit am Tag.",
    source: "SPEC 4, Figures", state: "built", status: "needs-signoff",
  },
  "problem-text": {
    en: "The conversation with the patient takes place anyway. MedicalVox listens to it and drafts the note from it.",
    de: "Das Gespräch findet ohnehin statt. MedicalVox hört mit und entwirft daraus die Dokumentation.",
    source: "SPEC 4, The consultation", state: "built", status: "needs-signoff",
  },
  "filing-title": {
    en: "The note takes shape while you talk.",
    de: "Die Dokumentation entsteht, während Sie sprechen.",
    source: "SPEC 4, The consultation", state: "built", status: "needs-signoff",
  },
  "filing-text": {
    en: "MedicalVox works out who is speaking, leaves small talk out and files each statement in one of six sections. A section nobody spoke about stays empty, and you see that.",
    de: "MedicalVox erkennt, wer spricht, lässt Nebengespräche weg und ordnet jede Aussage einem von sechs Abschnitten zu. Worüber niemand gesprochen hat, das bleibt leer, und Sie sehen es.",
    source: "SPEC 4, The consultation", state: "built", status: "needs-signoff",
  },
  "decide-title": {
    en: "The AI drafts. The doctor decides.",
    de: "Die KI entwirft. Ärztinnen und Ärzte entscheiden.",
    source: "SPEC 4, Control", state: "built", status: "needs-signoff",
  },
  "decide-text": {
    en: "AI may put a section into clinical language. Words that nobody said stay highlighted until a doctor accepts or changes the section. Only a doctor can sign.",
    de: "Die KI darf einen Abschnitt fachsprachlich formulieren. Wörter, die niemand gesagt hat, bleiben markiert, bis der Abschnitt ärztlich angenommen oder geändert ist. Unterschreiben können nur Ärztinnen und Ärzte.",
    source: "SPEC 4, The consultation", state: "built", status: "needs-signoff",
  },
  "docs-title": {
    en: "The signed note becomes the letter, the certificate, the handout.",
    de: "Aus dem Unterschriebenen werden Brief, Bescheinigung und Patienteninformation.",
    source: "SPEC 4, Documents", state: "built", status: "needs-signoff",
  },
  "docs-text": {
    en: "You choose the document. MedicalVox drafts it from your signed note. You complete it, check it and sign it too. Then it goes to your hospital’s system.",
    de: "Sie wählen das Dokument. MedicalVox entwirft es aus Ihrer unterschriebenen Dokumentation. Sie ergänzen, prüfen und unterschreiben auch dieses. Danach geht es in Ihr Krankenhaussystem.",
    source: "SPEC 4, Documents", state: "built", status: "needs-signoff",
  },
  "docs-referral": {
    en: "History, findings and treatment come from the note. The addressee and the question for the specialist come from you, and so does a diagnosis that nobody spoke about.",
    de: "Anamnese, Befund und Therapie kommen aus der Dokumentation. Empfänger und Fragestellung kommen von Ihnen, ebenso eine Diagnose, über die niemand gesprochen hat.",
    source: "SPEC 4, Documents", state: "built", status: "needs-signoff",
  },
  "docs-gp": {
    en: "The family doctor reads what was found, what was done and what comes next.",
    de: "Die Hausarztpraxis liest, was gefunden und getan wurde und wie es weitergeht.",
    source: "SPEC 4, Documents", state: "built", status: "needs-signoff",
  },
  "docs-sick": {
    en: "Only the doctor gives the dates. Apart from the diagnosis, nothing from the conversation goes into it. It does not replace Germany’s electronic sick note (eAU).",
    de: "Den Zeitraum bestimmen nur Sie. Außer der Diagnose geht nichts aus dem Gespräch hinein. Sie ersetzt nicht die elektronische Arbeitsunfähigkeits\u00adbescheinigung (eAU).",
    source: "SPEC 4, Documents", state: "built", status: "needs-signoff",
  },
  "docs-patient": {
    en: "What the patient takes home: why they came, what was found, what to do. It is not a copy of the record.",
    de: "Zum Mitnehmen: Anlass, Befund und was zu tun ist. Keine Kopie der Dokumentation.",
    source: "SPEC 4, Documents", state: "built", status: "needs-signoff",
  },
  "docs-more": {
    en: "Also available: a request for tests, a discharge summary and, in German, the Arztbrief.",
    de: "Außerdem: Untersuchungsanforderung, Epikrise und Arztbrief.",
    source: "SPEC 4, Documents", state: "built", status: "needs-signoff",
  },
  "docs-kept": {
    en: "A signed document is never overwritten. A correction is a new version, and the old one is kept.",
    de: "Ein unterschriebenes Dokument wird nie überschrieben. Eine Korrektur ist eine neue Fassung, die alte bleibt erhalten.",
    source: "SPEC 4, Documents", state: "built", status: "needs-signoff",
  },
  "docs-design": {
    en: "Documents carry your hospital’s design: your own letter paper, or your logo, address and one colour. You can adapt our documents and add your own.",
    de: "Dokumente tragen die Gestaltung Ihres Krankenhauses: Ihr Briefpapier oder Ihr Logo, Ihre Adresse und eine Farbe. Sie können unsere Dokumente anpassen und eigene ergänzen.",
    source: "SPEC 4, Documents", state: "built", status: "needs-signoff",
  },
  "docs-approve": {
    en: "Your IT prepares the documents in the browser. The AI can draft them from a description or an old letter, and none is used before a doctor has approved it.",
    de: "Ihre IT bereitet die Dokumente im Browser vor. Die KI kann sie aus einer Beschreibung oder einem alten Brief entwerfen, und keines wird verwendet, bevor es ärztlich freigegeben ist.",
    source: "SPEC 4, Documents", state: "built", status: "needs-signoff",
  },
  "why-title": {
    en: "reasons hospitals can check for themselves.",
    de: "Gründe, die Sie selbst prüfen können.",
    source: "SPEC 5, Home page", state: "built", status: "needs-signoff",
  },
  "why-source": {
    en: "Every statement shows its source",
    de: "Jede Aussage zeigt ihre Quelle",
    source: "SPEC 4, The consultation", state: "built", status: "needs-signoff",
  },
  "why-source-text": {
    en: "One touch shows the spoken words, and the recording plays from that moment.",
    de: "Eine Berührung zeigt die gesprochenen Worte, und die Aufnahme spielt ab dieser Stelle.",
    source: "SPEC 4, The consultation", state: "built", status: "needs-signoff",
  },
  "why-sign": {
    en: "A doctor signs, always",
    de: "Unterschrieben wird immer ärztlich",
    source: "SPEC 4, Control", state: "built", status: "needs-signoff",
  },
  "why-sign-text": {
    en: "Before signing, the doctor sees what to check. Nothing reaches the hospital’s system unsigned.",
    de: "Vor der Unterschrift steht, was zu prüfen ist. Nichts geht ohne Unterschrift in das Krankenhaussystem.",
    source: "SPEC 4, The consultation", state: "built", status: "needs-signoff",
  },
  "why-place": {
    en: "Your data centre, your data",
    de: "Ihr Rechenzentrum, Ihre Daten",
    source: "SPEC 4, Control", state: "built", status: "needs-signoff",
  },
  "why-place-text": {
    en: "The AI runs on a server that your hospital or its operator controls. No outside AI provider is used.",
    de: "Die KI läuft auf einem Server unter der Kontrolle Ihres Krankenhauses oder seines Betreibers. Ein externer KI-Anbieter ist nicht beteiligt.",
    source: "SPEC 4, Control", state: "built", status: "needs-signoff",
  },
  "why-system": {
    en: "It speaks your system’s language",
    de: "Es spricht die Sprache Ihres Systems",
    source: "SPEC 4, In the hospital", state: "built", status: "needs-signoff",
  },
  "why-system-text": {
    en: "Three interfaces to choose from. Or your provider builds its own connector with our guide.",
    de: "Drei Schnittstellen stehen zur Wahl. Oder Ihr Dienstleister baut mit unserer Anleitung eine eigene.",
    source: "SPEC 4, In the hospital", state: "built", status: "needs-signoff",
  },
  "why-failure": {
    en: "A failure does not cost a consultation",
    de: "Ein Ausfall kostet kein Gespräch",
    source: "SPEC 4, When something fails", state: "built", status: "needs-signoff",
  },
  "why-failure-net": {
    en: "The tablet keeps recording and hands the recording over afterwards.",
    de: "Das Tablet nimmt weiter auf und übergibt die Aufnahme danach.",
    source: "SPEC 4, When something fails", state: "built", status: "needs-signoff",
  },
  "why-failure-ai": {
    en: "The consultation is still recorded. The note is written once the server is back.",
    de: "Das Gespräch wird trotzdem aufgenommen. Die Dokumentation entsteht, sobald der Server wieder da ist.",
    source: "SPEC 4, When something fails", state: "built", status: "needs-signoff",
  },
  "why-failure-his": {
    en: "People work on with the last list. Signed notes wait and arrive later, once.",
    de: "Die Arbeit geht mit der letzten Liste weiter. Unterschriebenes wartet und kommt später an, genau einmal.",
    source: "SPEC 4, When something fails", state: "built", status: "needs-signoff",
  },
  "why-switch": {
    en: "No remote off switch",
    de: "Kein Ausschalter von außen",
    source: "SPEC 4, The licence", state: "built", status: "needs-signoff",
  },
  "why-switch-text": {
    en: "The licence is a file in your hospital. Records stay readable after the contract ends.",
    de: "Die Lizenz ist eine Datei in Ihrem Krankenhaus. Die Dokumentation bleibt auch nach Vertragsende lesbar.",
    source: "SPEC 4, The licence", state: "built", status: "needs-signoff",
  },
  "why-way-rest": {
    en: "Notes and letters arrive as PDF, notes also as FHIR. Your team programs against our description.",
    de: "Dokumentation und Briefe kommen als PDF an, die Dokumentation auch als FHIR. Ihr Team programmiert nach unserer Beschreibung.",
    source: "SPEC 4, In the hospital", state: "built", status: "needs-signoff",
  },
  "why-way-fhir": {
    en: "Notes and letters arrive as PDF. Your team only sets it up.",
    de: "Dokumentation und Briefe kommen als PDF an. Ihr Team richtet es nur ein.",
    source: "SPEC 4, In the hospital", state: "built", status: "needs-signoff",
  },
  "why-way-hl7": {
    en: "Notes and letters arrive as PDF, through your message server.",
    de: "Dokumentation und Briefe kommen als PDF über Ihren Nachrichtenserver an.",
    source: "SPEC 4, In the hospital", state: "built", status: "needs-signoff",
  },
  "why-switch-stay": {
    en: "Reading, correcting, exporting, deleting: always possible",
    de: "Lesen, korrigieren, exportieren, löschen: geht immer",
    source: "SPEC 4, The licence", state: "built", status: "needs-signoff",
  },
  "why-switch-stop": {
    en: "New consultations: stop after a transition period",
    de: "Neue Gespräche: enden nach einer Übergangszeit",
    source: "SPEC 4, The licence", state: "built", status: "needs-signoff",
  },
  "system-title": {
    en: "Signed here. Filed in your system.",
    de: "Hier unterschrieben. In Ihrem System abgelegt.",
    source: "SPEC 4, In the hospital", state: "built", status: "needs-signoff",
  },
  "system-text": {
    en: "Today’s visits come in, signed notes go out, through REST, FHIR (ISiK profiles) or HL7 v2. If something in between fails, the work waits and arrives later. Try it.",
    de: "Die Besuche des Tages kommen herein, Unterschriebenes geht hinaus: über REST, FHIR (ISiK-Profile) oder HL7 v2. Fällt dazwischen etwas aus, wartet die Arbeit und kommt später an. Probieren Sie es aus.",
    source: "SPEC 4, In the hospital", state: "built", status: "needs-signoff",
  },
  "system-limit": {
    en: "So far tested with hospital systems that we built ourselves.",
    de: "Bisher getestet mit Krankenhaussystemen, die wir selbst gebaut haben.",
    source: "SPEC 4, In the hospital", state: "built", status: "needs-signoff",
  },
  "place-title": {
    en: "It runs on infrastructure your hospital controls.",
    de: "Es läuft auf Infrastruktur unter der Kontrolle Ihres Krankenhauses.",
    source: "SPEC 4, Control", state: "built", status: "needs-signoff",
  },
  "place-text": {
    en: "Recording, AI and records stay inside one border: your data centre, or that of the operator you chose.",
    de: "Aufnahme, KI und Dokumentation bleiben innerhalb einer Grenze: in Ihrem Rechenzentrum oder in dem Ihres Betreibers.",
    source: "SPEC 4, Control", state: "built", status: "needs-signoff",
  },
  "place-own": {
    en: "Each hospital has its own database, sign-in, keys and storage.",
    de: "Jedes Krankenhaus hat eigene Datenbank, Anmeldung, Schlüssel und Speicher.",
    source: "SPEC 4, In the hospital", state: "built", status: "needs-signoff",
  },
  "place-encrypted": {
    en: "Connections are encrypted. Recordings lie encrypted in the hospital’s own storage.",
    de: "Die Verbindungen sind verschlüsselt. Aufnahmen liegen verschlüsselt im eigenen Speicher des Krankenhauses.",
    source: "SPEC 4, Control", state: "built", status: "needs-signoff",
  },
  "place-none": {
    en: "No patient data goes to MedicalVox, the company.",
    de: "An das Unternehmen MedicalVox gehen keine Patientendaten.",
    source: "SPEC 4, Control", state: "built", status: "needs-signoff",
  },
  "no-title": {
    en: "One small word changes everything.",
    de: "Ein kleines Wort ändert alles.",
    source: "SPEC 4, Languages", state: "built", status: "needs-signoff",
  },
  "no-text": {
    en: "English and German are written as spoken. Arabic and Urdu become an English record. Every translated line is checked for lost negations and changed numbers, and a line that fails is marked for the doctor.",
    de: "Deutsch und Englisch werden dokumentiert, wie gesprochen. Aus Arabisch und Urdu entsteht eine englische Dokumentation. Jede übersetzte Zeile wird auf verlorene Verneinungen und veränderte Zahlen geprüft; was nicht besteht, wird für die ärztliche Prüfung markiert.",
    source: "SPEC 4, Languages", state: "built", status: "needs-signoff",
  },
  "no-kept": {
    en: "The original words are kept beside the translation.",
    de: "Die ursprünglichen Worte bleiben neben der Übersetzung erhalten.",
    source: "SPEC 4, Languages", state: "built", status: "needs-signoff",
  },
  "state-title": {
    en: "We say what is not finished.",
    de: "Wir sagen, was noch nicht fertig ist.",
    source: "SPEC 5, Home page", state: "built", status: "needs-signoff",
  },
  "state-test-1": {
    en: "Whole visits, from the recording to the hospital’s system, with invented patients",
    de: "Ganze Besuche, von der Aufnahme bis zum Krankenhaussystem, mit erfundenen Patienten",
    source: "SPEC 5, Patient data page", state: "built", status: "needs-signoff",
  },
  "state-test-2": {
    en: "Failures: the connection, the AI server and the hospital’s system, each switched off during the work",
    de: "Ausfälle: Verbindung, KI-Server und Krankenhaussystem, jeweils mitten in der Arbeit abgeschaltet",
    source: "SPEC 4, When something fails", state: "built", status: "needs-signoff",
  },
  "state-test-3": {
    en: "Translated lines: negations and numbers",
    de: "Übersetzte Zeilen: Verneinungen und Zahlen",
    source: "SPEC 4, Languages", state: "built", status: "needs-signoff",
  },
  "state-open-1": {
    en: "Use with real patients",
    de: "Einsatz mit echten Patienten",
    source: "SPEC 5, Patient data page", state: "built", status: "needs-signoff",
  },
  "state-open-2": {
    en: "Clinical validation",
    de: "Klinische Validierung",
    source: "SPEC 5, Patient data page", state: "built", status: "needs-signoff",
  },
  "state-open-3": {
    en: "Connection to a real hospital’s system",
    de: "Anbindung an das System eines echten Krankenhauses",
    source: "SPEC 5, Patient data page", state: "built", status: "needs-signoff",
  },
  "q-title": {
    en: "Questions hospitals ask",
    de: "Was Krankenhäuser fragen",
    source: "SPEC 5, Home page", state: "built", status: "needs-signoff",
  },
  "q-store": {
    en: "In your hospital’s own storage, encrypted. Speech and text are processed on an AI server that your hospital or its operator controls.",
    de: "Verschlüsselt im eigenen Speicher Ihres Krankenhauses. Sprache und Text werden auf einem KI-Server verarbeitet, den Ihr Krankenhaus oder sein Betreiber kontrolliert.",
    source: "SPEC 4, Control", state: "built", status: "needs-signoff",
  },
  "q-read": {
    en: "The doctors of the visit, and colleagues who joined it and gave a reason. Approvals, corrections and deletions are in an audit log with person, time and reason.",
    de: "Die Ärztinnen und Ärzte des Besuchs und wer mit Angabe eines Grundes hinzugekommen ist. Freigaben, Korrekturen und Löschungen stehen mit Person, Zeit und Grund im Protokoll.",
    source: "SPEC 4, Control", state: "built", status: "needs-signoff",
  },
  "q-wrong": {
    en: "That can happen, and it is why a doctor checks and signs. Each statement shows the spoken words, and words the AI added are highlighted. A signed note can be corrected: the correction is a new version, and the old one is kept.",
    de: "Das kann vorkommen, und deshalb wird ärztlich geprüft und unterschrieben. Jede Aussage zeigt die gesprochenen Worte, und von der KI ergänzte Wörter sind markiert. Auch Unterschriebenes lässt sich korrigieren: Die Korrektur ist eine neue Fassung, die alte bleibt erhalten.",
    source: "SPEC 4, Control", state: "built", status: "needs-signoff",
  },
  "q-replace": {
    en: "No. MedicalVox works alongside it. It does not replace a hospital information system, billing or pharmacy software.",
    de: "Nein. MedicalVox arbeitet daneben. Es ersetzt weder das Krankenhausinformationssystem noch Abrechnung oder Apothekensoftware.",
    source: "SPEC 4, In the hospital", state: "built", status: "needs-signoff",
  },
  "q-connect": {
    en: "Systems that offer one of three interfaces: REST, FHIR with the German ISiK profiles, or HL7 v2. We have tested them with systems we built ourselves, not yet with a hospital’s.",
    de: "Systeme mit einer von drei Schnittstellen: REST, FHIR mit den deutschen ISiK-Profilen oder HL7 v2. Getestet haben wir sie mit selbst gebauten Systemen, noch nicht mit dem eines Krankenhauses.",
    source: "SPEC 4, In the hospital", state: "built", status: "needs-signoff",
  },
  "q-fail": {
    en: "The tablet keeps recording if the connection drops. If the AI server is away, the note is written once it is back. If your system is down, signed notes wait and arrive later, once.",
    de: "Reißt die Verbindung ab, nimmt das Tablet weiter auf. Fehlt der KI-Server, entsteht die Dokumentation, sobald er wieder da ist. Steht Ihr System, wartet Unterschriebenes und kommt später an, genau einmal.",
    source: "SPEC 4, When something fails", state: "built", status: "needs-signoff",
  },
  "q-end": {
    en: "They stay in your hospital. Records can still be read, corrected, signed, exported and deleted. Only new consultations stop, after a transition period.",
    de: "Sie bleibt in Ihrem Krankenhaus. Lesen, korrigieren, unterschreiben, exportieren und löschen geht weiterhin. Nur neue Gespräche enden, nach einer Übergangszeit.",
    source: "SPEC 4, The licence", state: "built", status: "needs-signoff",
  },
  "q-open": {
    en: "MedicalVox is not in use with real patients yet. Clinical validation, the regulatory classification and the first connection to a hospital’s own system are still open.",
    de: "MedicalVox wird noch nicht mit echten Patienten eingesetzt. Klinische Validierung, regulatorische Einordnung und die erste Anbindung an das System eines Krankenhauses stehen noch aus.",
    source: "SPEC 5, Patient data page", state: "built", status: "needs-signoff",
  },
  "close-title": {
    en: "See it with a consultation of your own specialty.",
    de: "Sehen Sie es an einem Gespräch aus Ihrem Fachgebiet.",
    source: "SPEC 5, Home page", state: "built", status: "needs-signoff",
  },
  "close-text": {
    en: "We show you the whole way with an invented patient: the conversation, the check, the signature.",
    de: "Wir zeigen Ihnen den ganzen Weg mit erfundenen Patientendaten: Gespräch, Prüfung, Unterschrift.",
    source: "SPEC 5, Home page", state: "built", status: "needs-signoff",
  },
} as const satisfies Record<string, Claim>;

export type ClaimId = keyof typeof CLAIMS;

/** Whether a claim may be shown in this build. */
export const shown = (id: ClaimId) => import.meta.env.VITE_SITE_MODE !== "production" || (CLAIMS[id].status as string) === "approved";

/**
 * Measured figures. None may be published at the moment (SPEC 4, Figures): the earlier ones are withdrawn.
 * A figure appears, with its conditions right beside it, once all fields are filled and it is approved.
 */
export interface Figure {
  id: string; value: Text; what: Text; conditions: Text;
  sampleSize: number; measuredOn: string; release: string;
  status: "approved" | "needs-signoff";
}
export const FIGURES: Figure[] = [];
export const publishable = (f: Figure) =>
  f.status === "approved" && f.sampleSize > 0 && /^\d{4}-\d{2}-\d{2}$/.test(f.measuredOn) && [f.release, f.value.en, f.value.de, f.what.en, f.what.de, f.conditions.en, f.conditions.de].every(v => v.trim() !== "");
