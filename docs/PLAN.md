# Plan

React 19, TypeScript, Vite 8. Pages are plain HTML from the build; React runs in the browser only in the set pieces (`src/components/Island.tsx`).

| Step | Content | State |
|---|---|---|
| 1, 2 | Project, tokens, header, footer, claims system, checks, hero | Built, look approved by the owner on 27 December 2026 |
| 3 | Home page: the other ten sections, four set pieces | Built, texts await sign-off |
| 4 | Other pages, demo and contact forms, way to the portal | Built. Texts await sign-off, `[OWNER: ...]` marks what is missing, mail is tested with a pretend server only |
| 5 | Lighthouse, share images, JSON-LD, `security.txt`, Docker image | Open |
| 6 | Review against `SPEC.md` | Open |

**JavaScript budget:** the home page starts with 59.9 of the 60 KB allowed; React itself is nearly all of it. The later set pieces load when they come near the screen, about 1 to 1.5 KB each. Words for the browser live in `visit-words.ts`, `sign-words.ts` and `cut-words.ts`; everything in `ui.ts` and `claims.ts` stays out of the script.

**The language piece** needs no script: radio buttons and CSS. It therefore uses a short fade in place of a view transition.
