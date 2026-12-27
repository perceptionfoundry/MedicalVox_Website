import type { ComponentType, ReactNode } from "react";
import { DataMap } from "./components/DataMap";
import { Figures } from "./components/Figures";
import { Island } from "./components/Island";
import { Say } from "./components/Say";
import type { ClaimId } from "./content/claims";
import { COMPANY } from "./content/company";
import type { Lang } from "./content/lang";
import { link } from "./content/pages";
import { UI } from "./content/ui";
import { NOTE, SPOKEN } from "./content/visit";
import { WORDS } from "./content/visit-words";

export interface BodyProps { lang: Lang; portalUrl: string }
type L = { lang: Lang };
/** Words that say nothing about the product stand here, both languages side by side. Statements are in claims-pages.ts. */
const words = (lang: Lang) => (en: string, de: string) => lang === "en" ? en : de;

function Top({ lang, title, lead, children }: L & { title: ClaimId; lead?: ClaimId; children?: ReactNode }) {
  return <div className="wrap page-top"><h1><Say id={title} lang={lang} /></h1>{(lead || children) && <div>{lead && <p className="lead"><Say id={lead} lang={lang} /></p>}{children}</div>}</div>;
}
const List = ({ ids, lang, className }: L & { ids: ClaimId[]; className?: string }) => <ul className={className ?? "lines"}>{ids.map(id => <li key={id}><Say id={id} lang={lang} /></li>)}</ul>;
const Next = ({ lang, topic }: L & { topic: string }) => {
  const t = words(lang);
  return <section className="next"><div className="wrap"><h2>{t("See it for yourself.", "Sehen Sie es selbst.")}</h2><p><a className="button" href={`${link("demo", lang)}?topic=${topic}`}>{t("Book a demo", "Demo vereinbaren")}</a></p></div></section>;
};
interface Column { head: string }
function Table({ caption, columns, rows }: { caption: string; columns: Column[]; rows: { head: string; cells: ReactNode[] }[] }) {
  return (
    <table className="stack"><caption>{caption}</caption>
      <thead><tr>{columns.map((c, i) => <th scope="col" key={i}>{c.head}</th>)}</tr></thead>
      <tbody>{rows.map(r => <tr key={r.head}><th scope="row">{r.head}</th>{r.cells.map((c, i) => <td key={i} data-l={columns[i + 1]?.head}>{c}</td>)}</tr>)}</tbody>
    </table>
  );
}

function Product({ lang }: BodyProps) {
  const t = words(lang), w = WORDS[lang], line = (id: string) => NOTE.flatMap(s => s.lines).find(l => l.id === id)?.text[lang];
  const spoken = (id: string) => SPOKEN.find(s => s.id === id);
  const screens: ReactNode[] = [
    <><h3>{t("Today", "Heute")}</h3><ul className="rows">{[["09:10", t("Example, Anna", "Beispiel, Anna")], ["09:30", t("Sample, Karl", "Muster, Karl")], ["09:50", t("Model, Mina", "Probe, Mina")]].map(([time, name], i) => <li key={name} data-on={i === 1 || undefined}><time>{time}</time>{name}<small>{i === 1 ? t("chosen", "gewählt") : ""}</small></li>)}</ul></>,
    <><h3>{t("Assessment", "Einschätzung")}</h3><dl className="vitals">{[[t("Temperature", "Temperatur"), t("37.8 °C", "37,8 °C")], [t("Pulse", "Puls"), t("84 per minute", "84 pro Minute")], [t("Blood pressure", "Blutdruck"), "128/82 mmHg"], [t("Oxygen", "Sauerstoff"), t("97%", "97 %")]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></>,
    <><p className="screen-ok">{t("Consent recorded", "Einwilligung erfasst")}</p>{["cough", "chest"].map(id => { const s = spoken(id); return s && <p className="screen-said" key={id}><small>{w[s.who]} {s.time}</small><q>{s.text[lang]}</q></p>; })}</>,
    <><p className="draft">{w.draft}</p><ul className="rows">{NOTE.map(s => <li key={s.id}><b>{s.title[lang]}</b>{s.lines.length ? <span>{s.id === "summary" ? "…" : s.lines[0]?.text[lang]}</span> : <span className="faint">{w.empty}</span>}</li>)}</ul></>,
    <><p className="screen-text"><mark>{t("Auscultation:", "Auskultation:")}</mark> {t("lungs clear on both sides.", "Lunge beidseits frei.")}</p><p className="screen-said"><small>{w.doctor} {spoken("lungs")?.time}</small><q>{spoken("lungs")?.text[lang]}</q></p><p className="screen-buttons" aria-hidden="true"><span>{t("Accept", "Annehmen")}</span><span>{t("Change", "Ändern")}</span></p></>,
    <><p className="screen-text">{line("n-rest")}</p><p className="screen-sign">{t("Dr Weber", "Dr. Weber")}</p><p className="screen-ok">{t("Signed by a doctor. Drafted with AI.", "Ärztlich unterschrieben. Mit KI entworfen.")}</p></>,
    <><h3>{t("Documents", "Dokumente")}</h3><ul className="rows">{[[t("Letter to the GP", "Brief an die Hausarztpraxis"), t("signed", "unterschrieben")], [t("Referral", "Überweisung"), w.draft], [t("Sick certificate", "Arbeitsunfähigkeits\u00adbescheinigung"), w.draft]].map(([k, v]) => <li key={k}>{k}<small>{v}</small></li>)}</ul></>,
    <><h3>{t("Hospital system", "Krankenhaussystem")}</h3><ul className="rows">{[[t("Note", "Dokumentation"), "PDF, FHIR"], [t("Letter to the GP", "Brief an die Hausarztpraxis"), "PDF"]].map(([k, v]) => <li key={k}>{k}<small>{v}</small></li>)}</ul></>,
  ];
  /** What happens at each step: the text under "Who decides" says it in full. */
  const marks: ("ai" | "person" | "auto")[][] = [["person"], ["person"], ["person", "ai"], ["ai"], ["person"], ["person"], ["ai", "person"], ["auto"]];
  return (
    <>
      <Top lang={lang} title="p-title" lead="p-lead"><p className="aside">{UI[lang].fictional}</p></Top>
      <ol className="visit wrap">
        {screens.map((screen, i) => {
          const n = i + 1, id = (s: string) => `p${n}-${s}` as ClaimId;
          return (
            <li key={n} id={n === 7 ? "letters" : undefined}>
              <div className="visit-text"><p className="marks">{marks[i]?.map(m => <span className={`mark-${m}`} key={m}><Say id={`p-mark-${m}`} lang={lang} /></span>)}</p><h2><Say id={id("t")} lang={lang} /></h2><p><Say id={id("x")} lang={lang} /></p><p className="visit-who"><b>{t("Who decides", "Wer entscheidet")}</b> <Say id={id("w")} lang={lang} /></p></div>
              <div className="screen" role="group" aria-label={t(`Example for step ${n}`, `Beispiel zu Schritt ${n}`)}>{screen}</div>
            </li>
          );
        })}
      </ol>
      <section className="band"><div className="wrap two"><h2><Say id="p-not-t" lang={lang} /></h2><List lang={lang} ids={["p-not-1", "p-not-2", "p-not-3", "p-not-4"]} /></div></section>
      <Next lang={lang} topic="clinicians" />
    </>
  );
}

function Integration({ lang }: BodyProps) {
  const t = words(lang), yes = t("Yes", "Ja"), no = t("No", "Nein");
  return (
    <>
      <Top lang={lang} title="i-title" lead="i-lead"><p className="callout"><Say id="i-state" lang={lang} /></p></Top>
      <section className="place"><div className="wrap"><div className="head"><h2><Say id="i-map" lang={lang} /></h2></div><DataMap lang={lang} /></div></section>
      <section><div className="wrap"><h2>{t("What goes in, out, and nowhere", "Was hinein-, hinaus- und nirgendwohin geht")}</h2>
        <div className="three">{([[t("In", "Hinein"), "i-in"], [t("Out, only after a signature", "Hinaus, nur nach einer Unterschrift"), "i-out"], [t("Stays in MedicalVox", "Bleibt in MedicalVox"), "i-stay"]] as [string, ClaimId][]).map(([h, id]) => <div key={id}><h3>{h}</h3><p><Say id={id} lang={lang} /></p></div>)}</div></div></section>
      <section className="band" id="connectors"><div className="wrap"><h2><Say id="i-three" lang={lang} /></h2>
        <Table caption={t("What each way can and cannot do", "Was jeder Weg kann und was nicht")} columns={[{ head: "" }, { head: "REST" }, { head: t("FHIR (ISiK profiles)", "FHIR (ISiK-Profile)") }, { head: "HL7 v2" }]} rows={[
          { head: t("Your work", "Ihre Arbeit"), cells: [t("Program against our description", "Nach unserer Beschreibung programmieren"), t("Configuration only", "Nur einrichten"), t("Set up your message server", "Ihren Nachrichtenserver einrichten")] },
          { head: t("Visits and merged numbers", "Besuche und zusammengeführte Nummern"), cells: [yes, yes, yes] },
          { head: t("Notes and letters as PDF", "Dokumentation und Briefe als PDF"), cells: [yes, yes, yes] },
          { head: t("Note as FHIR", "Dokumentation als FHIR"), cells: [yes, no, no] },
          { head: t("Open MedicalVox from your system", "MedicalVox aus Ihrem System öffnen"), cells: [t("Yes, in preparation in the app", "Ja, in der App in Vorbereitung"), no, no] },
          { head: t("Compare every night whether all arrived", "Jede Nacht vergleichen, ob alles ankam"), cells: [t("If your system offers it", "Wenn Ihr System es anbietet"), yes, t("No. Your system cannot be asked", "Nein. Ihr System lässt sich nicht fragen")] },
        ]} /><p className="after"><Say id="i-own" lang={lang} /></p></div></section>
      <section><div className="wrap two"><div><h2>{t("What your hospital provides", "Was Ihr Krankenhaus stellt")}</h2></div><div><List lang={lang} ids={["i-need-1", "i-need-2", "i-need-3"]} /><p className="aside">[OWNER: hardware requirements]</p></div></div></section>
      <section className="band"><div className="wrap two"><h2>{t("How a link is made", "So entsteht eine Anbindung")}</h2><ol className="steps">{([1, 2, 3, 4, 5] as const).map(n => <li key={n}><Say id={`i-step-${n}`} lang={lang} /></li>)}</ol></div></section>
      <section id="licence"><div className="wrap two"><h2><Say id="l-title" lang={lang} /></h2><List lang={lang} ids={["l-1", "l-2", "l-3"]} /></div></section>
      <Next lang={lang} topic="integration" />
    </>
  );
}

function PatientData({ lang }: BodyProps) {
  const t = words(lang), S = (id: ClaimId) => <Say id={id} lang={lang} />;
  return (
    <>
      <Top lang={lang} title="d-title" lead="d-lead"><Island name="print" lang={lang} /></Top>
      <section className="place"><div className="wrap"><div className="head"><h2>{t("Where the data goes", "Wohin die Daten gehen")}</h2></div><DataMap lang={lang} /><div className="facts"><p>{S("d-flow-2")}</p></div></div></section>
      <section><div className="wrap"><h2>{t("What is stored, where, and who can see it", "Was gespeichert wird, wo, und wer es sehen kann")}</h2>
        <Table caption={t("Data in MedicalVox", "Daten in MedicalVox")} columns={[{ head: t("Data", "Daten") }, { head: t("Where", "Wo") }, { head: t("Who", "Wer") }]} rows={[
          { head: t("Recording", "Aufnahme"), cells: [S("d-rec"), S("d-who")] },
          { head: t("Transcript, notes, letters", "Mitschrift, Dokumentation, Briefe"), cells: [S("d-note"), S("d-who")] },
          { head: t("AI server", "KI-Server"), cells: [S("d-ai"), S("d-who-ai")] },
          { head: t("Audit log", "Protokoll"), cells: [S("d-log"), S("d-who-log")] },
        ]} /></div></section>
      <section className="band"><div className="wrap two"><h2>{t("Deleting", "Löschen")}</h2><List lang={lang} ids={["d-erase-1", "d-erase-2", "d-erase-3", "d-erase-4"]} /></div></section>
      <section><div className="wrap two"><h2>{t("The audit log", "Das Protokoll")}</h2><List lang={lang} ids={["d-log-1", "d-log-2"]} /></div></section>
      <section className="band"><div className="wrap two"><div><h2>{t("When the AI is wrong", "Wenn die KI sich irrt")}</h2><p className="lead">{S("d-safe-0")}</p></div><List lang={lang} ids={["d-safe-1", "d-safe-2", "d-safe-3", "d-safe-4"]} /></div></section>
      <section id="status"><div className="wrap"><h2>{t("Where we are today", "Wo wir heute stehen")}</h2>
        <Table caption={t("As of 27 December 2026", "Stand: 27. Dezember 2026")} columns={[{ head: t("Topic", "Thema") }, { head: t("Where it stands", "Stand") }]} rows={[
          { head: t("Use with real patients", "Einsatz mit echten Patientinnen und Patienten"), cells: [S("s-real")] },
          { head: t("Data protection impact assessment", "Datenschutz-Folgenabschätzung"), cells: [S("s-dpia")] },
          { head: t("Regulatory classification of the documentation assistant", "Regulatorische Einordnung des Dokumentationsassistenten"), cells: [S("s-class")] },
          { head: t("Clinical validation", "Klinische Validierung"), cells: [S("s-clin")] },
          { head: t("Connection to a real hospital’s system", "Anbindung an das System eines echten Krankenhauses"), cells: [S("s-link")] },
          { head: t("Documents in your hospital’s own design", "Dokumente in der Gestaltung Ihres Krankenhauses"), cells: [S("s-design")] },
          { head: t("Retention period", "Aufbewahrungsfrist"), cells: [S("s-keep")] },
          { head: t("Independent security review", "Unabhängige Sicherheitsprüfung"), cells: ["[OWNER: state]"] },
        ]} /></div></section>
      <Next lang={lang} topic="data-protection" />
    </>
  );
}

function Testing({ lang }: BodyProps) {
  const t = words(lang);
  return (
    <>
      <Top lang={lang} title="t-title" lead="t-lead" />
      <section className="band"><div className="wrap"><h2>{t("What we test", "Was wir prüfen")}</h2><dl className="tests">{([1, 2, 3, 4] as const).map(n => <div key={n}><dt><Say id={`t-${n}-t`} lang={lang} /></dt><dd><Say id={`t-${n}-x`} lang={lang} /></dd></div>)}</dl></div></section>
      <section><div className="wrap two"><h2>{t("What has not been tested yet", "Was noch nicht geprüft ist")}</h2><div><List lang={lang} ids={["t-no-1", "t-no-2", "t-no-3"]} className="lines open" /><p><a href={`${link("patient-data", lang)}#status`}>{t("Where we are today", "Wo wir heute stehen")}</a></p></div></div></section>
      <section className="band"><div className="wrap two"><h2>{t("Figures", "Zahlen")}</h2><div><p className="lead"><Say id="t-fig" lang={lang} /></p><Figures lang={lang} /></div></div></section>
      <Next lang={lang} topic="clinicians" />
    </>
  );
}

function Partners({ lang }: BodyProps) {
  const t = words(lang), ask = `${link("contact", lang)}?about=partners#write`;
  return (
    <>
      <Top lang={lang} title="r-title"><p className="callout"><Say id="r-lead" lang={lang} /></p></Top>
      <section className="band"><div className="wrap two"><h2>{t("For IT providers that run hospitals’ systems", "Für IT-Dienstleister, die Krankenhaussysteme betreiben")}</h2><List lang={lang} ids={["r-it-1", "r-it-2", "r-it-3"]} /></div></section>
      <section><div className="wrap two"><h2>{t("For makers of hospital systems", "Für Hersteller von Krankenhaussystemen")}</h2><div><List lang={lang} ids={["r-his-1", "r-his-2", "r-his-3"]} /><p><a href={`${link("integration", lang)}#connectors`}>{t("Compare the three ways", "Die drei Wege vergleichen")}</a></p></div></div></section>
      <section className="band"><div className="wrap two"><h2><Say id="l-title" lang={lang} /></h2><List lang={lang} ids={["l-1", "l-2", "l-3"]} /></div></section>
      <section className="next"><div className="wrap"><h2>{t("Conditions? Ask us.", "Konditionen? Fragen Sie uns.")}</h2><p><a className="button" href={ask}>{t("Talk to us", "Sprechen Sie mit uns")}</a></p></div></section>
    </>
  );
}

function Demo({ lang }: BodyProps) {
  const t = words(lang);
  return (
    <>
      <Top lang={lang} title="m-title" />
      <div className="wrap form-page"><Island name="demo" lang={lang} />
        <aside><h2>{t("What happens next", "Wie es weitergeht")}</h2>
          <ol className="steps"><li>{t("We answer by email.", "Wir antworten per E-Mail.")} {COMPANY.answerTime}</li><li>{t("We talk about your hospital and your questions.", "Wir sprechen über Ihr Krankenhaus und Ihre Fragen.")} {COMPANY.callLength}</li><li>{t("We show you MedicalVox.", "Wir zeigen Ihnen MedicalVox.")}</li></ol>
          <List lang={lang} ids={["m-see", "m-not"]} /><p>{t("How we handle what you send:", "Wie wir mit Ihren Angaben umgehen:")} <a href={link("privacy", lang)}>{t("Privacy notice", "Datenschutz")}</a></p></aside></div>
    </>
  );
}

function Contact({ lang, portalUrl }: BodyProps) {
  const t = words(lang), portal = import.meta.env.VITE_SITE_MODE !== "production" || portalUrl !== "";
  return (
    <>
      <div className="wrap page-top"><h1>{t("Contact", "Kontakt")}</h1><p className="lead">{t("Three ways, depending on what you need.", "Drei Wege, je nach Anliegen.")}</p></div>
      <section className="band ways"><div className="wrap three">
        <div><h2>{t("A demo", "Eine Demo")}</h2><p>{t("You want to see MedicalVox.", "Sie möchten MedicalVox sehen.")}</p><p><a href={link("demo", lang)}>{t("Book a demo", "Demo vereinbaren")}</a></p></div>
        <div><h2>{t("A question", "Eine Frage")}</h2><p>{t("Partners, press or anything else.", "Partnerschaft, Presse oder alles andere.")}</p><p><a href="#write">{t("Write to us", "Schreiben Sie uns")}</a></p></div>
        <div><h2>{t("Help for customers", "Hilfe für Kunden")}</h2><p>{COMPANY.supportEmail}</p>{portal && <p><a href={link("portal", lang)}>{t("Portal", "Portal")}</a></p>}</div>
      </div></section>
      <div className="wrap form-page" id="write"><div><h2>{t("Write to us", "Schreiben Sie uns")}</h2><Island name="contact" lang={lang} /></div>
        <aside><h2>{t("Address", "Anschrift")}</h2><address><p>{COMPANY.name}</p><p>{COMPANY.address}</p><p>{COMPANY.contactEmail}</p><p>{COMPANY.phone}</p></address>
          <h2>{t("Report a security problem", "Ein Sicherheitsproblem melden")}</h2><p>{t("Please write to us directly, and do not include patient data:", "Bitte schreiben Sie uns direkt, ohne Patientendaten:")} {COMPANY.securityEmail}</p></aside></div>
    </>
  );
}

function Portal({ lang, portalUrl }: BodyProps) {
  const t = words(lang), address = portalUrl && new URL(portalUrl);
  if (address) address.searchParams.set("lang", lang);
  return (
    <>
      <Top lang={lang} title="o-title"><p className="callout"><Say id="o-not" lang={lang} /></p><p className="lead"><Say id="o-who" lang={lang} /></p>
        <p>{address ? <a className="button" href={address.href}>{t("Go to the portal", "Zum Portal")}</a> : <span className="planned">{t("In development", "In Entwicklung")}</span>}</p></Top>
      <section className="band"><div className="wrap two"><h2>{t("What you can do there", "Was Sie dort tun können")}</h2><List lang={lang} ids={["o-1", "o-2", "o-3", "o-4"]} /></div></section>
      <section><div className="wrap two"><h2>{t("What is never there", "Was dort nie ist")}</h2><List lang={lang} ids={["o-never", "o-free"]} /></div></section>
    </>
  );
}

function About({ lang }: BodyProps) {
  const t = words(lang);
  return (
    <>
      <Top lang={lang} title="a-title" />
      <section className="band"><div className="wrap prose"><p className="lead"><Say id="a-1" lang={lang} /></p><p><Say id="a-2" lang={lang} /></p><p><Say id="a-3" lang={lang} /></p></div></section>
      <section><div className="wrap two"><h2>{t("Who we are", "Wer wir sind")}</h2><div className="prose"><p>{COMPANY.name}</p><p>[OWNER: team names, roles, photos and each person’s consent]</p></div></div></section>
      <Next lang={lang} topic="clinicians" />
    </>
  );
}

const Draft = ({ lang }: L) => import.meta.env.VITE_SITE_MODE === "production" ? null : <p className="callout" data-draft="">{words(lang)("Draft, not legally reviewed.", "Entwurf, nicht rechtlich geprüft.")}</p>;
function Legal({ lang, title, parts }: L & { title: string; parts: [string, ReactNode][] }) {
  return <div className="wrap legal"><h1>{title}</h1><Draft lang={lang} />{parts.map(([h, x]) => <section key={h}><h2>{h}</h2><div>{x}</div></section>)}</div>;
}
function Notice({ lang }: BodyProps) {
  const t = words(lang);
  return <Legal lang={lang} title={t("Legal notice", "Impressum")} parts={[
    [t("Provider (§ 5 DDG)", "Angaben gemäß § 5 DDG"), <><p>{COMPANY.name}</p><p>{COMPANY.address}</p></>],
    [t("Represented by", "Vertreten durch"), <p>{COMPANY.represented}</p>],
    [t("Contact", "Kontakt"), <><p>{COMPANY.contactEmail}</p><p>{COMPANY.phone}</p></>],
    [t("Register entry", "Registereintrag"), <p>{COMPANY.register}</p>],
    [t("VAT or business ID", "Umsatzsteuer- oder Wirtschafts-Identifikationsnummer"), <p>{COMPANY.vat}</p>],
    [t("Representative in the EU", "Vertretung in der EU"), <p>{COMPANY.euRepresentative}</p>],
  ]} />;
}
function Privacy({ lang }: BodyProps) {
  const t = words(lang);
  return <Legal lang={lang} title={t("Privacy notice", "Datenschutz")} parts={[
    [t("Who is responsible", "Verantwortlich"), <><p>{COMPANY.name}, {COMPANY.address}, {COMPANY.contactEmail}</p><p>[OWNER: data protection officer, if there is one]</p></>],
    [t("This website in short", "Diese Website in Kürze"), <p>{t("It sets no cookies, stores nothing in your browser, uses no analytics and loads nothing from other providers.", "Sie setzt keine Cookies, speichert nichts in Ihrem Browser, nutzt keine Analysedienste und lädt nichts von anderen Anbietern.")}</p>],
    [t("When you open a page", "Wenn Sie eine Seite öffnen"), <><p>{t("Your browser sends its IP address to our server, as it does on every website. Our program does not write a log of visits.", "Ihr Browser überträgt wie auf jeder Website seine IP-Adresse an unseren Server. Unser Programm führt kein Protokoll der Aufrufe.")}</p><p>{t("The website runs at:", "Die Website läuft bei:")} {COMPANY.host}. [OWNER: which logs the host keeps, and how long]</p></>],
    [t("When you send a form", "Wenn Sie ein Formular senden"), <><p>{t("What you type is sent to us as an email and is not stored on this website. We use it to answer you. To hold back spam, the program keeps your IP address in memory for up to ten minutes.", "Ihre Angaben gehen als E-Mail an uns und werden auf dieser Website nicht gespeichert. Wir nutzen sie, um Ihnen zu antworten. Zum Schutz vor Spam hält das Programm Ihre IP-Adresse bis zu zehn Minuten im Arbeitsspeicher.")}</p><p>{t("Our email provider:", "Unser E-Mail-Anbieter:")} {COMPANY.mailProvider}. [OWNER: legal basis and how long requests are kept, worded by a lawyer]</p></>],
    [t("Your rights", "Ihre Rechte"), <p>[OWNER: rights and supervisory authority, worded by a lawyer]</p>],
    [t("The portal", "Das Portal"), <p>{t("The MedicalVox portal is a separate application with a privacy notice of its own.", "Das MedicalVox Portal ist eine eigene Anwendung mit eigenen Datenschutzhinweisen.")}</p>],
  ]} />;
}
function Accessibility({ lang }: BodyProps) {
  const t = words(lang);
  return <Legal lang={lang} title={t("Accessibility", "Barrierefreiheit")} parts={[
    [t("What we aim for", "Unser Ziel"), <p>{t("This website is built to follow the Web Content Accessibility Guidelines (WCAG) 2.2, level AA.", "Diese Website ist nach den Richtlinien für barrierefreie Webinhalte (WCAG) 2.2, Stufe AA, gebaut.")}</p>],
    [t("What we checked", "Was wir geprüft haben"), <p>{t("On 27 December 2026 we checked every page with automatic tests: on small and large screens, with the keyboard, with reduced motion and without JavaScript.", "Am 27. Dezember 2026 haben wir jede Seite automatisch geprüft: auf kleinen und großen Bildschirmen, mit der Tastatur, mit reduzierter Bewegung und ohne JavaScript.")}</p>],
    [t("What is still open", "Was noch offen ist"), <p>{t("No person who uses a screen reader has tested the website yet, and there has been no independent assessment.", "Noch hat niemand mit Screenreader die Website geprüft, und eine unabhängige Bewertung steht aus.")}</p>],
    [t("Something does not work for you?", "Etwas funktioniert für Sie nicht?"), <p>{t("Please tell us:", "Bitte sagen Sie es uns:")} {COMPANY.contactEmail}</p>],
  ]} />;
}

export const BODIES: Record<string, ComponentType<BodyProps>> = {
  product: Product, integration: Integration, "patient-data": PatientData, testing: Testing, partners: Partners, demo: Demo, contact: Contact, portal: Portal, about: About,
  "legal-notice": Notice, privacy: Privacy, accessibility: Accessibility,
};
