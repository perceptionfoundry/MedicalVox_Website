import type { ComponentType } from "react";
import type { Lang } from "../content/lang";
import { Cut } from "../sets/Cut";
import { Filing } from "../sets/Filing";
import { Signature } from "../sets/Signature";
import { Trace } from "../sets/Trace";

/** The pieces that run React in the browser (see client.tsx). Everything else is plain HTML from the build. */
const ISLANDS = { trace: Trace, filing: Filing, signature: Signature, cut: Cut } satisfies Record<string, ComponentType<{ lang: Lang }>>;
export type IslandName = keyof typeof ISLANDS;

export function Island({ name, lang }: { name: IslandName; lang: Lang }) {
  const Piece = ISLANDS[name];
  return <div data-island={name}><Piece lang={lang} /></div>;
}
