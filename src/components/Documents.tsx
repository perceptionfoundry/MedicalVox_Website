import { shown } from "../content/claims";
import { DOCS } from "../content/documents";
import type { Lang } from "../content/lang";
import { link } from "../content/pages";
import { UI } from "../content/ui";
import { NOTE } from "../content/visit";
import { Say } from "./Say";

/** From the signed note to a letter or certificate. Works without script, like the languages: radio buttons choose the pair. */
export function Documents({ lang }: { lang: Lang }) {
  const ui = UI[lang].docs, docs = DOCS.filter(d => shown(d.about)), sections = NOTE.filter(s => s.lines.length > 0 && s.id !== "summary");
  const line = (id: string) => NOTE.flatMap(s => s.lines).find(l => l.id === id)?.text[lang];
  return (
    <section className="docs" id="documents"><div className="wrap">
      <div className="head"><h2><Say id="docs-title" lang={lang} /></h2><p className="lead"><Say id="docs-text" lang={lang} /></p></div>
      <fieldset className="pick"><legend>{ui.legend}</legend>
        <div>{docs.map((d, i) => <label key={d.id}><input type="radio" name="document" value={d.id} defaultChecked={i === 0} /><span>{d.name[lang]}</span></label>)}</div>
      </fieldset>
      <div className="docs-stage" role="status">
        {docs.map(d => {
          const used = d.parts.flatMap(p => p.lines ?? []);
          return (
            <div className="docs-pair" data-doc={d.id} key={d.id}>
              <div className="docs-note">
                <h3>{ui.note}</h3>
                <dl>{sections.map(s => <div key={s.id}><dt>{s.title[lang]}</dt>{s.lines.map(l => <dd key={l.id}>{used.includes(l.id) ? <mark>{l.text[lang]}</mark> : <span>{l.text[lang]}</span>}</dd>)}</div>)}</dl>
                <p className="docs-signed">{ui.signed}</p>
              </div>
              <p className="docs-about"><Say id={d.about} lang={lang} /></p>
              <span className="docs-thread" aria-hidden="true" />
              <article className="docs-paper">
                {shown("docs-design") && <p className="docs-letterhead"><span>{ui.letterhead}</span> <b>{ui.development}</b></p>}
                <h3>{d.name[lang]}</h3>
                <p className="docs-patient">{ui.patient}</p>
                <dl>{d.parts.map(p => <div key={p.title.en}><dt>{p.title[lang]}</dt>{p.lines ? p.lines.map(id => <dd key={id}>{line(id)}</dd>) : <dd className="docs-open">{ui.doctor}</dd>}</div>)}</dl>
                <p className="docs-sign">{ui.sign}</p>
              </article>
            </div>
          );
        })}
      </div>
      <ul className="docs-facts">{(["docs-more", "docs-kept", "docs-design"] as const).filter(shown).map(id => <li key={id}><Say id={id} lang={lang} /></li>)}</ul>
      <p className="after"><a href={`${link("product", lang)}#letters`}>{ui.more}</a></p>
    </div></section>
  );
}
