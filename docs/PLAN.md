# Plan

React 19, TypeScript, Vite 8. Pages are plain HTML from the build; React runs in the browser only in the set pieces (`src/components/Island.tsx`).

| Step | Content | State |
|---|---|---|
| 1, 2 | Project, tokens, header, footer, claims system, checks, hero | Built, look approved by the owner on 27 December 2026 |
| 3 | Home page: the other ten sections, four set pieces | Built, texts await sign-off |
| 4 | Other pages, demo and contact forms, way to the portal | Built. Texts await sign-off, `[OWNER: ...]` marks what is missing, mail is tested with a pretend server only |
| 5 | Lighthouse, share images, JSON-LD, `security.txt`, Docker image, Firefox and Safari | Built |
| 6 | Review against `SPEC.md` | Done by the same author on 27 December 2026. A review with fresh eyes is open |

**JavaScript budget:** the home page starts with 59.9 of the 60 KB allowed; React itself is nearly all of it. The later set pieces load when they come near the screen, about 1 to 1.5 KB each. Words for the browser live in `visit-words.ts`, `sign-words.ts` and `cut-words.ts`; everything in `ui.ts` and `claims.ts` stays out of the script.

**The language piece** needs no script: radio buttons and CSS. It therefore uses a short fade in place of a view transition.

**Left out on purpose:** the "Listen" button of the hero, because there is no recording yet, and the automatic check after every answer of Claude Code in `.claude/settings.json`, because it changes the owner's own tool; `npm run check` does the same by hand.

**Changed on 27 December 2026 at the owner's wish:** Hindi is no longer mentioned on the site. In the languages section a thread carries the spoken words into the record, once when it comes on the screen and once for each language chosen.

**Added on 27 December 2026 at the owner's wish:** the documents section on the home page (referral, letter to the GP, sick certificate, patient information). The hospital's own design was marked "In development" until the engine could do it; since Stage 8 the section shows the same document in the designs of two invented hospitals. The new wording of `docs-design` and `s-design` needs sign-off.

**Added on 27 December 2026 at the owner's wish:** four visuals that show the AI at work: the hero that listens, the data map in which data travels, the six reasons as tiles that can be used, and the thread on the Product page that grows with the scrolling. All are CSS; tests in `tests/visuals.spec.ts`. The eight new statements (`p-mark-*`, `why-way-*`, `why-switch-stay`, `why-switch-stop`) need sign-off. `flow-1` to `flow-3` are the old `d-flow` in three parts.
