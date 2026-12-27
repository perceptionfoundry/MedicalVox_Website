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

// The language piece plays once when it is on the screen, and again for each language chosen (home.css, .no-thread).
const stage = document.querySelector(".no-stage");
if (stage && stage.getBoundingClientRect().top > innerHeight) {
  stage.setAttribute("data-wait", "");
  const seen = new IntersectionObserver(([entry]) => {
    if (entry?.isIntersecting) { stage.removeAttribute("data-wait"); seen.disconnect(); }
  }, { threshold: .6 });
  seen.observe(stage);
}
