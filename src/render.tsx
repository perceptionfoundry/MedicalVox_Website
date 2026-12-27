import { renderToString } from "react-dom/server";
import { Layout } from "./components/Layout";
import { Home } from "./components/Home";
import { NotFound } from "./components/NotFound";
import { BODIES } from "./pages";
import { CLAIMS, type Figure } from "./content/claims";
import { Figures } from "./components/Figures";
import { COMPANY } from "./content/company";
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

const NAME = "MedicalVox";
/** Facts for search engines. No ratings, no prices, no medical type. */
function data(page: Page, lang: Lang, { origin }: Settings) {
  const url = origin + page.path[lang], home = origin + (PAGES[0] as Page).path[lang];
  const publisher = { "@type": "Organization", "@id": `${origin}/#organization`, name: NAME, url: origin, logo: `${origin}/medicalvox-logo.png` };
  const graph: object[] = [publisher, { "@type": "WebSite", "@id": `${origin}/#website`, name: NAME, url: origin, inLanguage: LANGS, publisher: { "@id": publisher["@id"] } }];
  if (page.id === "home" || page.id === "product") graph.push({ "@type": "SoftwareApplication", name: NAME, applicationCategory: "BusinessApplication", description: page.description[lang], url, publisher: { "@id": publisher["@id"] } });
  if (page.id !== "home") graph.push({ "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: NAME, item: home }, { "@type": "ListItem", position: 2, name: page.title[lang], item: url }] });
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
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
<link rel="alternate" hreflang="x-default" href="${settings.origin}${page.path.en}">\n` : ""}${page ? `<meta property="og:type" content="website">
<meta property="og:site_name" content="${NAME}">
<meta property="og:title" content="${escape(page.title[lang])}">
<meta property="og:description" content="${escape(page.description[lang])}">
<meta property="og:url" content="${settings.origin}${page.path[lang]}">
<meta property="og:locale" content="${lang === "de" ? "de_DE" : "en_GB"}">
<meta property="og:image" content="${settings.origin}/og/${page.id}-${lang}.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${escape(`${NAME}: ${page.title[lang]}`)}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${data(page, lang, settings)}</script>
` : ""}<link rel="icon" href="/favicon.svg" type="image/svg+xml">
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
/** For security researchers (RFC 9116). Null while the owner has not named an address. */
export function security({ origin }: Settings, now: Date) {
  if (COMPANY.securityEmail.startsWith("[OWNER")) return null;
  const until = new Date(now); until.setMonth(until.getMonth() + 11);
  return `Contact: mailto:${COMPANY.securityEmail}\nExpires: ${until.toISOString().slice(0, 19)}Z\nPreferred-Languages: de, en\nCanonical: ${origin}/.well-known/security.txt\n`;
}
export const figures = (lang: Lang, list: Figure[]) => renderToString(<Figures lang={lang} figures={list} />);
export { CLAIMS, PAGES, UI };
