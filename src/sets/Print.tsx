import type { Lang } from "../content/lang";
export const Print = ({ lang }: { lang: Lang }) =>
  <button type="button" className="second print" onClick={() => print()}>{lang === "en" ? "Print or save as PDF" : "Drucken oder als PDF sichern"}</button>;
