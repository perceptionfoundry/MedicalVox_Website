import type { Lang } from "../content/lang";
import { UI } from "../content/ui";
import { Say } from "./Say";

/** What is connected to what, and the border around all of it. What moves along the lines is only shown, never the sole source of a fact. */
export function DataMap({ lang }: { lang: Lang }) {
  const p = UI[lang].place;
  const pack = (kind: string) => <i className={`pack pack-${kind}`} aria-hidden="true" />;
  return (
    <div className="map">
      <div className="map-border">
        <h3>{p.border}</h3>
        <ul>
          <li className="map-tablet">{p.tablet}<small>{p.sound}</small>{pack("record")}</li>
          <li className="map-site">{p.site}</li>
          <li className="map-ai">{p.ai}<small>{p.soundText}</small>{pack("sound")}{pack("text")}</li>
          <li className="map-signin">{p.signin}<small>{p.accounts}</small></li>
          <li className="map-storage">{p.storage}</li>
          <li className="map-system">{p.system}<small>{p.signed}</small>{pack("signed")}</li>
        </ul>
        <ol className="map-steps">{(["flow-1", "flow-2", "flow-3"] as const).map(id => <li key={id}><Say id={id} lang={lang} /></li>)}</ol>
        <button type="button" className="again">{UI[lang].again}</button>
      </div>
      <div className="map-outside"><h3>{p.outside}</h3><p>{p.none}</p></div>
    </div>
  );
}
