import "./styles/index.css";
import type { ComponentType } from "react";
import { hydrateRoot } from "react-dom/client";
import type { IslandName } from "./components/Island";
import type { Lang } from "./content/lang";
import { Trace } from "./sets/Trace";

type Piece = ComponentType<{ lang: Lang }>;
/** The hero starts at once. The others load when they come near the screen. */
const LATER: Record<Exclude<IslandName, "trace">, () => Promise<Piece>> = {
  filing: () => import("./sets/Filing").then(m => m.Filing),
  signature: () => import("./sets/Signature").then(m => m.Signature),
  cut: () => import("./sets/Cut").then(m => m.Cut),
};
const lang = document.documentElement.lang as Lang;
const start = (place: Element, Piece: Piece) => {
  hydrateRoot(place, <Piece lang={lang} />);
  place.setAttribute("data-live", "");
};

const near = new IntersectionObserver(entries => {
  for (const { isIntersecting, target } of entries) {
    if (!isIntersecting) continue;
    near.unobserve(target);
    // A click that comes before the piece is ready is kept, and made again afterwards.
    let early: HTMLElement | null = null;
    const keep = (e: Event) => { early = (e.target as Element).closest("button"); };
    target.addEventListener("click", keep);
    void LATER[(target as HTMLElement).dataset.island as keyof typeof LATER]().then(piece => {
      target.removeEventListener("click", keep);
      start(target, piece);
      setTimeout(() => early?.click(), 50);
    });
  }
}, { rootMargin: "700px 0px" });

for (const place of document.querySelectorAll<HTMLElement>("[data-island]")) {
  if (place.dataset.island === "trace") start(place, Trace); else near.observe(place);
}
