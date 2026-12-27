import { CLAIMS, type ClaimId } from "../content/claims";
import type { Lang } from "../content/lang";

/** One factual sentence from claims.ts. The build counts them and leaves unapproved ones out of production. */
export function Say({ id, lang, sentences }: { id: ClaimId; lang: Lang; sentences?: true }) {
  const claim = CLAIMS[id];
  if (import.meta.env.VITE_SITE_MODE === "production" && (claim.status as string) !== "approved") return null;
  const text = claim[lang];
  return (
    <span data-claim={id} data-status={claim.status}>
      {sentences ? text.split(/(?<=\.) /).flatMap((s, i) => [i ? " " : "", <span className="sentence" key={i}>{s}</span>]) : text}
    </span>
  );
}
