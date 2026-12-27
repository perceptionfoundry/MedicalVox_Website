import "./styles/index.css";
import { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import { ISLANDS } from "./components/Island";
import type { Lang } from "./content/lang";

for (const place of document.querySelectorAll<HTMLElement>("[data-island]")) {
  const Piece = ISLANDS[place.dataset.island as keyof typeof ISLANDS];
  hydrateRoot(place, <StrictMode><Piece lang={document.documentElement.lang as Lang} /></StrictMode>);
}
