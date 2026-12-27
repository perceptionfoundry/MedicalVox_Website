// Builds the site into dist/: the browser part, then every page as plain HTML.
import { build } from "vite";
import react from "@vitejs/plugin-react";
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(import.meta.dirname, "..");
const mode = process.env.SITE_MODE ?? "staging";
if (!["staging", "production"].includes(mode)) throw new Error("SITE_MODE is staging or production");
const settings = { mode, origin: (process.env.SITE_ORIGIN ?? "http://127.0.0.1:4320").replace(/\/$/, ""), portalUrl: process.env.PORTAL_URL ?? "" };
if (mode === "production" && !settings.origin.startsWith("https://")) throw new Error("SITE_ORIGIN must be the https address of the site");

process.env.VITE_SITE_MODE = mode;
const common = { root, configFile: false, logLevel: "warn", plugins: [react()] };
await rm(`${root}/dist`, { recursive: true, force: true });
await build({ ...common, build: { outDir: "dist", manifest: "manifest.json", assetsInlineLimit: 0, modulePreload: { polyfill: false }, rolldownOptions: { input: "src/client.tsx" } } });
await build({ ...common, publicDir: false, build: { outDir: ".build", ssr: "src/render.tsx", emptyOutDir: true, rolldownOptions: { output: { entryFileNames: "render.mjs" } } } });

const manifest = JSON.parse(await readFile(`${root}/dist/manifest.json`, "utf8"));
await rm(`${root}/dist/manifest.json`);
const entry = manifest["src/client.tsx"];
const font = Object.values(manifest).map(f => f.file).concat(entry.assets ?? []).find(f => f.endsWith(".woff2"));
const { site, security, PAGES } = await import(pathToFileURL(`${root}/.build/render.mjs`).href + `?${Date.now()}`);
const files = site(settings, { css: entry.css.map(f => `/${f}`), js: `/${entry.file}`, font: `/${font}` });

if (mode === "production") {
  const open = PAGES.filter(p => p.status !== "approved" && files.some(f => `/${f.file}`.replace(/(index)?\.html$/, "") === p.path.en)).map(p => p.id);
  if (open.length) { console.error(`title and description are not approved: ${open.join(", ")}`); process.exit(1); }
}
for (const { file, html } of files) {
  const gap = mode === "production" && html.match(/<(h[1-6]|p|li|a|q)(\s[^>]*)?><\/\1>/);
  if (gap) { console.error(`${file}: a statement is not approved, so this part would be empty: ${gap[0]}`); process.exit(1); }
  await mkdir(dirname(`${root}/dist/${file}`), { recursive: true });
  await writeFile(`${root}/dist/${file}`, html);
}
const contact = security(settings, new Date());
if (contact) { await mkdir(`${root}/dist/.well-known`, { recursive: true }); await writeFile(`${root}/dist/.well-known/security.txt`, contact); }
await cp(`${root}/src/styles/tokens.css`, `${root}/dist/tokens.css`);
const urls = files.filter(f => !f.file.endsWith("404.html")).map(f => "/" + f.file.replace(/(^|\/)index\.html$/, "$1").replace(/\.html$/, ""));
await writeFile(`${root}/dist/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `<url><loc>${settings.origin}${u}</loc></url>`).join("\n")}\n</urlset>\n`);
await writeFile(`${root}/dist/robots.txt`, mode === "production" ? `User-agent: *\nAllow: /\nSitemap: ${settings.origin}/sitemap.xml\n` : "User-agent: *\nDisallow: /\n");
console.log(`${mode}: ${files.length} pages in dist/`);
