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
  "hero-title": {
    en: "Talk to your patient. Sign a note you can trace back.",
    de: "Sprechen Sie mit Ihren Patienten. Unterschreiben Sie, was sich belegen lässt.",
    source: "SPEC 4, The consultation", state: "built", status: "needs-signoff",
  },
  "hero-lead": {
    en: "MedicalVox drafts the note from the conversation. You check it and sign it, and it goes to your hospital’s system.",
    de: "MedicalVox entwirft die Dokumentation aus dem Gespräch. Sie prüfen und unterschreiben, danach geht sie in Ihr Krankenhaussystem.",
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
} as const satisfies Record<string, Claim>;

export type ClaimId = keyof typeof CLAIMS;
