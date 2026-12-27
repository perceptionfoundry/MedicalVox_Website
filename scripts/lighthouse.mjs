// Speed and quality on a mid-range phone profile, against the limits of docs/SPEC.md. The site must be built.
import { existsSync, globSync } from "node:fs";
import { resolve } from "node:path";
import { launch } from "chrome-launcher";
import { chromium } from "@playwright/test";
import lighthouse from "lighthouse";
import { server } from "../server/index.mjs";
const pages = process.argv.slice(2).length ? process.argv.slice(2) : ["en/", "de/", "en/integration", "de/patientendaten"];
await new Promise(done => server.listen(4322, "127.0.0.1", done));
const cache = resolve(chromium.executablePath().split("ms-playwright")[0], "ms-playwright");
const chromePath = [chromium.executablePath(), ...globSync(`${cache}/chromium_headless_shell-*/*/{chrome-headless-shell,headless_shell}`)].find(existsSync);
const chrome = await launch({ chromePath, chromeFlags: ["--headless=new", "--no-sandbox"] });
let bad = 0;
for (const path of pages) {
  const { lhr } = await lighthouse(`http://127.0.0.1:4322/${path}`, { port: chrome.port, logLevel: "error" });
  const score = id => Math.round(lhr.categories[id].score * 100), value = id => lhr.audits[id].numericValue;
  // A test build tells search engines to stay away; everything else in SEO has to be right.
  const seo = lhr.categories.seo.auditRefs.filter(r => r.weight && r.id !== "is-crawlable" && lhr.audits[r.id].score === 0).map(r => r.id);
  const failed = ["accessibility", "best-practices"].flatMap(c => lhr.categories[c].auditRefs.filter(r => r.weight && lhr.audits[r.id].score !== null && lhr.audits[r.id].score < 1).map(r => r.id));
  const lcp = value("largest-contentful-paint"), cls = value("cumulative-layout-shift"), tbt = value("total-blocking-time");
  const ok = score("performance") >= 95 && score("accessibility") === 100 && score("best-practices") === 100 && !seo.length && lcp <= 2000 && cls <= 0.05;
  if (!ok) bad++;
  console.log(`${ok ? "ok  " : "FAIL"} /${path}  speed ${score("performance")}  accessibility ${score("accessibility")}  practice ${score("best-practices")}  LCP ${(lcp / 1000).toFixed(2)} s  CLS ${cls.toFixed(3)}  blocked ${Math.round(tbt)} ms  ${[...seo, ...failed].join(", ")}`);
}
chrome.kill(); server.close(); server.closeAllConnections();
process.exit(bad ? 1 : 0);
