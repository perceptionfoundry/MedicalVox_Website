# Plan

React 19, TypeScript, Vite 8. Pages are plain HTML from the build; React runs in the browser only in the set pieces (`src/components/Island.tsx`).

| Step | Content | State |
|---|---|---|
| 1, 2 | Project, tokens, header, footer, claims system, checks, hero | Built, hero awaits approval |
| 3 | Home page: the other ten sections, four set pieces | Open |
| 4 | Other pages, demo and contact forms, way to the portal | Open. Pages exist as marked placeholders on staging |
| 5 | Lighthouse, share images, JSON-LD, `security.txt`, Docker image | Open |
| 6 | Review against `SPEC.md` | Open |

**JavaScript budget:** React itself takes about 59 of the 60 KB allowed on the home page. Step 3 has to load the later set pieces separately, when they come near the screen, or the owner raises the limit.
