import { renderToString } from "react-dom/server";
import { Layout } from "./components/Layout";
import { Home } from "./components/Home";
import { NotFound } from "./components/NotFound";
import { BODIES } from "./pages";
import { CLAIMS } from "./content/claims";
import { LANGS, type Lang } from "./content/lang";
import { PAGES, type Page } from "./content/pages";
import { UI } from "./content/ui";

export interface Settings { mode: "staging" | "production"; origin: string; portalUrl: string }
export interface Assets { css: string[]; js: string; font: string }

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

function body(page: Page | null, lang: Lang, settings: Settings) {
  const portal = settings.mode === "staging" || settings.portalUrl !== "";
  const Body = page && (page.id === "home" ? Home : BODIES[page.id]);
  if (page && !Body) throw new Error(`no content for ${page.id}`);
  const inner = Body ? <Body lang={lang} portalUrl={settings.portalUrl} /> : <NotFound lang={lang} />;
  return renderToString(<Layout page={page} lang={lang} portal={portal}>{inner}</Layout>);
}

function html(page: Page | null, lang: Lang, settings: Settings, assets: Assets) {
  const ui = UI[lang], content = body(page, lang, settings);
  const title = !page ? ui.notFound : page.id === "home" ? `MedicalVox. ${page.title[lang]}` : `${page.title[lang]} | MedicalVox`;
  const staging = settings.mode === "staging";
  const open = (content.match(/data-status="needs-signoff"/g) ?? []).length;
  const island = content.includes("data-island=");
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<title>${escape(title)}</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="${escape(page?.description[lang] ?? ui.notFoundText)}">
<meta name="color-scheme" content="only light">
${staging || !page ? '<meta name="robots" content="noindex">\n' : ""}${page ? `<link rel="canonical" href="${settings.origin}${page.path[lang]}">
${LANGS.map(l => `<link rel="alternate" hreflang="${l}" href="${settings.origin}${page.path[l]}">`).join("\n")}
<link rel="alternate" hreflang="x-default" href="${settings.origin}${page.path.en}">\n` : ""}<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="${assets.font}" as="font" type="font/woff2" crossorigin>
${assets.css.map(href => `<link rel="stylesheet" href="${href}">`).join("\n")}
${island ? `<script type="module" src="${assets.js}"></script>\n` : ""}</head>
<body>${staging && open ? `<p class="staging">${escape(ui.staging(open))} <a href="#open-claims">${ui.showOpen}</a><span id="open-claims"></span></p>` : ""}<div id="page">${content}</div></body>
</html>
`;
}

/** Every file of the site: address on disk, and content. */
export function site(settings: Settings, assets: Assets): { file: string; html: string }[] {
  const production = settings.mode === "production";
  const pages = PAGES.filter(p => !production || p.id !== "portal" || settings.portalUrl !== "");
  return LANGS.flatMap(lang => [
    ...pages.map(page => ({ file: `${page.path[lang].replace(/\/$/, "/index").slice(1)}.html`, html: html(page, lang, settings, assets) })),
    { file: `${lang}/404.html`, html: html(null, lang, settings, assets) },
  ]);
}
export { CLAIMS, PAGES, UI };
