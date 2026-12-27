import { useRef, useState } from "react";
import type { Lang } from "../content/lang";
import { SIGN } from "../content/sign-words";
import { SPOKEN } from "../content/visit";
import { WORDS } from "../content/visit-words";

type Wording = "open" | "accepted" | "changed";

export function Signature({ lang }: { lang: Lang }) {
  const all = WORDS[lang], ui = SIGN[lang];
  const [wording, setWording] = useState<Wording>("open");
  const [signed, setSigned] = useState(false);
  const next = useRef<HTMLButtonElement>(null);
  const spoken = SPOKEN.find(s => s.id === "lungs");
  const decide = (choice: Wording) => { setWording(choice); next.current?.focus(); };
  const log = [ui.logDraft, ...(wording === "open" ? [] : [wording === "accepted" ? ui.logAccepted : ui.logChanged]), ...(signed ? [ui.logSigned] : [])];

  return (
    <div className="signing">
      <div className="sheet" data-signed={signed || undefined}>
        <header><h3>{ui.title}</h3><p className={signed ? "signed" : "draft"}>{signed ? ui.signed : all.draft}</p></header>
        <p className="signing-text">
          {wording === "changed" ? ui.raw : <>{wording === "open" ? <mark>{ui.added}</mark> : ui.added}{ui.rest}</>}
        </p>
        {spoken && <p className="signing-said"><span>{ui.said}</span> <q>{spoken.text[lang]}</q></p>}
        <p className={signed ? "sr" : "signing-state"} role="status">{signed ? ui.signed : wording === "open" ? ui.hint : ui.clear}</p>
        {wording === "open" && (
          <div className="choices">
            <button type="button" className="second" onClick={() => decide("accepted")}>{ui.accept}</button>
            <button type="button" className="second" onClick={() => decide("changed")}>{ui.change}</button>
          </div>
        )}
        <div className="signing-line">
          <svg viewBox="0 0 420 84" aria-hidden="true">
            <defs><linearGradient id="signing-ink" x1="0" x2="1"><stop offset="0" className="stop-voice" /><stop offset=".5" className="stop-mid" /><stop offset="1" className="stop-record" /></linearGradient></defs>
            <path pathLength="1" stroke="url(#signing-ink)" d="M4 66H34C58 66 60 20 72 20S78 62 92 62 104 30 116 30 118 62 134 62C152 62 150 40 162 40S166 60 178 60C196 60 196 12 208 12S204 62 222 62C238 62 236 42 248 42S254 62 268 60C290 57 300 44 326 52" />
          </svg>
          <p>{signed ? ui.doctor : ""}</p>
        </div>
        <div className="choices">
          <button type="button" className="button" ref={next} aria-disabled={wording === "open" || signed} aria-describedby={wording === "open" ? "sign-first" : undefined}
            onClick={() => { if (wording !== "open") setSigned(true); }}>{ui.sign}</button>
          {signed && <button type="button" className="second" onClick={() => { setSigned(false); setWording("open"); }}>{ui.again}</button>}
          {wording === "open" && <p id="sign-first" className="aside">{ui.first}</p>}
        </div>
      </div>
      <div className="signing-log"><h3>{ui.log}</h3><ol>{log.map(entry => <li key={entry}>{entry}</li>)}</ol></div>
    </div>
  );
}
