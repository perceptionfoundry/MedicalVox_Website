// Serves dist/ with the security headers. No packages, no cookies, no log of who visits.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { brotliCompressSync, constants } from "node:zlib";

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

const read = async path => {
  const file = resolve(root, "." + path);
  if (!file.startsWith(root + sep)) return null;
  return readFile(file).then(body => ({ body, type: extname(file) }), () => null);
};

export const server = createServer(async (request, response) => {
  const send = (status, headers, body) => { response.writeHead(status, { ...HEADERS, ...headers }); response.end(request.method === "HEAD" ? undefined : body); };
  try {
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

if (import.meta.main) {
  const host = process.env.HOST ?? "127.0.0.1", port = Number(process.env.PORT ?? 4320);
  server.listen(port, host, () => console.log(`http://${host}:${port}`));
}
