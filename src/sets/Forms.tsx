import { useEffect, useRef, useState, type FormEvent } from "react";
import { COMPANY } from "../content/company";
import { FORM } from "../content/form-words";
import type { Lang } from "../content/lang";

interface Field { name: string; label: string; type?: "email" | "area" | "topic"; complete?: string; max: number; optional?: true }
type Result = "idle" | "sending" | "sent" | "failed" | "invalid" | "busy" | "early";

/** Works without script as a normal form: the server then sends the visitor back to #sent or #failed. */
function Form({ lang, name, fields }: { lang: Lang; name: "demo" | "contact"; fields: Field[] }) {
  const ui = FORM[lang], form = useRef<HTMLFormElement>(null), note = useRef<HTMLDivElement>(null), began = useRef(0);
  const [result, setResult] = useState<Result>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [live, setLive] = useState(false);

  useEffect(() => {
    began.current = Date.now(); setLive(true);
    const asked = new URLSearchParams(location.search), subject = form.current?.elements.namedItem("subject");
    if (asked.get("about") === "partners" && subject instanceof HTMLInputElement && !subject.value) subject.value = ui.partners;
    const topic = asked.get("topic") ?? "", choice = form.current?.elements.namedItem("topic");
    if (choice instanceof HTMLSelectElement && [...choice.options].some(o => o.value === topic)) choice.value = topic;
  }, []);
  useEffect(() => {
    if (result === "invalid") form.current?.querySelector<HTMLElement>("[aria-invalid]")?.focus();
    else if (result !== "idle" && result !== "sending") note.current?.focus();
  }, [result, errors]);

  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (result === "sending") return;
    const values = { ...Object.fromEntries(new FormData(event.currentTarget)), elapsed: Date.now() - began.current };
    setErrors({}); setResult("sending");
    try {
      const answer = await fetch(`/api/${name}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values), signal: AbortSignal.timeout(25_000) });
      const body = await answer.json() as { result: Result; errors?: Record<string, string> };
      setErrors(body.errors ?? {}); setResult(body.result);
    } catch { setResult("failed"); }
  };

  if (result === "sent") return <div className="form-note" ref={note} tabIndex={-1}><h2>{ui.sentTitle}</h2><p>{ui.sentText}</p></div>;
  const trouble = { failed: [ui.failedTitle, ui.failedText, true], busy: [ui.failedTitle, ui.busy, true], early: [ui.failedTitle, ui.early, false], invalid: [ui.invalidTitle, "", false] } as const;
  const shown = result === "idle" || result === "sending" ? null : trouble[result];
  return (
    <>
      {!live && <>
        <div className="form-note form-target" id="sent"><h2>{ui.sentTitle}</h2><p>{ui.sentText}</p></div>
        <div className="form-note form-target" data-bad="" id="failed"><h2>{ui.failedTitle}</h2><p>{ui.plainFailed} {COMPANY.contactEmail}</p></div>
      </>}
      <form ref={form} className="form" method="post" action={`/api/${name}`} noValidate={live} onSubmit={send}>
        <p className="form-privacy">{ui.privacy}</p>
        <p className="aside">{ui.required}</p>
        <input type="hidden" name="lang" value={lang} />
        <div className="trap" aria-hidden="true"><label>{ui.trap}<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
        {fields.map(f => {
          const error = errors[f.name], id = `${name}-${f.name}`;
          const common = { id, name: f.name, required: !f.optional, "aria-invalid": error ? true : undefined, "aria-describedby": error ? `${id}-error` : undefined };
          return (
            <div className="field" key={f.name}>
              <label htmlFor={id}>{f.label}{f.optional && <small> ({ui.optional})</small>}</label>
              {f.type === "area" ? <textarea {...common} rows={5} maxLength={f.max} />
                : f.type === "topic" ? <select {...common}>{Object.entries(ui.topics).map(([v, l]) => <option value={v} key={v}>{l}</option>)}</select>
                : <input {...common} type={f.type ?? "text"} autoComplete={f.complete} maxLength={f.max} />}
              {error && <p className="field-error" id={`${id}-error`}>{error === "missing" ? ui.missing : error === "long" ? ui.long : f.type === "email" ? ui.invalidEmail : ui.invalid}</p>}
            </div>
          );
        })}
        {shown && <div className="form-note" data-bad="" ref={note} tabIndex={-1} role="alert"><p><strong>{shown[0]}</strong> {shown[1]} {shown[2] && COMPANY.contactEmail}</p></div>}
        <button className="button" aria-disabled={result === "sending" || undefined}>{result === "sending" ? ui.sending : ui[name]}</button>
      </form>
    </>
  );
}

export function DemoForm({ lang }: { lang: Lang }) {
  const ui = FORM[lang];
  return <Form lang={lang} name="demo" fields={[
    { name: "name", label: ui.name, complete: "name", max: 120 }, { name: "email", label: ui.email, type: "email", complete: "email", max: 200 },
    { name: "organisation", label: ui.organisation, complete: "organization", max: 200 }, { name: "role", label: ui.role, complete: "organization-title", max: 120 },
    { name: "country", label: ui.country, complete: "country-name", max: 80 }, { name: "topic", label: ui.topic, type: "topic", max: 40, optional: true },
    { name: "message", label: ui.message, type: "area", max: 4000, optional: true }]} />;
}
export function ContactForm({ lang }: { lang: Lang }) {
  const ui = FORM[lang];
  return <Form lang={lang} name="contact" fields={[
    { name: "name", label: ui.name, complete: "name", max: 120 }, { name: "email", label: ui.mail, type: "email", complete: "email", max: 200 },
    { name: "subject", label: ui.subject, max: 160 }, { name: "message", label: ui.message, type: "area", max: 4000 }]} />;
}
