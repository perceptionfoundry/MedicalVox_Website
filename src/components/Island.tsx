import type { ComponentType } from "react";
import type { Lang } from "../content/lang";
import { Trace } from "../sets/Trace";

/** The pieces that run React in the browser. Everything else is plain HTML from the build. */
export const ISLANDS = { trace: Trace } satisfies Record<string, ComponentType<{ lang: Lang }>>;

export function Island({ name, lang }: { name: keyof typeof ISLANDS; lang: Lang }) {
  const Piece = ISLANDS[name];
  return <div data-island={name}><Piece lang={lang} /></div>;
}
