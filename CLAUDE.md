# MedicalVox website

- `docs/SPEC.md` is the specification, `docs/PLAN.md` the state, `docs/OWNER-INPUTS.md` what is missing. Colours and type: `src/styles/tokens.css`.
- `npm run dev`, `npm run check` (types, build, claims, links), `npm test` (browser, needs a build), `npm run shots` (pictures into `review/`, needs a running server).
- **Every factual sentence about the product goes into `src/content/claims.ts`** and starts as `needs-signoff`. Only the owner approves. Never invent a fact: write `[OWNER: ...]` and add it to the list.
- Never weaken a check to get a green run. No inline styles or scripts, no cookies, no request to another address.
- Both languages in the same change. Run check and test before a commit; ask before pushing.
