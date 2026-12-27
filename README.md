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

**Approve a statement:** in `src/content/claims.ts`, set `status: "approved"` after the regulatory lead has signed the wording. A production build fails until all needed statements are approved.

**Change a sentence in Arabic, Urdu or Hindi:** the files in `public/fonts` hold only the letters used today. Make them again from the `@fontsource` packages with `pyftsubset`, otherwise new letters fall back to another font.
