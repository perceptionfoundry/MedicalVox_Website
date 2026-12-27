import { expect, test, type Page } from "@playwright/test";

/** What plays inside `where`: how many, and when the last one ends (ms). Scroll-driven ones have no clock and are left out. */
const playing = (page: Page, where: string) => page.locator(where).first().evaluate(e => {
  const all = e.getAnimations({ subtree: true }).filter(a => a.timeline instanceof DocumentTimeline && !(a instanceof CSSTransition));
  return { count: all.filter(a => a.playState === "running").length, end: Math.max(0, ...all.map(a => Number(a.effect?.getComputedTiming().endTime))) };
});
const middle = (page: Page, where: string) => page.locator(where).first().evaluate(e => e.scrollIntoView({ block: "center" }));
const hidden = (page: Page, where: string) => page.locator(where).evaluateAll(l => l.filter(e => { const s = getComputedStyle(e); return Number(s.opacity) < 1 || !/^none$|-/.test(s.clipPath); }).length);
const HERO = ".hero :is(.who, .words, .aside, button[data-line], .empty)";

test("the hero plays once, within five seconds, line by line, and again when asked", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/en/");
  const first = await playing(page, ".hero");
  expect(first.count).toBeGreaterThan(10); expect(first.end).toBeLessThanOrEqual(5000);
  const starts = await page.locator(".hero button[data-line]").evaluateAll(l => l.map(e => Number(e.getAnimations()[0]?.effect?.getTiming().delay)));
  expect(starts).toEqual([...starts].sort((a, b) => a - b)); expect(new Set(starts).size).toBe(starts.length);
  await expect.poll(async () => (await playing(page, ".hero")).count, { timeout: 9000 }).toBe(0);
  expect(await hidden(page, HERO)).toBe(0);
  await page.locator(".hero .again").click();
  expect((await playing(page, ".hero")).count).toBeGreaterThan(10);
});

test("choosing a line ends the opening at once", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/de/");
  await expect(page.locator('[data-island="trace"]')).toHaveAttribute("data-live", "");
  await page.locator('[data-line="n-lungs"]').evaluate(e => (e as HTMLElement).click());
  expect((await playing(page, ".hero")).count).toBe(0);
  expect(await hidden(page, HERO)).toBe(0);
  await expect(page.locator('[data-line="n-lungs"]')).toHaveAttribute("aria-pressed", "true");
});

test("the data map waits until it is seen, plays once and can be played again", async ({ page }) => {
  for (const [path, height] of [["/en/", 1000], ["/de/patientendaten", 700]] as const) {
    await page.setViewportSize({ width: 1440, height });
    await page.goto(path);
    await expect(page.locator(".map")).toHaveAttribute("data-wait", "");
    expect((await playing(page, ".map")).count).toBe(0);
    await middle(page, ".map");
    await expect(page.locator(".map")).not.toHaveAttribute("data-wait");
    const now = await playing(page, ".map");
    expect(now.count).toBeGreaterThan(5); expect(now.end).toBeLessThanOrEqual(5000);
    await expect.poll(async () => (await playing(page, ".map")).count, { timeout: 9000 }).toBe(0);
    expect(await page.locator(".pack").evaluateAll(l => l.map(e => getComputedStyle(e).opacity))).toEqual(["0", "0", "0", "0"]);
    await page.locator(".map .again").click();
    expect((await playing(page, ".map")).count).toBeGreaterThan(5);
  }
});

test("nothing that travels crosses the hospital's border, and no line runs through the sentences", async ({ page }) => {
  for (const [width, lang] of [[1440, "en"], [1024, "de"], [700, "de"]] as const) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto(`/${lang}/`);
    await middle(page, ".map");
    await expect(page.locator(".map")).not.toHaveAttribute("data-wait");
    const out = await page.locator(".map").evaluate(map => {
      const edge = (map.querySelector(".map-border") as Element).getBoundingClientRect(), bad: string[] = [];
      const moving = map.getAnimations({ subtree: true }).filter(a => ((a.effect as KeyframeEffect).target as Element).matches(".pack"));
      for (const a of moving) { a.pause(); for (let i = 0; i <= 10; i++) {
        a.currentTime = Number(a.effect?.getTiming().delay) + 90 * i;
        const target = (a.effect as KeyframeEffect).target as Element, b = target.getBoundingClientRect();
        if (b.left < edge.left || b.right > edge.right) bad.push(target.className);
      } }
      return { moving: moving.length, bad, lines: [...map.querySelectorAll(".map-steps li")].map(e => getComputedStyle(e, "::after").content) };
    });
    expect(out).toEqual({ moving: 4, bad: [], lines: ["none", "none", "none"] });
  }
});

test("on a phone held sideways nothing stays hidden", async ({ page }) => {
  await page.setViewportSize({ width: 740, height: 330 });
  await page.goto("/de/");
  for (const stage of [".docs-stage", ".map", ".no-stage", ".proof-end"]) {
    await expect(page.locator(stage)).toHaveAttribute("data-wait", "");
    await page.locator(stage).evaluate(e => e.scrollIntoView({ block: "start" }));
    await expect(page.locator(stage)).not.toHaveAttribute("data-wait");
  }
});

for (const js of [true, false]) test.describe(js ? "reasons" : "reasons without JavaScript", () => {
  test.use({ javaScriptEnabled: js });
  test("each choice shows its own answer, and the line shows its source", async ({ page }) => {
    await page.goto("/en/");
    for (const [name, answers] of [["failure", ["The tablet keeps recording", "The consultation is still recorded", "People work on with the last list"]], ["way", ["notes also as FHIR", "only sets it up", "message server"]]] as const) {
      const radios = page.locator(`.choice input[name="${name}"]`);
      await expect(radios).toHaveCount(3);
      for (const [i, answer] of answers.entries()) {
        await radios.nth(i).check();
        const seen = page.locator(`.choice:has([name="${name}"]) [role] > div:visible`);
        await expect(seen).toHaveCount(1); await expect(seen).toContainText(answer);
      }
    }
    const said = page.locator(".proof-said");
    await expect(said).toBeHidden(); await page.locator(".proof-source summary").click(); await expect(said).toBeVisible();
    await expect(said).toContainText("No, no chest pain.");
    if (!js) await expect(page.locator(".again:visible")).toHaveCount(0);
  });
});

test("the tiles always fill their rows", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [390, 768, 1024, 1440, 1920]) for (const lang of ["en", "de"]) {
    await page.setViewportSize({ width, height: 900 }); await page.goto(`/${lang}/`);
    const ends = await page.locator(".why ol > li").evaluateAll(l => { const rows = new Map<number, number>(); for (const e of l) { const b = e.getBoundingClientRect(); rows.set(Math.round(b.top), Math.max(rows.get(Math.round(b.top)) ?? 0, Math.round(b.right))); } return [...rows.values()]; });
    expect(Math.max(...ends) - Math.min(...ends), `${lang} ${width}`).toBeLessThanOrEqual(1);
  }
});

test("on the product page the thread follows the scrolling, and each step says who acts", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/en/product");
  await expect(page.locator(".marks")).toHaveText(["A person decides", "A person decides", "A person decidesThe AI works", "The AI works", "A person decides", "A person decides", "The AI worksA person decides", "Runs by itself"]);
  const open = () => page.locator(".visit").evaluate(e => { const part = getComputedStyle(e, "::before").clipPath.match(/inset\((?:\S+ ){2}([\d.]+)%/); return part ? Number(part[1]) : 0; });
  if (await page.evaluate(() => CSS.supports("animation-timeline: view()"))) {
    await expect.poll(open).toBeGreaterThan(80);
    await page.locator(".visit > li").nth(3).evaluate(e => e.scrollIntoView({ block: "center" }));
    await expect.poll(open).toBeLessThan(70); expect(await open()).toBeGreaterThan(20);
    await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
  }
  await expect.poll(open).toBe(0);
  await page.emulateMedia({ reducedMotion: "reduce" }); await page.evaluate(() => scrollTo(0, 0));
  await expect.poll(open).toBe(0);
});

test("nothing on the site moves for ever, and nothing moves with reduced motion", async ({ page }) => {
  const names = () => page.evaluate(() => document.getAnimations().filter(a => a.effect?.getComputedTiming().iterations === Infinity).length);
  for (const path of ["/en/", "/de/produkt", "/en/integration"]) {
    await page.emulateMedia({ reducedMotion: "no-preference" }); await page.goto(path); expect(await names(), path).toBe(0);
    await page.emulateMedia({ reducedMotion: "reduce" }); await page.reload();
    expect(await page.evaluate(() => document.getAnimations().length), path).toBe(0);
    await expect(page.locator(".again:visible")).toHaveCount(0);
  }
});
