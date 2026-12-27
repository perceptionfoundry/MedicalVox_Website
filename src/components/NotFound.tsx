import type { Lang } from "../content/lang";
import { find, link } from "../content/pages";
import { UI } from "../content/ui";

export const NotFound = ({ lang }: { lang: Lang }) => (
  <div className="wrap plain"><h1>{UI[lang].notFound}</h1><p className="lead">{UI[lang].notFoundText}</p>
    <ul>{["home", "product", "integration", "patient-data"].map(id => <li key={id}><a href={link(id, lang)}>{id === "home" ? "MedicalVox" : find(id).title[lang]}</a></li>)}</ul></div>
);
