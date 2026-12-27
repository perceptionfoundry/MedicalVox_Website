import type { ReactNode } from "react";
import { shown, type ClaimId } from "../content/claims";
import type { Lang } from "../content/lang";
import { link } from "../content/pages";
import { UI } from "../content/ui";
import { NOTE, SPOKEN } from "../content/visit";
import { WORDS } from "../content/visit-words";
import { DataMap } from "./DataMap";
import { Documents } from "./Documents";
import { Figures } from "./Figures";
import { Island } from "./Island";
import { Say } from "./Say";

const SURVEY = "https://www.marburger-bund.de/sites/default/files/files/2025-02/MB-Monitor%202024_Zusammenfassung_Ergebnisse_0.pdf";
interface Props { lang: Lang }

function Head({ title, text, lang }: Props & { title: ClaimId; text?: ClaimId }) {
  return <div className="head"><h2><Say id={title} lang={lang} sentences /></h2>{text && <p className="lead"><Say id={text} lang={lang} /></p>}</div>;
}

function Hero({ lang }: Props) {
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
      <div className="wrap hero-foot"><p>{ui.fictional}</p><button type="button" className="again">{ui.again}</button></div>
    </div>
  );
}

function Problem({ lang }: Props) {
  const ui = UI[lang];
  return (
    <section className="problem"><div className="wrap">
      <h2><Say id="problem-title" lang={lang} /></h2>
      <div><p className="lead"><Say id="problem-text" lang={lang} /></p><p className="aside">{ui.sourceLabel}: <a href={SURVEY} hrefLang="de">{ui.survey}</a></p></div>
    </div></section>
  );
}

function Decide({ lang }: Props) {
  return <section className="decide"><div className="wrap"><Head title="decide-title" text="decide-text" lang={lang} /><Island name="signature" lang={lang} /></div></section>;
}

/** One of several answers at a time. Works without script: the radio buttons choose (see .choice in home.css). */
function Choice({ name, legend, options, lang }: Props & { name: string; legend: string; options: { label: string; claim: ClaimId; cut?: [string, string] }[] }) {
  const ready = options.filter(o => shown(o.claim));
  return (
    <div className="choice">
      <fieldset><legend className="sr">{legend}</legend>
        {ready.map((o, i) => <label key={o.claim}><input type="radio" name={name} value={o.claim} defaultChecked={i === 0} /><span>{o.label}</span></label>)}
      </fieldset>
      <div role="status">{ready.map(o => <div key={o.claim}><p><Say id={o.claim} lang={lang} /></p>{o.cut && <div className="proof-cut" aria-hidden="true"><span>{o.cut[0]}</span><i /><span>{o.cut[1]}</span></div>}</div>)}</div>
    </div>
  );
}

function Why({ lang }: Props) {
  const ui = UI[lang], w = ui.why, place = ui.place;
  const spoken = SPOKEN.find(s => s.id === "chest"), line = NOTE[0]?.lines[1];
  const reasons: { id: ClaimId; needs?: ClaimId; page: string; proof: ReactNode }[] = [
    { id: "why-source", needs: "why-source-text", page: "product", proof: <details className="proof-source"><summary>{line?.text[lang]}</summary><p className="proof-said">{spoken && <>{WORDS[lang][spoken.who]} {spoken.time} <q>{spoken.text[lang]}</q></>}</p></details> },
    { id: "why-sign", needs: "why-sign-text", page: "product", proof: <div className="proof-list"><h4>{w.check}</h4><ul>{w.checks.map(c => <li key={c}>{c}</li>)}</ul></div> },
    { id: "why-place", needs: "why-place-text", page: "patient-data", proof: <ul className="proof-place">{[place.tablet, place.site, place.ai, place.system].map(p => <li key={p}>{p}</li>)}</ul> },
    { id: "why-system", needs: "why-system-text", page: "integration", proof: <>
      <Choice name="way" legend={w.ways} lang={lang} options={[{ label: "REST", claim: "why-way-rest" }, { label: "FHIR (ISiK)", claim: "why-way-fhir" }, { label: "HL7 v2", claim: "why-way-hl7" }]} />
      <dl className="proof-system"><dt>{w.inTitle}</dt><dd>{w.in}</dd><dt>{w.outTitle}</dt><dd>{w.out}</dd></dl></> },
    { id: "why-failure", page: "integration", proof: <Choice name="failure" legend={w.failures} lang={lang} options={[{ label: w.network, claim: "why-failure-net", cut: [place.tablet, place.site] }, { label: w.ai, claim: "why-failure-ai", cut: [place.site, place.ai] }, { label: w.his, claim: "why-failure-his", cut: [place.site, place.system] }]} /> },
    { id: "why-switch", needs: "why-switch-text", page: "integration", proof: <div className="proof-end"><p className="proof-ends">{w.ends}</p><p><Say id="why-switch-stay" lang={lang} /></p><p><Say id="why-switch-stop" lang={lang} /></p></div> },
  ];
  const ready = reasons.filter(r => shown(r.id) && (!r.needs || shown(r.needs)));
  return (
    <section className="why"><div className="wrap">
      <div className="head"><h2>{w.counts[ready.length]} <Say id="why-title" lang={lang} /></h2></div>
      <ol>
        {ready.map(r => (
          <li key={r.id} data-reason={r.id}>
            <h3><Say id={r.id} lang={lang} /></h3>
            {r.needs && <p><Say id={r.needs} lang={lang} /></p>}
            {r.proof}
            <p className="why-more"><a href={link(r.page, lang)}>{w.more}<span className="sr">: <Say id={r.id} lang={lang} /></span></a></p>
          </li>
        ))}
      </ol>
    </div></section>
  );
}

function System({ lang }: Props) {
  return (
    <section className="system"><div className="wrap">
      <Head title="system-title" text="system-text" lang={lang} />
      <Island name="cut" lang={lang} />
      <p className="after"><Say id="system-limit" lang={lang} /> <a href={link("integration", lang)}>{UI[lang].integration}</a></p>
    </div></section>
  );
}

function Place({ lang }: Props) {
  const ui = UI[lang];
  return (
    <section className="place"><div className="wrap">
      <Head title="place-title" text="place-text" lang={lang} />
      <DataMap lang={lang} />
      <ul className="facts">{(["place-own", "place-encrypted", "place-none"] as const).filter(shown).map(id => <li key={id}><Say id={id} lang={lang} /></li>)}</ul>
      <p className="after"><a href={link("patient-data", lang)}>{ui.patientData}</a></p>
    </div></section>
  );
}

const PAIRS = [
  { id: "ar", dir: "rtl", own: "العربية", before: "", no: "لا", after: " يوجد ألم في الصدر", record: "en" },
  { id: "ur", dir: "rtl", own: "اردو", before: "سینے میں درد ", no: "نہیں", after: " ہے", record: "en" },
  { id: "de", dir: "ltr", own: "Deutsch", before: "", no: "Keine", after: " Brustschmerzen", record: "de" },
] as const;

/** Works without script: the radio buttons choose which pair is shown (see .no in index.css). */
function No({ lang }: Props) {
  const ui = UI[lang].no;
  return (
    <section className="no"><div className="wrap">
      <Head title="no-title" text="no-text" lang={lang} />
      <fieldset className="pick">
        <legend>{ui.legend}</legend>
        <div>
          {PAIRS.map((pair, i) => (
            <label key={pair.id}><input type="radio" name="spoken" value={pair.id} defaultChecked={i === 0} />
              <span>{ui.names[pair.id]}</span>{pair.own !== ui.names[pair.id] && <span lang={pair.id} dir={pair.dir}>{pair.own}</span>}</label>
          ))}
        </div>
      </fieldset>
      <div className="no-stage" role="status">
        {PAIRS.map(pair => (
          <div className="no-pair" data-pair={pair.id} data-german-pair={pair.id === "de" ? "" : undefined} key={pair.id}>
            <div className="no-spoken"><p className="aside">{ui.spoken}: {ui.names[pair.id]}</p>
              <p className="no-words" lang={pair.id} dir={pair.dir}>{pair.before}<mark>{pair.no}</mark>{pair.after}</p></div>
            <div className="no-record"><p className="aside">{ui.record}: {pair.record === "de" ? ui.german : ui.english}</p>
              <p className="no-words" lang={pair.record}>{pair.record === "de" ? <><mark>Keine</mark> Brustschmerzen</> : <><mark>No</mark> chest pain</>}</p></div>
            <span className="no-thread" aria-hidden="true" />
          </div>
        ))}
      </div>
      <p className="after"><Say id="no-kept" lang={lang} /></p>
    </div></section>
  );
}

function State({ lang }: Props) {
  const ui = UI[lang].state;
  const list = (ids: ClaimId[]) => <ul>{ids.filter(shown).map(id => <li key={id}><Say id={id} lang={lang} /></li>)}</ul>;
  return (
    <section className="state"><div className="wrap">
      <Head title="state-title" lang={lang} />
      <Figures lang={lang} />
      <div className="state-tested"><h3>{ui.tested}</h3>{list(["state-test-1", "state-test-2", "state-test-3"])}<p><a href={link("testing", lang)}>{ui.testing}</a></p></div>
      <div className="state-open"><h3>{ui.open}</h3>{list(["state-open-1", "state-open-2", "state-open-3"])}<p><a href={link("patient-data", lang)}>{ui.table}</a></p></div>
    </div></section>
  );
}

const ANSWERS: ClaimId[] = ["q-store", "q-read", "q-wrong", "q-replace", "q-connect", "q-fail", "q-end", "q-open"];
function Questions({ lang }: Props) {
  return (
    <section className="questions"><div className="wrap">
      <Head title="q-title" lang={lang} />
      <div>{ANSWERS.map((id, i) => shown(id) && <details key={id}><summary><h3>{UI[lang].questions[i]}</h3></summary><p><Say id={id} lang={lang} /></p></details>)}</div>
    </div></section>
  );
}

function Close({ lang }: Props) {
  return (
    <section className="close"><div className="wrap">
      <h2><Say id="close-title" lang={lang} /></h2>
      <div><p className="lead"><Say id="close-text" lang={lang} /></p><p><a className="button" href={link("demo", lang)}>{UI[lang].bookDemo}</a></p></div>
    </div></section>
  );
}

export function Home({ lang }: Props) {
  return (
    <>
      <Hero lang={lang} />
      <Problem lang={lang} />
      <section className="filing-section"><div className="wrap"><Head title="filing-title" text="filing-text" lang={lang} /></div><Island name="filing" lang={lang} /></section>
      <Decide lang={lang} /><Documents lang={lang} /><Why lang={lang} /><System lang={lang} /><Place lang={lang} /><No lang={lang} /><State lang={lang} /><Questions lang={lang} /><Close lang={lang} />
    </>
  );
}
