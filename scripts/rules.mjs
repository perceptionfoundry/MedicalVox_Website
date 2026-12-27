import { readFileSync } from "node:fs";
/** The forbidden patterns, read from the specification so that there is one list. */
export const patterns = () => {
  const spec = readFileSync(new URL("../docs/SPEC.md", import.meta.url), "utf8");
  return JSON.parse(spec.match(/```json\n(\[[\s\S]*?\])\n```/)[1]).map(p => new RegExp(p, "i"));
};
const decode = s => s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
/** Text a reader or a search engine sees, split into the exempted cells and the rest. */
export function texts(html) {
  const exempt = [];
  const rest = html.replace(/<(\w+)[^>]*data-claim-exempt="([^"]*)"[^>]*>([\s\S]*?)<\/\1>/g, (_, _t, reason, inner) => { exempt.push(`${reason}: ${decode(inner.replace(/<[^>]+>/g, " ")).trim()}`); return " "; });
  const attributes = [...rest.matchAll(/\s(?:content|alt|aria-label|title|placeholder)="([^"]*)"/g)].map(m => m[1]);
  const data = [...rest.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => m[1]);
  const body = rest.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<\/?(?:span|a|b|strong|em|q|time)\b[^>]*>/g, "").replace(/<[^>]+>/g, "\n");
  return { exempt, seen: [body, ...attributes, ...data].map(decode).join("\n").replace(/[ \t\u00a0]+/g, " ") };
}
export const hits = (html, list = patterns()) => { const { seen } = texts(html); return list.flatMap(r => { const m = seen.match(r); return m ? [m[0]] : []; }); };
