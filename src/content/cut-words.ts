import type { Lang } from "./lang";

const en = {
  group: "Switch something off", network: "Network", his: "Hospital system", on: "on", off: "off",
  tablet: "Tablet", site: "MedicalVox", system: "Hospital system", recorded: "Recorded", arrived: "Arrived",
  tabletOn: "Recording", tabletOff: "No connection. Still recording.", siteOn: "Everything has arrived.", siteOff: "Waiting for the rest of the recording.",
  note: "Signed note", waiting: "Waits here until the system is back.", filed: "Filed.", filedOnce: "Filed, once.", nothing: "Not reachable.",
  simple: "A simplified picture, not a measurement.",
};
const de: typeof en = {
  group: "Schalten Sie etwas ab", network: "Netzwerk", his: "Krankenhaussystem", on: "an", off: "aus",
  tablet: "Tablet", site: "MedicalVox", system: "Krankenhaussystem", recorded: "Aufgenommen", arrived: "Angekommen",
  tabletOn: "Nimmt auf", tabletOff: "Keine Verbindung. Nimmt weiter auf.", siteOn: "Alles ist angekommen.", siteOff: "Wartet auf den Rest der Aufnahme.",
  note: "Unterschriebene Dokumentation", waiting: "Wartet hier, bis das System wieder da ist.", filed: "Abgelegt.", filedOnce: "Abgelegt, genau einmal.", nothing: "Nicht erreichbar.",
  simple: "Vereinfachte Darstellung, keine Messung.",
};
export const CUT: Record<Lang, typeof en> = { en, de };
