import "./styles/index.css";
import type { ComponentType } from "react";
import { hydrateRoot } from "react-dom/client";
import type { Lang } from "./content/lang";
import { Trace } from "./sets/Trace";

type Piece = ComponentType<{ lang: Lang }>;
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
    void import("./sets/later").then(m => m.load((target as HTMLElement).dataset.island as string)).then(piece => {
      target.removeEventListener("click", keep);
      start(target, piece);
      setTimeout(() => early?.click(), 50);
    });
  }
}, { rootMargin: "700px 0px" });

// The hero starts at once. The others load when they come near the screen.
for (const place of document.querySelectorAll<HTMLElement>("[data-island]")) {
  if (place.dataset.island === "trace") start(place, Trace); else near.observe(place);
}

// These play once when they are on the screen (home.css). data-wait holds them still: nothing moves yet.
// They start when their upper edge has come a third up the window. A share of their height is never reached on a low screen.
const seen = new IntersectionObserver(entries => {
  for (const { isIntersecting, target } of entries) if (isIntersecting) { target.removeAttribute("data-wait"); seen.unobserve(target); }
}, { rootMargin: "0px 0px -35%" });
for (const stage of document.querySelectorAll(".docs-stage, .no-stage, .map, .proof-end")) {
  if (stage.getBoundingClientRect().bottom > innerHeight) { stage.setAttribute("data-wait", ""); seen.observe(stage); }
}

addEventListener("click", e => {
  const stage = (e.target as Element).closest(".again")?.closest<HTMLElement>(".hero, .map");
  if (stage) { stage.setAttribute("data-wait", ""); void stage.offsetWidth; stage.removeAttribute("data-wait"); }
});
