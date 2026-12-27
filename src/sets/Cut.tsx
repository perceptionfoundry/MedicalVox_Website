import { useEffect, useState } from "react";
import type { Lang } from "../content/lang";
import { CUT } from "../content/cut-words";

const START = 14, FULL = 34;
const height = (i: number) => Math.round(18 + 78 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.63 + 1)));

function Bars({ filled }: { filled: number }) {
  return (
    <svg className="cut-bars" viewBox={`0 0 ${FULL * 6} 100`} preserveAspectRatio="none" aria-hidden="true">
      {Array.from({ length: FULL }, (_, i) => <rect key={i} x={i * 6 + 1} y={(100 - height(i)) / 2} width="3.4" height={height(i)} data-on={i < filled || undefined} />)}
    </svg>
  );
}

function Switch({ name, on, words, flip }: { name: string; on: boolean; words: [string, string]; flip: () => void }) {
  return <button type="button" role="switch" aria-checked={on} aria-label={name} className="switch" onClick={flip}><i aria-hidden="true" /><span aria-hidden="true">{name}: {on ? words[0] : words[1]}</span></button>;
}

export function Cut({ lang }: { lang: Lang }) {
  const ui = CUT[lang];
  const [network, setNetwork] = useState(true);
  const [system, setSystem] = useState(true);
  const [recorded, record] = useState(START);
  const [arrived, arrive] = useState(START);
  const [returned, setReturned] = useState(false);

  // The recording grows for four seconds at most, then the consultation is over.
  useEffect(() => {
    if (network || recorded >= FULL) return;
    const timer = setTimeout(() => record(n => n + 1), 200);
    return () => clearTimeout(timer);
  }, [network, recorded]);
  useEffect(() => {
    if (!network || arrived >= recorded) return;
    const timer = setTimeout(() => arrive(n => n + 1), 45);
    return () => clearTimeout(timer);
  }, [network, arrived, recorded]);

  const flipNetwork = () => {
    if (network && recorded >= FULL) { record(START); arrive(START); }
    setNetwork(!network);
  };
  const flipSystem = () => { setReturned(!system); setSystem(!system); };
  const words: [string, string] = [ui.on, ui.off];
  const whole = network && arrived >= recorded;
  const site = whole ? ui.siteOn : ui.siteOff;
  const filed = returned ? ui.filedOnce : ui.filed;

  return (
    <div className="cut">
      <div className="cut-switches" role="group" aria-label={ui.group}>
        <Switch name={ui.network} on={network} words={words} flip={flipNetwork} />
        <Switch name={ui.his} on={system} words={words} flip={flipSystem} />
      </div>
      <div className="cut-row">
        <div className="cut-place" data-kind="voice"><h3>{ui.tablet}</h3><p className="cut-label">{ui.recorded}</p><Bars filled={recorded} /><p>{network ? ui.tabletOn : ui.tabletOff}</p></div>
        <div className="cut-link" data-open={!network || undefined} aria-hidden="true" />
        <div className="cut-place"><h3>{ui.site}</h3><p className="cut-label">{ui.arrived}</p><Bars filled={arrived} /><p>{site}</p>
          {!system && <p className="cut-note" data-waiting="">{ui.note}<small>{ui.waiting}</small></p>}</div>
        <div className="cut-link" data-open={!system || undefined} aria-hidden="true" />
        <div className="cut-place" data-kind="record"><h3>{ui.system}</h3>
          {system ? <p className="cut-note">{ui.note}<small>{filed}</small></p> : <p>{ui.nothing}</p>}</div>
      </div>
      <p className="aside">{ui.simple}</p>
      <p className="sr" role="status">{`${ui.tablet}: ${network ? ui.tabletOn : ui.tabletOff} ${ui.site}: ${site} ${ui.note}: ${system ? filed : ui.waiting}`}</p>
    </div>
  );
}
