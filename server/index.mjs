// Serves dist/ with the security headers. No packages, no cookies, no log of who visits.
import { createServer } from "node:http";
import { realpathSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { brotliCompressSync, constants } from "node:zlib";
import { submit } from "./forms.mjs";

const root = resolve(import.meta.dirname, "../dist");
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2", ".xml": "application/xml; charset=utf-8", ".txt": "text/plain; charset=utf-8" };
const HEADERS = {
  "Content-Security-Policy": "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'self'; media-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Cross-Origin-Opener-Policy": "same-origin",
};

/** The first of our languages in the browser's order of preference; English if there is none. */
export function preferred(header = "") {
  return header.split(",").map(part => {
    const [tag = "", ...rest] = part.trim().split(";");
    const q = Number(rest.find(r => r.trim().startsWith("q="))?.trim().slice(2) ?? 1);
    return { lang: tag.slice(0, 2).toLowerCase(), q: Number.isFinite(q) ? q : 0 };
  }).filter(p => ["en", "de"].includes(p.lang) && p.q > 0).sort((a, b) => b.q - a.q)[0]?.lang ?? "en";
}

const MAX_FORM = 24_000;
const receive = async request => {
  const parts = []; let size = 0;
  for await (const part of request) { size += part.length; if (size > MAX_FORM) return null; parts.push(part); }
  return Buffer.concat(parts).toString("utf8");
};
/** Behind our own proxy the last address in the list is the one it saw. */
const visitor = request => (process.env.TRUST_PROXY === "1" && request.headers["x-forwarded-for"]?.split(",").at(-1)?.trim()) || request.socket.remoteAddress;

/** With script the answer is JSON; without, the visitor is sent back to the page, which shows the result. */
async function form(name, request, send) {
  const site = request.headers["sec-fetch-site"], origin = request.headers.origin;
  if ((site && site !== "same-origin") || (origin && URL.parse(origin)?.host !== request.headers.host)) return send(403, {});
  const type = request.headers["content-type"]?.split(";")[0], json = type === "application/json";
  if (!json && type !== "application/x-www-form-urlencoded") return send(415, {});
  const text = await receive(request);
  if (text === null) return send(413, { Connection: "close" });
  let fields;
  try { fields = json ? JSON.parse(text) : Object.fromEntries(new URLSearchParams(text)); } catch { return send(400, {}); }
  const { status, body } = await submit(name, fields, visitor(request));
  if (json) return send(status, { "Content-Type": "application/json", "Cache-Control": "no-store" }, JSON.stringify(body));
  const lang = fields.lang === "de" ? "de" : "en", page = name === "demo" ? "demo" : lang === "de" ? "kontakt" : "contact";
  send(303, { Location: `/${lang}/${page}#${body.result === "sent" ? "sent" : "failed"}`, "Cache-Control": "no-store" });
}

const read = async path => {
  const file = resolve(root, "." + path);
  if (!file.startsWith(root + sep)) return null;
  return readFile(file).then(body => ({ body, type: extname(file) }), () => null);
};

export const server = createServer(async (request, response) => {
  const send = (status, headers, body) => { response.writeHead(status, { ...HEADERS, ...headers }); response.end(request.method === "HEAD" ? undefined : body); };
  try {
    const name = request.method === "POST" && request.url.match(/^\/api\/(demo|contact)$/)?.[1];
    if (name) return await form(name, request, send);
    if (!["GET", "HEAD"].includes(request.method)) return send(405, { Allow: "GET, HEAD" });
    let path;
    try { path = decodeURIComponent(new URL(request.url, "http://site").pathname); } catch { return send(400, {}); }
    if (path === "/") return send(302, { Location: `/${preferred(request.headers["accept-language"])}/`, Vary: "Accept-Language", "Cache-Control": "no-store" });
    if (path === "/en" || path === "/de") return send(308, { Location: `${path}/` });
    const page = path.endsWith("/") ? `${path}index.html` : extname(path) ? path : `${path}.html`;
    let found = await read(page), status = 200;
    if (!found) { found = await read(`/${path.startsWith("/de") ? "de" : "en"}/404.html`); status = 404; }
    if (!found) return send(404, {});
    const headers = { "Content-Type": TYPES[found.type] ?? "application/octet-stream", "Cache-Control": path.startsWith("/assets/") && status === 200 ? "public, max-age=31536000, immutable" : "no-cache", Vary: "Accept-Encoding" };
    let body = found.body;
    if (/html|css|js|svg|xml|txt/.test(found.type) && /\bbr\b/.test(request.headers["accept-encoding"] ?? "")) {
      body = brotliCompressSync(body, { params: { [constants.BROTLI_PARAM_QUALITY]: 6 } }); headers["Content-Encoding"] = "br";
    }
    send(status, { ...headers, "Content-Length": body.length }, body);
  } catch { if (!response.headersSent) send(500, {}); else response.end(); }
});

if (process.argv[1] && realpathSync(process.argv[1]) === import.meta.filename) {
  const host = process.env.HOST ?? "127.0.0.1", port = Number(process.env.PORT ?? 4320);
  server.listen(port, host, () => console.log(`http://${host}:${port}`));
  for (const signal of ["SIGTERM", "SIGINT"]) process.once(signal, () => { server.close(() => process.exit(0)); server.closeIdleConnections(); });
}
