import type { Lang } from "../content/lang";
import { find, link, type Page } from "../content/pages";
import { UI } from "../content/ui";
import { Island } from "./Island";
import { Say } from "./Say";

export function Home({ lang }: { lang: Lang }) {
  const ui = UI[lang];
  return (
    <div className="hero">
      <div className="wrap hero-head">
        <h1><Say id="hero-title" lang={lang} sentences /></h1>
        <div className="hero-side">
          <p className="lead"><Say id="hero-lead" lang={lang} /></p>
          <p className="actions"><a className="button" href={link("demo", lang)}>{ui.bookDemo}</a><a href={link("product", lang)}>{ui.seeProduct}</a></p>
        </div>
      </div>
      <p className="hint"><Say id="trace-intro" lang={lang} /></p>
      <Island name="trace" lang={lang} />
      <div className="wrap hero-foot"><p>{ui.fictional}</p></div>
    </div>
  );
}

export const NotReady = ({ page, lang }: { page: Page; lang: Lang }) => (
  <div className="wrap plain"><h1>{page.title[lang]}</h1><p className="lead">{page.description[lang]}</p><p>{UI[lang].notReady}</p></div>
);

export const NotFound = ({ lang }: { lang: Lang }) => (
  <div className="wrap plain"><h1>{UI[lang].notFound}</h1><p className="lead">{UI[lang].notFoundText}</p>
    <ul>{["home", "product", "integration", "patient-data"].map(id => <li key={id}><a href={link(id, lang)}>{find(id).title[lang]}</a></li>)}</ul></div>
);
