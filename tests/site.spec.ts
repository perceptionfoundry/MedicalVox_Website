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

test("the hero works with the keyboard and says what it shows", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/en/");
  const line = page.getByRole("button", { name: "Lungs clear on both sides." });
  const path = page.locator(".trace-thread path").first();
  const before = await path.getAttribute("d");
  await page.getByRole("button", { name: "No chest pain.", exact: true }).focus();
  await page.keyboard.press("Tab");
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
    await expect(page.getByText("Lunge beidseits frei.")).toBeVisible();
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
  await page.goto("/en/");
  const scripts = await page.locator("script[src]").evaluateAll(s => s.map(x => x.getAttribute("src") as string));
  let size = 0;
  for (const src of scripts) size += brotliCompressSync(await (await request.get(src)).body()).length;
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
