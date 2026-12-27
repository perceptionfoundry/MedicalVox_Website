# MedicalVox website

The public website in English and German. Needs Node 24 or newer.

```sh
npm ci
npm run dev                        # http://127.0.0.1:4320, builds again after each change
npm run check && npm test          # first time: npx playwright install chromium
```

| Setting | Meaning |
|---|---|
| `SITE_MODE` | `staging` (default): shows unapproved statements and says so, hidden from search engines. `production`: leaves them out, and stops if a part would be empty |
| `SITE_ORIGIN` | Address of the site, `https://` in production |
| `PORTAL_URL` | Address of the MedicalVox portal. Empty: production shows no trace of it |
| `HOST`, `PORT` | For `npm start`, which serves the built site |

**Forms:** the server sends them by email and stores nothing. It needs `SMTP_URL`, `MAIL_FROM`, `DEMO_TO` and `CONTACT_TO`; `.env.example` explains all settings. Never put `.env` into git. Behind a proxy set `TRUST_PROXY=1`, otherwise all visitors share one limit of five messages in ten minutes.

**Company details** (address, email, phone, register): `src/content/company.ts`. A production check fails while one is missing.

**Approve a statement:** in `src/content/claims.ts` set `status: "approved"`, in `src/content/claims-pages.ts` change `open(` to `approved(`, after the regulatory lead has signed the wording. A production build fails until all needed statements are approved.

**Change a sentence in Arabic, Urdu or Hindi:** the files in `public/fonts` hold only the letters used today. Make them again from the `@fontsource` packages with `pyftsubset`, otherwise new letters fall back to another font.
