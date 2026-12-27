// Draws the pictures for shared links into public/og/. Run it after changing a title, then build again.
import { mkdir, readFile } from "node:fs/promises";
import { chromium } from "@playwright/test";
import { PAGES } from "../.build/render.mjs";
await mkdir("public/og", { recursive: true });
const b64 = async f => (await readFile(f)).toString("base64");
const [logo, font, tokens] = await Promise.all([b64("brand/medicalvox-logo.png"), b64("node_modules/@fontsource-variable/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-normal.woff2"), readFile("src/styles/tokens.css", "utf8")]);
const browser = await chromium.launch(), page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const p of PAGES) for (const lang of ["en", "de"]) {
  await page.setContent(`<html lang="${lang}"><style>${tokens}
@font-face{font-family:A;src:url(data:font/woff2;base64,${font});font-weight:200 800}
body{margin:0;width:1200px;height:630px;position:relative;font-family:A;color:var(--ink);background:#fff;overflow:hidden}
img{position:absolute;left:72px;top:60px;width:297px}h1{position:absolute;left:72px;top:158px;width:1010px;margin:0;font-size:78px;line-height:1.04;letter-spacing:-.028em;font-weight:640;text-wrap:balance}
i{position:absolute;top:456px;height:174px}.a{left:0;width:560px;background:var(--voice-tint);border-radius:0 28px 0 0}.b{right:0;width:560px;background:var(--record-tint);border-radius:28px 0 0 0}
svg{position:absolute;inset:0}</style><img src="data:image/png;base64,${logo}"><h1></h1><i class="a"></i><i class="b"></i>
<svg width="1200" height="630"><defs><linearGradient id="g" gradientUnits="userSpaceOnUse" x1="72" x2="800"><stop stop-color="#08c4be"/><stop offset=".55" stop-color="#369bb3"/><stop offset="1" stop-color="#5d77aa"/></linearGradient></defs>
<path d="M72 580H570Q600 580 600 550V544Q600 514 630 514H780" fill="none" stroke="url(#g)" stroke-width="9" stroke-linecap="round"/><circle cx="800" cy="514" r="17" fill="#fff" stroke="#5d77aa" stroke-width="8"/><circle cx="800" cy="514" r="6.5" fill="#5d77aa"/></svg></html>`);
  await page.locator("h1").evaluate((h, text) => { h.textContent = text; }, p.title[lang]);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `public/og/${p.id}-${lang}.png` });
}
await browser.close();
