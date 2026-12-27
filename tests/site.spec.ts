import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { brotliCompressSync } from "node:zlib";
import { PAGES } from "../.build/render.mjs";

const LANGS = ["en", "de"] as const;
type Entry = { id: string; path: Record<string, string> };
const all = (PAGES as Entry[]).flatMap(p => LANGS.map(lang => ({ id: p.id, lang, path: p.path[lang] as string })));
const overflow = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

for (const { id, lang, path } of all) {
  test(`${id} ${lang}: accessible, no scrolling sideways, no tracking`, async ({ page, context }) => {
    const foreign: string[] = [], errors: string[] = [];
    page.on("request", r => { if (new URL(r.url()).origin !== "http://127.0.0.1:4321") foreign.push(r.url()); });
    page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
    page.on("pageerror", e => errors.push(String(e)));
    for (const width of [320, 390, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      if (width === 320) expect((await page.goto(path))?.status()).toBe(200);
      expect(await overflow(page), `at ${width}px`).toBeLessThanOrEqual(0);
      if (width === 390 || width === 1440) {
        const found = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
        expect(found.violations.map(v => `${v.id}: ${v.nodes[0]?.html}`), `at ${width}px`).toEqual([]);
      }
    }
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    expect(await context.cookies()).toEqual([]);
    expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
    expect(await page.locator('input[type="password"]').count()).toBe(0);
    expect(foreign).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test("the hero works with the keyboard and says what it shows", async ({ page, browserName }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/en/");
  const line = page.getByRole("button", { name: "Lungs clear on both sides." });
  const path = page.locator(".trace-thread path").first();
  const before = await path.getAttribute("d");
  await page.getByRole("button", { name: "No chest pain.", exact: true }).focus();
  await page.keyboard.press(browserName === "webkit" ? "Alt+Tab" : "Tab"); // Safari reaches buttons with the Option key
  await expect(line).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(line).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("[aria-live]")).toHaveText("Lungs clear on both sides. From: Doctor, 01:26: “Your lungs sound clear on both sides.”");
  await expect(page.locator("li[data-on]")).toHaveCount(1);
  await expect.poll(() => path.getAttribute("d")).not.toBe(before);
});

test("the summary fans out to four spoken lines, and small talk to none", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/de/");
  await page.getByRole("button", { name: /^Seit drei Tagen Husten/ }).click();
  await expect(page.locator("li[data-on]")).toHaveCount(4);
  await expect.poll(async () => new Set(await page.locator(".trace-thread path").evaluateAll(p => p.map(x => x.getAttribute("d")))).size).toBe(4);
  for (const name of await page.locator("button[data-line]").all()) { await name.click(); await expect(page.locator("li[data-small-talk][data-on]")).toHaveCount(0); }
});

test("with reduced motion the thread is in place at once", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/en/");
  await expect(page.locator(".trace-thread")).not.toHaveAttribute("data-off");
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
});

test("the thread runs through no text", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const lang of LANGS) for (const width of [900, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`/${lang}/`);
    for (const line of await page.locator("button[data-line]").all()) {
      await line.click();
      const crossed = await page.evaluate(() => {
        const boxes = [...document.querySelectorAll(".trace q, .trace .who, .trace .aside, .trace h2, .trace h3, .trace button, .trace .empty")].flatMap(el => {
          const range = document.createRange(); range.selectNodeContents(el);
          return [...range.getClientRects()].map(r => ({ text: el.textContent, l: r.left, r: r.right, t: r.top + r.height * .2, b: r.bottom - r.height * .12 }));
        });
        const zero = (document.querySelector(".trace-thread") as SVGElement).getBoundingClientRect();
        return [...document.querySelectorAll<SVGPathElement>(".trace-thread path")].flatMap(p => {
          const length = p.getTotalLength();
          return Array.from({ length: 200 }, (_, i) => p.getPointAtLength(length * i / 199)).flatMap(q => boxes.filter(b => q.x + zero.left > b.l && q.x + zero.left < b.r && q.y + zero.top > b.t && q.y + zero.top < b.b).map(b => b.text));
        });
      });
      expect([...new Set(crossed)], `${lang} ${width}`).toEqual([]);
    }
  }
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("everything can be read", async ({ page }) => {
    await page.goto("/de/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Unterschreiben Sie, was sich belegen lässt.");
    await expect(page.getByRole("button", { name: "Lunge beidseits frei." })).toBeVisible();
    await expect(page.getByText("Nein, keine Brustschmerzen.").first()).toBeAttached();
  });
});

test("the server: language, security headers, missing pages", async ({ request, page }) => {
  for (const [accept, to] of [["de-DE,de;q=0.9,en;q=0.8", "/de/"], ["fr,en;q=0.5,de;q=0.4", "/en/"], ["fr", "/en/"]] as const) {
    const answer = await request.get("/", { headers: { "accept-language": accept }, maxRedirects: 0 });
    expect([answer.status(), answer.headers()["location"]]).toEqual([302, to]);
  }
  const headers = (await request.get("/en/")).headers();
  expect(headers["content-security-policy"]).not.toContain("unsafe");
  for (const name of ["strict-transport-security", "x-content-type-options", "referrer-policy", "permissions-policy"]) expect(headers[name]).toBeTruthy();
  for (const path of ["/de/gibt-es-nicht", "/en/%2e%2e/%2e%2e/package.json", "/..%2fpackage.json"]) expect((await request.get(path)).status()).toBe(404);
  await page.goto("/de/gibt-es-nicht");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Diese Seite gibt es nicht.");
});

test("the language switch keeps the page, and the phone menu opens", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/en/patient-data");
  await page.getByRole("link", { name: "Deutsch" }).click();
  await expect(page).toHaveURL(/\/de\/patientendaten$/);
  await page.locator("summary").click();
  await expect(page.getByRole("navigation", { name: "Menü" }).getByRole("link", { name: "Integration" })).toBeVisible();
});

test("the home page stays small and still", async ({ page, request }) => {
  const scripts: string[] = [];
  page.on("request", r => { if (r.resourceType() === "script" || new URL(r.url()).pathname.endsWith(".js")) scripts.push(r.url()); });
  await page.goto("/en/", { waitUntil: "networkidle" });
  expect(scripts.length).toBeGreaterThan(0);
  let size = 0;
  for (const src of new Set(scripts)) size += brotliCompressSync(await (await request.get(src)).body()).length;
  expect(size).toBeLessThanOrEqual(60 * 1024);
  const shift = await page.evaluate(() => new Promise<number>(done => { let sum = 0; new PerformanceObserver(l => { for (const e of l.getEntries()) sum += (e as unknown as { value: number }).value; }).observe({ type: "layout-shift", buffered: true }); setTimeout(() => done(sum), 1200); }));
  expect(shift).toBeLessThanOrEqual(0.05);
});

test("there is no dark mode, also on a device set to dark", async ({ page }) => {
  const look = () => page.evaluate(() => [...document.querySelectorAll("body, .top, .trace-said, .sheet, h1, .bottom")].map(el => { const s = getComputedStyle(el); return `${s.color} ${s.backgroundColor}`; }));
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/en/");
  const light = await look();
  await page.emulateMedia({ colorScheme: "dark" });
  await page.reload();
  expect(await look()).toEqual(light);
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).colorScheme)).toMatch(/only/);
});

const live = async (page: Page, name: string) => { const place = page.locator(`[data-island="${name}"]`); await place.scrollIntoViewIfNeeded(); await expect(place).toHaveAttribute("data-live", ""); return place; };

test("signing needs a decision about the highlighted word first", async ({ page }) => {
  await page.goto("/en/");
  const piece = await live(page, "signature");
  const sign = piece.getByRole("button", { name: "Sign as Dr Weber" });
  await sign.click({ force: true });
  await expect(piece.locator("[data-signed]")).toHaveCount(0);
  await expect(piece.locator("mark")).toHaveText("Auscultation:");
  await piece.getByRole("button", { name: "Use the spoken words" }).press("Enter");
  await expect(piece.locator("mark")).toHaveCount(0);
  await expect(piece.locator(".signing-text")).toHaveText("Lungs clear on both sides.");
  await expect(sign).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(piece.getByRole("status")).toHaveText("Signed by a doctor. Drafted with AI.");
  await expect(piece.locator(".signing-log li")).toHaveText(["AI draft written", "Dr Weber changed the wording", "Dr Weber signed the note"]);
  await piece.getByRole("button", { name: "Start again" }).click();
  await expect(piece.locator("mark")).toHaveCount(1);
});

test("cutting the network and the hospital system loses nothing", async ({ page }) => {
  await page.goto("/de/");
  const piece = await live(page, "cut");
  const network = piece.getByRole("switch", { name: "Netzwerk" }), system = piece.getByRole("switch", { name: "Krankenhaussystem" });
  const bars = (i: number) => piece.locator(".cut-bars").nth(i).locator("[data-on]").count();
  const before = await bars(0);
  await network.press("Space");
  await expect(network).toHaveAttribute("aria-checked", "false");
  await expect.poll(() => bars(0)).toBeGreaterThan(before + 3);
  expect(await bars(1)).toBe(before);
  await expect(piece.getByRole("status")).toContainText("Nimmt weiter auf.");
  await network.press("Space");
  await expect.poll(async () => (await bars(1)) - (await bars(0))).toBe(0);
  await system.click();
  await expect(piece.locator("[data-waiting]")).toHaveCount(1);
  await system.click();
  await expect(piece.locator(".cut-note")).toHaveText(["Unterschriebene DokumentationAbgelegt, genau einmal."]);
});

test("the spoken lines are filed while scrolling, small talk is not", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/en/");
  const piece = await live(page, "filing");
  const seen = () => piece.locator("[data-to], [data-summary]").evaluateAll(l => l.map(e => Number(getComputedStyle(e).opacity)));
  const at = (part: number) => page.evaluate(p => { const box = document.querySelector(".filing") as HTMLElement, stage = box.firstElementChild as HTMLElement; scrollTo(0, box.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(stage).top) + (box.offsetHeight - stage.offsetHeight) * p); }, part);
  await at(0); await expect.poll(seen).toEqual([0, 0, 0, 0, 0]);
  await at(0.5); await expect.poll(async () => (await seen()).filter(v => v === 1).length).toBe(2);
  await at(1); await expect.poll(seen).toEqual([1, 1, 1, 1, 1]);
  await expect(piece.locator("[data-fly]")).toHaveCount(4);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await at(0); await expect.poll(seen).toEqual([1, 1, 1, 1, 1]);
});

for (const js of [true, false]) test.describe(js ? "languages" : "languages without JavaScript", () => {
  test.use({ javaScriptEnabled: js });
  test("only German speech has a German record", async ({ page }) => {
    for (const site of LANGS) {
      await page.goto(`/${site}/`);
      for (const spoken of ["ar", "ur", "de"]) {
        await page.locator(`.no input[value="${spoken}"]`).check();
        const pair = page.locator(".no-pair:visible");
        await expect(pair).toHaveCount(1);
        await expect(pair.locator(`.no-spoken [lang="${spoken}"] mark`)).toBeVisible();
        await expect(pair.locator(".no-record .no-words")).toHaveAttribute("lang", spoken === "de" ? "de" : "en");
        await expect(pair.locator(".no-record .no-words")).toHaveText(spoken === "de" ? "Keine Brustschmerzen" : "No chest pain");
      }
    }
  });
});

test("the number of reasons in the headline is the number shown", async ({ page }) => {
  await page.goto("/en/");
  await expect(page.locator(".why h2")).toHaveText("Six reasons hospitals can check for themselves.");
  await expect(page.locator(".why ol > li")).toHaveCount(6);
});

test("a click that comes before a piece has loaded is not lost", async ({ page }) => {
  let release = () => {};
  const held = new Promise<void>(done => { release = done; });
  await page.route(/\/assets\/Signature-/, async route => { await held; await route.continue(); });
  await page.goto("/en/");
  const piece = page.locator('[data-island="signature"]');
  await piece.scrollIntoViewIfNeeded();
  const asked = page.waitForRequest(/\/assets\/Signature-/).catch(() => null);
  await Promise.race([asked, page.waitForTimeout(500)]);
  await piece.getByRole("button", { name: "Accept the wording" }).click();
  await expect(piece).not.toHaveAttribute("data-live");
  release();
  await expect(piece.locator(".signing-log li")).toHaveText(["AI draft written", "Dr Weber accepted the wording"]);
});

test("the thread carries the spoken words into the record, beneath the words", async ({ page }) => {
  const settled = () => page.evaluate(async () => { await Promise.all([...document.querySelectorAll(".no-stage *")].flatMap(e => e.getAnimations()).map(a => a.finished)); });
  for (const width of [1440, 1000, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/en/");
    await expect(page.locator(".no-stage")).toHaveAttribute("data-wait", "");
    await page.locator(".no-stage").scrollIntoViewIfNeeded(); await page.locator(".no-stage").evaluate(e => e.scrollIntoView({ block: "center" }));
    await expect(page.locator(".no-stage")).not.toHaveAttribute("data-wait");
    for (const spoken of ["ur", "ar", "de"]) {
      await page.locator(`.no input[value="${spoken}"]`).check();
      const pair = page.locator(".no-pair:visible");
      expect(await pair.locator(".no-record .no-words").evaluate(e => e.getAnimations().length), "it plays").toBe(1);
      await settled();
      const at = await pair.evaluate(e => {
        const box = (s: string) => (e.querySelector(s) as Element).getBoundingClientRect(), t = box(".no-thread");
        const text = [...e.querySelectorAll("p")].map(p => { const r = document.createRange(); r.selectNodeContents(p); return r.getBoundingClientRect(); });
        return { hits: text.filter(r => r.left < t.right && r.right > t.left && r.top < t.bottom && r.bottom > t.top).length, size: Math.max(t.width, t.height), from: box(".no-spoken"), to: box(".no-record"), t };
      });
      expect(at.hits, `${width} ${spoken}`).toBe(0);
      expect(at.size, `${width} ${spoken}`).toBeGreaterThan(30);
      expect(at.t.top).toBeLessThan(at.from.bottom); expect(at.t.right).toBeGreaterThan(at.to.left); expect(at.t.bottom).toBeGreaterThan(at.to.top);
    }
  }
  await page.emulateMedia({ reducedMotion: "reduce" }); await page.locator('.no input[value="ar"]').check();
  expect(await page.locator(".no-pair:visible .no-record .no-words").evaluate(e => e.getAnimations().length), "still with reduced motion").toBe(0);
});

for (const js of [true, false]) test.describe(js ? "documents" : "documents without JavaScript", () => {
  test.use({ javaScriptEnabled: js });
  test("each document takes only its lines from the note, and says what the doctor enters", async ({ page }) => {
    const expected = { referral: [4, 3], gp: [4, 2], sick: [0, 3], patient: [2, 1] } as const;
    for (const site of LANGS) {
      await page.goto(`/${site}/`);
      for (const [id, [lines, open]] of Object.entries(expected)) {
        await page.locator(`.docs input[value="${id}"]`).check();
        const pair = page.locator(".docs-pair:visible");
        await expect(pair).toHaveCount(1);
        await expect(pair.locator(".docs-open")).toHaveCount(open);
        const marked = await pair.locator(".docs-note mark").allTextContents(), written = await pair.locator(".docs-paper dd:not(.docs-open)").allTextContents();
        expect(marked).toHaveLength(lines); expect(written).toEqual(marked);
        for (const [design, name] of [["paper", "Klinikum Beispielstadt"], ["logo", "Praxisklinik am Musterberg"]] as const) {
          await page.locator(`.docs input[value="${design}"]`).check();
          await expect(pair.locator(".docs-head:visible")).toHaveCount(1); await expect(pair.locator(".docs-head:visible")).toContainText(name);
          await expect(pair.locator(".docs-foot:visible")).toHaveCount(1);
          expect(await pair.locator(".docs-paper dd:not(.docs-open)").allTextContents(), "the design changes no word").toEqual(marked);
        }
        await expect(page.locator(".docs")).not.toContainText(site === "de" ? "In Entwicklung" : "In development");
      }
      await page.locator('.docs input[value="sick"]').check();
      await expect(page.locator(".docs-pair:visible")).toContainText("eAU");
    }
  });
});

test("the documents play once they are seen, and at once with reduced motion", async ({ page }) => {
  await page.goto("/en/");
  const stage = page.locator(".docs-stage"), playing = () => page.locator(".docs-pair:visible .docs-paper dd").first().evaluate(e => e.getAnimations().length);
  await expect(stage).toHaveAttribute("data-wait", "");
  await stage.evaluate(e => e.scrollIntoView({ block: "center" })); await expect(stage).not.toHaveAttribute("data-wait");
  await page.locator('.docs input[value="gp"]').check(); expect(await playing()).toBe(1);
  await page.emulateMedia({ reducedMotion: "reduce" }); await page.locator('.docs input[value="patient"]').check(); expect(await playing()).toBe(0);
});
