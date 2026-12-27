import type { ComponentType } from "react";
import type { Lang } from "../content/lang";
import { Cut } from "../sets/Cut";
import { Filing } from "../sets/Filing";
import { ContactForm, DemoForm } from "../sets/Forms";
import { Print } from "../sets/Print";
import { Signature } from "../sets/Signature";
import { Trace } from "../sets/Trace";

/** The pieces that run React in the browser (see client.tsx and sets/later.ts). Everything else is plain HTML from the build. */
const ISLANDS = { trace: Trace, filing: Filing, signature: Signature, cut: Cut, demo: DemoForm, contact: ContactForm, print: Print } satisfies Record<string, ComponentType<{ lang: Lang }>>;

export function Island({ name, lang }: { name: keyof typeof ISLANDS; lang: Lang }) {
  const Piece = ISLANDS[name];
  return <div data-island={name}><Piece lang={lang} /></div>;
}
