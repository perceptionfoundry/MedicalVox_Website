// Reads the built pages: forbidden claims, languages, links, both languages complete.
import { existsSync, globSync, readFileSync } from "node:fs";
import { hits, patterns, texts } from "./rules.mjs";

const production = process.env.SITE_MODE === "production";
const files = globSync("dist/**/*.html"), list = patterns(), bad = [];
const say = (file, what) => bad.push(`${file}: ${what}`);
for (const [text, wanted] of [["<p>MedicalVox is <b>GDPR</b> compliant</p>", 1], ['<img alt="ISiK-zertifiziert">', 1], ['<td data-claim-exempt="open">Not clinically validated</td>', 0]])
  if (hits(text, list).length !== wanted && !(wanted && hits(text, list).length)) say("the check itself", text);

for (const file of files) {
  const html = readFileSync(file, "utf8"), { exempt, seen } = texts(html);
  for (const hit of hits(html, list)) say(file, `forbidden: "${hit}"`);
  for (const cell of exempt) console.log(`exempt  ${file}: ${cell}`);
  if (/[\u0600-\u06ff\u0900-\u097f]/.test(seen) && /Keine Brustschmerzen/.test(seen) && !/data-german-pair/.test(html)) say(file, "a German record beside Arabic, Urdu or Hindi speech");
  if (production && /\[OWNER|Draft, not legally reviewed|Entwurf, nicht rechtlich geprüft/.test(html)) say(file, "still has open owner text");
  if (/<style|\sstyle="|\son\w+="/.test(html)) say(file, "inline style or script, which the security policy blocks");
  for (const [, image] of html.matchAll(/og:image" content="https?:\/\/[^/"]+([^"]+)"/g)) if (!existsSync(`dist${image}`)) say(file, `missing picture ${image}, run npm run og`);
  if ((html.match(/<h1/g) ?? []).length !== 1) say(file, "needs exactly one h1");
  for (const [, target] of html.matchAll(/\s(?:href|src)="(\/[^"#?]*)/g)) {
    const path = target.endsWith("/") ? `${target}index.html` : /\.\w+$/.test(target) ? target : `${target}.html`;
    if (!existsSync(`dist${path}`)) say(file, `dead link ${target}`);
  }
}
const count = lang => files.filter(f => f.startsWith(`dist/${lang}/`)).length;
if (count("en") !== count("de") || !count("en")) bad.push(`English has ${count("en")} pages, German ${count("de")}`);
if (production && !existsSync("dist/.well-known/security.txt")) bad.push("no security.txt: name the address in src/content/company.ts");
if (bad.length) { console.error([...new Set(bad)].join("\n")); process.exit(1); }
console.log(`checked ${files.length} pages against ${list.length} forbidden patterns: no findings`);
