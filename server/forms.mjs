// The two forms: check, limit, send by email. Nothing is stored and nothing that was typed is logged.
import nodemailer from "nodemailer";
import { z } from "zod";

const line = max => z.string().trim().min(1, "missing").max(max, "long").regex(/^[^\p{Cc}]*$/u, "invalid");
const text = z.string().trim().max(4000, "long").regex(/^[^\p{Cc}]*$/u, "invalid");
const typed = t => t.replace(/\r\n?/g, "\n").replace(/\t/g, " ");
const message = z.string().trim().max(4000, "long").transform(typed).refine(t => text.safeParse(t.replaceAll("\n", " ")).success, "invalid");
const email = line(200).pipe(z.email("invalid"));
const lang = z.enum(["en", "de"]).catch("en");
export const TOPICS = ["clinicians", "integration", "data-protection", "partners"];
const SCHEMAS = {
  demo: z.object({ lang, name: line(120), email, organisation: line(200), role: line(120), country: line(80), topic: z.enum(TOPICS).or(z.literal("")).catch(""), message: message.default("") }),
  contact: z.object({ lang, name: line(120), email, subject: line(160), message: message.refine(m => m !== "", "missing") }),
};

const WINDOW = 10 * 60_000, PER_ADDRESS = 5, IN_ALL = 60;
let recent = [];
/** Addresses are kept in memory only, for ten minutes. */
function tooMany(address) {
  const now = Date.now();
  recent = recent.filter(r => now - r.at < WINDOW);
  if (recent.length >= IN_ALL || recent.filter(r => r.address === address).length >= PER_ADDRESS) return true;
  recent.push({ address, at: now });
  return false;
}

let post;
function mailer() {
  if (post !== undefined) return post;
  const url = process.env.SMTP_URL;
  if (!url) return (post = null);
  const { hostname, protocol } = new URL(url);
  const local = ["127.0.0.1", "localhost", "[::1]"].includes(hostname);
  return (post = nodemailer.createTransport({ url, requireTLS: protocol === "smtp:" && !local, connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 12000, disableFileAccess: true, disableUrlAccess: true }));
}

/** @returns {Promise<{status: number, body: {result: string, errors?: Record<string, string>}}>} */
export async function submit(form, fields, address) {
  const answer = (status, result, errors) => ({ status, body: { result, ...(errors && { errors }) } });
  if (typeof fields !== "object" || fields === null) return answer(400, "failed");
  // A field no person sees. Whoever fills it in is told that all is well.
  if (fields.website) return answer(200, "sent");
  if (fields.elapsed !== undefined && !(Number(fields.elapsed) >= 3000)) return answer(422, "early");
  const checked = SCHEMAS[form].safeParse(fields);
  if (!checked.success) {
    const errors = {};
    for (const issue of checked.error.issues) errors[issue.path[0]] ??= issue.message === "long" ? "long" : !String(fields[issue.path[0]] ?? "").trim() ? "missing" : "invalid";
    return answer(422, "invalid", errors);
  }
  if (tooMany(address)) return answer(429, "busy");
  const to = form === "demo" ? process.env.DEMO_TO : process.env.CONTACT_TO, from = process.env.MAIL_FROM, transport = mailer();
  if (!transport || !to || !from) { console.error(`form ${form}: SMTP_URL, MAIL_FROM or the receiver is not set`); return answer(503, "failed"); }
  const { email: sender, name, subject, ...rest } = checked.data;
  const about = form === "demo" ? `Demo request${rest.topic ? ` (${rest.topic})` : ""}: ${rest.organisation}` : `Contact: ${subject}`;
  const body = [["name", name], ["email", sender], ...Object.entries(rest).filter(([k]) => k !== "message")].map(([k, v]) => `${k}: ${v || "-"}`).join("\n") + `\n\n${rest.message || "(no message)"}\n`;
  try {
    await transport.sendMail({ from, to, replyTo: { name, address: sender }, subject: about, text: body });
    return answer(200, "sent");
  } catch (error) {
    console.error(`form ${form}: sending failed (${error?.code ?? "unknown"}${error?.responseCode ? ` ${error.responseCode}` : ""})`);
    return answer(502, "failed");
  }
}
