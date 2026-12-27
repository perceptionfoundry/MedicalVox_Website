import type { Lang } from "../content/lang";
import { find, link, type Page } from "../content/pages";
import { UI } from "../content/ui";

export const NotReady = ({ page, lang }: { page: Page; lang: Lang }) => (
  <div className="wrap plain"><h1>{page.title[lang]}</h1><p className="lead">{page.description[lang]}</p><p>{UI[lang].notReady}</p></div>
);

export const NotFound = ({ lang }: { lang: Lang }) => (
  <div className="wrap plain"><h1>{UI[lang].notFound}</h1><p className="lead">{UI[lang].notFoundText}</p>
    <ul>{["home", "product", "integration", "patient-data"].map(id => <li key={id}><a href={link(id, lang)}>{find(id).title[lang]}</a></li>)}</ul></div>
);
