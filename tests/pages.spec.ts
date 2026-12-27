import { expect, test, type Page } from "@playwright/test";
import { randomUUID } from "node:crypto";
import { PAGES, figures, security, site } from "../.build/render.mjs";

const LANGS = ["en", "de"] as const;
const all = (PAGES as { id: string; path: Record<string, string> }[]).flatMap(p => LANGS.map(lang => ({ id: p.id, lang, path: p.path[lang] as string })));
const mails = async (word: string) => ((await (await fetch("http://127.0.0.1:4326")).json()) as string[]).filter(m => m.includes(mark(word)));
/** Every message comes from an address of its own, because the server allows five per address. */
const from = () => `2001:db8::${randomUUID().slice(0, 4)}:${randomUUID().slice(0, 4)}`;
/** Marks a message, so that the browsers running side by side do not count each other's. */
const mark = (word: string) => `${word}-${test.info().project.name}`;
test.beforeEach(async ({ context }) => { await context.setExtraHTTPHeaders({ "x-forwarded-for": from() }); });

async function open(page: Page, path: string, name: string) {
  await page.clock.install();
  await page.goto(path);
  await page.locator(`[data-island="${name}"]`).scrollIntoViewIfNeeded();
  await expect(page.locator(`[data-island="${name}"]`)).toHaveAttribute("data-live", "");
  await expect(page.locator("form")).toHaveAttribute("novalidate", "");
  await page.clock.fastForward(4000);
}
const fill = async (page: Page, values: Record<string, string>) => { for (const [k, v] of Object.entries(values)) await page.locator(`form [name="${k}"]`).fill(v); };
const DEMO = { name: "Mina Muster", email: "mina@hospital.test", organisation: "St Example", role: "IT", country: "Germany" };

test("a demo request arrives as one email", async ({ page }) => {
  await open(page, "/en/demo?topic=integration", "demo");
  await expect(page.locator("[name=topic]")).toHaveValue("integration");
  await fill(page, { ...DEMO, organisation: mark("St Example ALPHA"), message: "First line\nSecond line" });
  await page.getByRole("button", { name: "Request a demo" }).click();
  await expect(page.getByRole("heading", { name: "Thank you. Your message is on its way." })).toBeVisible();
  const [mail, ...more] = await mails("St Example ALPHA");
  expect(more).toEqual([]);
  expect(mail).toContain("To: demo@test.invalid");
  expect(mail).toContain("Reply-To: Mina Muster <mina@hospital.test>");
  expect(mail).toContain("Second line");
});

test("what is missing is marked, said and focused, and nothing is sent", async ({ page }) => {
  await open(page, "/de/kontakt", "contact");
  await fill(page, { name: mark("BETA"), email: "no-address", message: "Hallo" });
  await page.getByRole("button", { name: "Nachricht senden" }).click();
  await expect(page.getByRole("alert")).toContainText("Bitte prüfen Sie die markierten Felder.");
  await expect(page.locator("[name=email]")).toBeFocused();
  await expect(page.locator("[name=email]")).toHaveAccessibleDescription("Bitte geben Sie eine Adresse wie name@krankenhaus.de ein.");
  await expect(page.locator("[name=subject]")).toHaveAccessibleDescription("Bitte ausfüllen.");
  await expect(page.locator("[name=name]")).toHaveValue(mark("BETA"));
  expect(await mails("BETA")).toEqual([]);
});

test("if sending fails, the text stays and an address is shown", async ({ page }) => {
  await open(page, "/en/contact", "contact");
  await fill(page, { name: "Mina", email: "mina@hospital.test", subject: "REFUSE", message: "Please keep this" });
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByRole("alert")).toContainText("Your message could not be sent.");
  await expect(page.getByRole("alert")).toContainText("contact email");
  await expect(page.locator("[name=message]")).toHaveValue("Please keep this");
  await page.route("**/api/contact", route => route.abort());
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByRole("alert")).toBeFocused();
});

test("while it is being sent, the button says so and sends only once", async ({ page }) => {
  await open(page, "/en/contact", "contact");
  let asked = 0, release = () => {};
  const held = new Promise<void>(done => { release = done; });
  await page.route("**/api/contact", async route => { asked++; await held; await route.continue(); });
  await fill(page, { name: "Mina", email: "mina@hospital.test", subject: mark("GAMMA"), message: "x" });
  await page.getByRole("button", { name: "Send message" }).click();
  await page.getByRole("button", { name: "Sending" }).click({ force: true });
  release();
  await expect(page.getByRole("heading", { name: /Thank you/ })).toBeVisible();
  expect([asked, (await mails("GAMMA")).length]).toEqual([1, 1]);
});

test("the server refuses what is not an honest form", async ({ request }) => {
  const send = (data: unknown, headers: Record<string, string> = {}) => request.post("/api/contact", { data: data as object, headers: { "content-type": "application/json", "x-forwarded-for": from(), ...headers } });
  const good = { lang: "en", name: "Mina", email: "mina@hospital.test", subject: mark("DELTA"), message: "x" };
  expect((await send({ ...good, website: "http://spam" })).status()).toBe(200);
  expect((await send({ ...good, elapsed: 100 })).status()).toBe(422);
  expect((await send({ ...good, subject: `${mark("DELTA")}\r\nBcc: all@test.invalid` })).status()).toBe(422);
  expect((await send({ ...good, name: `x\nBcc: ${mark("DELTA")}` })).status()).toBe(422);
  expect((await send({ ...good, message: "x".repeat(4001) })).status()).toBe(422);
  expect((await send({ ...good, message: "x".repeat(30_000) })).status()).toBe(413);
  expect((await send(good, { origin: "https://evil.test" })).status()).toBe(403);
  expect((await send(good, { "sec-fetch-site": "cross-site" })).status()).toBe(403);
  expect((await send(good, { "content-type": "text/plain" })).status()).toBe(415);
  expect((await send("not json")).status()).toBeGreaterThanOrEqual(400);
  expect((await request.post("/en/contact")).status()).toBe(405);
  expect(await mails("DELTA")).toEqual([]);
  const same = { "x-forwarded-for": from() }, answers = [];
  for (let i = 0; i < 6; i++) answers.push((await send({ ...good, subject: mark("EPSILON") }, same)).status());
  expect(answers).toEqual([200, 200, 200, 200, 200, 429]);
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("every page can be read", async ({ page }) => {
    for (const { path } of all) {
      await page.goto(path);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      expect((await page.locator("main").innerText()).length, path).toBeGreaterThan(250);
    }
  });
  test("a form can be sent, and the page says so", async ({ page }) => {
    await page.goto("/de/demo");
    await fill(page, { ...DEMO, organisation: mark("ZETA") });
    await page.getByRole("button", { name: "Demo anfragen" }).click();
    await expect(page).toHaveURL(/\/de\/demo#sent$/);
    await expect(page.getByRole("heading", { name: /^Vielen Dank/ })).toBeVisible();
    expect((await mails("ZETA")).length).toBe(1);
    await page.goto("/en/contact");
    await expect(page.locator("#failed")).toBeHidden();
    await fill(page, { name: "Mina", email: "mina@hospital.test", subject: "REFUSE", message: "x" });
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.locator("#failed")).toBeVisible();
  });
});

test("with the keyboard every link and field is reached, visible and marked", async ({ page, browserName }) => {
  const tab = browserName === "webkit" ? "Alt+Tab" : "Tab"; // Safari reaches links with the Option key
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const { path } of all.filter(p => p.lang === "de")) {
    await page.goto(path);
    let last = "", steps = 0;
    for (; steps < 90; steps++) {
      await page.keyboard.press(tab);
      const look = () => page.evaluate(() => {
        const el = document.activeElement as HTMLElement; if (!el || el === document.body) return null;
        const box = el.getBoundingClientRect(), style = getComputedStyle(el), label = el.closest("label"), top = document.querySelector(".top")?.getBoundingClientRect().bottom ?? 0;
        const marked = style.outlineStyle !== "none" || (label && getComputedStyle(label).outlineStyle !== "none");
        return { name: `${el.tagName} ${el.textContent?.slice(0, 30)}`, marked: !!marked, hidden: box.bottom < 0 || box.top > innerHeight || (!el.closest(".top, .skip, .staging") && box.bottom <= top), end: !!el.closest(".bottom") };
      });
      let at = await look();
      if (!at) break;
      for (let wait = 0; at?.hidden && wait < 10; wait++) { await page.waitForTimeout(50); at = await look(); } // Safari scrolls a moment later
      if (!at) break;
      expect(at.marked, `${path} ${at.name}`).toBe(true); expect(at.hidden, `${path} ${at.name}`).toBe(false);
      last = at.end ? "footer" : last;
    }
    expect(last, path).toBe("footer");
  }
});

test("the portal appears with its address and is gone without it", async () => {
  const assets = { css: [], js: "/x.js", font: "/x.woff2" };
  const build = (mode: string, portalUrl: string) => site({ mode, origin: "https://example.org", portalUrl }, assets) as { file: string; html: string }[];
  const gone = build("production", "");
  expect(gone.some(f => /portal/.test(f.file))).toBe(false);
  expect(gone.filter(f => /href="\/(en|de)\/portal"/.test(f.html)).map(f => f.file).filter(f => !f.includes("ontakt") && !f.includes("contact"))).toEqual([]);
  const there = build("production", "https://portal.example.org");
  expect(there.length).toBe(gone.length + 2);
  expect(there.find(f => f.file === "de/portal.html")?.html).toContain('href="https://portal.example.org/?lang=de"');
  expect(there.every(f => f.file.endsWith("404.html") || /href="\/(en|de)\/portal"/.test(f.html))).toBe(true);
  const staging = build("staging", "").find(f => f.file === "en/portal.html")?.html;
  expect(staging).toContain("In development");
  expect(staging).not.toContain("Go to the portal");
});

test("the patient data page prints without menus on A4", async ({ page, browserName }) => {
  await page.goto("/en/patient-data");
  await page.emulateMedia({ media: "print" });
  for (const part of [".top", ".bottom", ".print"]) await expect(page.locator(part)).toBeHidden();
  if (browserName === "chromium") {
    const pdf = (await page.pdf({ preferCSSPageSize: true })).toString("latin1");
    expect(pdf.match(/\/Type\s*\/Page\b/g)?.length).toBeLessThanOrEqual(5);
  }
  await page.emulateMedia({ media: "screen" });
  await page.evaluate(() => { (window as unknown as { printed: number }).printed = 0; window.print = () => { (window as unknown as { printed: number }).printed++; }; });
  await expect(page.locator('[data-island="print"]')).toHaveAttribute("data-live", "");
  await page.getByRole("button", { name: "Print or save as PDF" }).click();
  expect(await page.evaluate(() => (window as unknown as { printed: number }).printed)).toBe(1);
});

test("search engines and shared links get clean facts", async ({ page, request }) => {
  const seen = new Set<string>();
  for (const { id, lang, path } of all) {
    const html = await (await request.get(path)).text();
    const get = (r: RegExp) => html.match(r)?.[1] ?? "";
    const title = get(/<title>([^<]+)/), words = get(/name="description" content="([^"]+)/), image = new URL(get(/og:image" content="([^"]+)/)).pathname;
    expect(title.length, path).toBeLessThanOrEqual(65); expect(words.length, path).toBeLessThanOrEqual(160);
    for (const v of [title + lang, words]) { expect(seen.has(v), v).toBe(false); seen.add(v); }
    const picture = await request.get(image);
    expect([picture.status(), picture.headers()["content-type"]]).toEqual([200, "image/png"]);
    const facts = JSON.parse(get(/ld\+json">([^<]+)/)) as { "@graph": { "@type": string }[] };
    const kinds = facts["@graph"].map(g => g["@type"]);
    expect(kinds).toEqual(id === "home" ? ["Organization", "WebSite", "SoftwareApplication"] : id === "product" ? ["Organization", "WebSite", "SoftwareApplication", "BreadcrumbList"] : ["Organization", "WebSite", "BreadcrumbList"]);
    expect(JSON.stringify(facts)).not.toMatch(/"@type":"Medical|MedicalDevice|aggregateRating|offers/);
    expect(html).toContain('content="noindex"');
  }
  expect(await (await request.get("/robots.txt")).text()).toContain("Disallow: /");
  await page.goto("/en/"); expect(security({ origin: "https://example.org" }, new Date())).toBeNull();
});

test("at double text size nothing is cut off", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "only Chromium lets a test change the text size of the browser");
  await (await page.context().newCDPSession(page)).send("Page.setFontSizes", { fontSizes: { standard: 32, fixed: 26 } });
  await page.setViewportSize({ width: 1280, height: 900 });
  for (const { path } of all) {
    await page.goto(path);
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).fontSize)).toBe("32px");
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), path).toBeLessThanOrEqual(0);
    const cut = await page.evaluate(() => [...document.querySelectorAll("main :is(p, h1, h2, h3, h4, li, td, th, dt, dd, button, label, a)")].filter(e => { const b = e.getBoundingClientRect(); return b.width > 2 && !e.closest(".sr, .trap") && (b.right > innerWidth + 1 || b.left < -1); }).map(e => e.textContent?.slice(0, 40)));
    expect(cut, path).toEqual([]);
  }
});

test("a figure is shown only when it is approved and complete, with its conditions beside it", async ({ page }) => {
  const full = { id: "x", value: { en: "12 s", de: "12 s" }, what: { en: "Until the draft", de: "Bis zum Entwurf" }, conditions: { en: "One tablet.", de: "Ein Tablet." }, sampleSize: 40, measuredOn: "2027-02-01", release: "1.0", status: "approved" };
  expect(figures("en", [{ ...full, status: "needs-signoff" }, { ...full, sampleSize: 0 }, { ...full, measuredOn: "soon" }, { ...full, release: " " }])).toBe("");
  expect(figures("en", [full])).toContain("1 February 2027, 40 measurements, version 1.0. One tablet. Not a clinical trial.");
  expect(figures("de", [full])).toContain("Keine klinische Studie.");
  await page.goto("/en/testing"); await expect(page.locator(".figures")).toHaveCount(0);
});

test("partners reach the contact form with the subject filled in", async ({ page }) => {
  await page.goto("/de/partner");
  await page.getByRole("link", { name: "Sprechen Sie mit uns" }).click();
  await expect(page.locator("[name=subject]")).toHaveValue("Partnerschaft");
});
