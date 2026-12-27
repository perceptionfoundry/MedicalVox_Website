import type { ComponentType } from "react";
import type { Lang } from "../content/lang";

type Piece = ComponentType<{ lang: Lang }>;
const PIECES: Record<string, () => Promise<Piece>> = {
  filing: () => import("./Filing").then(m => m.Filing),
  signature: () => import("./Signature").then(m => m.Signature),
  cut: () => import("./Cut").then(m => m.Cut),
  demo: () => import("./Forms").then(m => m.DemoForm),
  contact: () => import("./Forms").then(m => m.ContactForm),
  print: () => import("./Print").then(m => m.Print),
};
export const load = (name: string) => (PIECES[name] as () => Promise<Piece>)();
