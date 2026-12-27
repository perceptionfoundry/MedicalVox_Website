# MedicalVox website

The public website in English and German. Needs Node 22.13 or newer.

```sh
npm ci
npm run dev                        # http://127.0.0.1:4320, builds again after each change
npm run check && npm test          # first time: npx playwright install
```

| Setting | Meaning |
|---|---|
| `SITE_MODE` | `staging` (default): shows unapproved statements and says so, hidden from search engines. `production`: leaves them out, and stops if a part would be empty |
| `SITE_ORIGIN` | Address of the site, `https://` in production |
| `PORTAL_URL` | Address of the MedicalVox portal. Empty: production shows no trace of it |
| `HOST`, `PORT` | For `npm start`, which serves the built site |

**Before publishing:** `npm run lighthouse` measures speed on a phone profile. `npm run og` draws the pictures for shared links again after a title has changed. `npm run shots` photographs every page.

**Run it as a container** (any host in the EU, behind a proxy that does HTTPS):

```sh
docker build -t medicalvox-website --build-arg SITE_MODE=production --build-arg SITE_ORIGIN=https://<domain> .
docker run -d --read-only --cap-drop ALL --env-file .env -e HOST=0.0.0.0 -e PORT=8080 -e TRUST_PROXY=1 -p 127.0.0.1:8080:8080 medicalvox-website
```

**Add a language:** add it to `src/content/lang.ts`. The type check then names every text that is missing. In `src/pages.tsx` the function `words` takes the languages side by side.

**Forms:** the server sends them by email and stores nothing. It needs `SMTP_URL`, `MAIL_FROM`, `DEMO_TO` and `CONTACT_TO`; `.env.example` explains all settings. Never put `.env` into git. Behind a proxy set `TRUST_PROXY=1`, otherwise all visitors share one limit of five messages in ten minutes.

**Company details** (address, email, phone, register): `src/content/company.ts`. A production check fails while one is missing.

**Approve a statement:** in `src/content/claims.ts` set `status: "approved"`, in `src/content/claims-pages.ts` change `open(` to `approved(`, after the regulatory lead has signed the wording. A production build fails until all needed statements are approved.

**Change a sentence in Arabic, Urdu or Hindi:** the files in `public/fonts` hold only the letters used today. Make them again from the `@fontsource` packages with `pyftsubset`, otherwise new letters fall back to another font.
