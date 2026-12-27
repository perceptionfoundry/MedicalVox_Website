import type { Lang } from "../content/lang";
import { UI } from "../content/ui";

/** What is connected to what, and the border around all of it. */
export function DataMap({ lang }: { lang: Lang }) {
  const p = UI[lang].place;
  return (
    <div className="map">
      <div className="map-border">
        <h3>{p.border}</h3>
        <ul>
          <li className="map-tablet">{p.tablet}<small>{p.sound}</small></li>
          <li className="map-site">{p.site}</li>
          <li className="map-ai">{p.ai}<small>{p.soundText}</small></li>
          <li className="map-signin">{p.signin}<small>{p.accounts}</small></li>
          <li className="map-storage">{p.storage}</li>
          <li className="map-system">{p.system}<small>{p.signed}</small></li>
        </ul>
      </div>
      <div className="map-outside"><h3>{p.outside}</h3><p>{p.none}</p></div>
    </div>
  );
}
