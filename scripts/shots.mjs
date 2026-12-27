// Full-page pictures into review/. The server must run. SHOTS=home limits the pages.
import { mkdir } from "node:fs/promises";
import { chromium } from "@playwright/test";
import { PAGES } from "../.build/render.mjs";
await mkdir("review", { recursive: true });
const browser = await chromium.launch(), only = process.env.SHOTS?.split(",");
const jobs = PAGES.filter(p => !only || only.includes(p.id)).flatMap(p => ["en", "de"].flatMap(lang => [390, 768, 1440, 1920].map(width => ({ p, lang, width }))));
await Promise.all([0, 1, 2, 3].map(async () => {
  for (let job; (job = jobs.shift());) {
    const page = await browser.newPage({ viewport: { width: job.width, height: job.width < 700 ? 844 : 900 }, reducedMotion: "reduce" });
    await page.goto(`${process.env.SITE ?? "http://127.0.0.1:4320"}${job.p.path[job.lang]}`);
    await page.waitForTimeout(1600);
    await page.screenshot({ path: `review/${job.p.id}-${job.lang}-${job.width}.png`, fullPage: true });
    await page.close();
  }
}));
await browser.close();
