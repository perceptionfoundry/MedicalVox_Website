import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Lang } from "../content/lang";
import { WORDS } from "../content/visit-words";
import { NOTE, SPOKEN, type NoteLine } from "../content/visit";

const LINES = NOTE.flatMap(section => section.lines);
const THREADS = Math.max(...LINES.map(line => line.from.length));
const FIRST = "n-chest";
const SWING = 380;
const DRAW = 900;
/** Fixed, because useId differs between the built page and the browser when only a part of the page runs React. */
const gradient = "trace";
const useBeforePaint = typeof window === "undefined" ? useEffect : useLayoutEffect;

interface Ends { from: number[]; to: number }

/** Bars of the recording beside one spoken line: the same on the server and in the browser. */
const bars = (seed: number) => Array.from({ length: 13 }, (_, i) => {
  const wave = Math.abs(Math.sin((i + 1) * 1.7 + seed * 2.3) * Math.cos((i + 2) * 0.9 + seed));
  return Math.round(5 + wave * 27);
});

/** A tube like the logo's: straight, round, straight, round, straight. */
function tube(x1: number, y1: number, x2: number, y2: number, bend: number) {
  const dy = y2 - y1, r = Math.min(26, Math.abs(dy) / 2), down = Math.sign(dy);
  if (r < 0.5) return `M${x1} ${y1}H${x2}`;
  return `M${x1} ${y1}H${bend - r}Q${bend} ${y1} ${bend} ${y1 + r * down}V${y2 - r * down}Q${bend} ${y2} ${bend + r} ${y2}H${x2}`;
}

const ease = (t: number) => 1 - (1 - t) ** 3;

export function Trace({ lang }: { lang: Lang }) {
  const ui = WORDS[lang];
  const [chosen, choose] = useState(FIRST);
  const [touched, touch] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const shown = useRef<Ends | null>(null);
  const frame = useRef(0);
  const line = LINES.find(l => l.id === chosen) as NoteLine;

  useBeforePaint(() => {
    const box = root.current, art = svg.current;
    if (!box || !art) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const paths = [...art.querySelectorAll<SVGPathElement>("path")];
    const ring = art.querySelector<SVGGElement>("g");
    const ramp = art.querySelector("linearGradient");

    const measure = () => {
      const zero = box.getBoundingClientRect();
      const target = box.querySelector(`[data-line="${chosen}"]`)?.getBoundingClientRect();
      const voice = box.querySelector("[data-voice]")?.getBoundingClientRect();
      const words = line.from.map(id => box.querySelector(`[data-spoken="${id}"]`)?.getBoundingClientRect());
      if (!target || !voice || !words[0] || !words[0].width || voice.right > target.left) return null;
      const field = box.querySelector("[data-record]")?.getBoundingClientRect(), sheet = box.querySelector(".sheet")?.getBoundingClientRect();
      if (!field || !sheet) return null;
      const wave = box.querySelector("[data-wave]")?.getBoundingClientRect();
      const under = words.map(rect => (rect?.bottom ?? 0) - zero.top + 7);
      return {
        start: (wave?.right ?? voice.left) - zero.left, bend: (voice.right + field.left) / 2 - zero.left, end: sheet.left - zero.left,
        ends: { from: Array.from({ length: THREADS }, (_, i) => under[Math.min(i, under.length - 1)] as number), to: target.top + target.height / 2 - zero.top },
      };
    };

    const paint = (now: Ends, place: NonNullable<ReturnType<typeof measure>>) => {
      paths.forEach((path, i) => path.setAttribute("d", tube(place.start, now.from[i] as number, place.end - 10, now.to, place.bend)));
      ring?.setAttribute("transform", `translate(${place.end} ${now.to})`);
      ramp?.setAttribute("x1", String(place.start));
      ramp?.setAttribute("x2", String(place.end));
      shown.current = now;
    };

    const settle = () => { const place = measure(); art.toggleAttribute("data-off", !place); if (place) paint(place.ends, place); };

    const place = measure(), before = shown.current;
    cancelAnimationFrame(frame.current);
    if (!place || still.matches) settle();
    else if (!before) {
      settle();
      for (const path of paths) {
        const length = path.getTotalLength();
        path.animate([{ strokeDasharray: `${length}`, strokeDashoffset: length }, { strokeDasharray: `${length}`, strokeDashoffset: 0 }], { duration: DRAW, easing: "cubic-bezier(.3,0,.2,1)" });
      }
      ring?.animate([{ opacity: 0 }, { opacity: 0, offset: 0.8 }, { opacity: 1 }], { duration: DRAW });
    } else {
      art.removeAttribute("data-off");
      const began = performance.now();
      const step = (time: number) => {
        const t = ease(Math.min(1, Math.max(0, (time - began) / SWING)));
        paint({ from: place.ends.from.map((y, i) => (before.from[i] as number) + (y - (before.from[i] as number)) * t), to: before.to + (place.ends.to - before.to) * t }, place);
        if (t < 1) frame.current = requestAnimationFrame(step);
      };
      frame.current = requestAnimationFrame(step);
    }

    let width = box.clientWidth, height = box.clientHeight;
    const watch = new ResizeObserver(() => {
      if (box.clientWidth === width && box.clientHeight === height) return;
      width = box.clientWidth; height = box.clientHeight;
      cancelAnimationFrame(frame.current); settle();
    });
    watch.observe(box);
    void document.fonts?.ready.then(() => { if (shown.current && !frame.current) settle(); });
    return () => { watch.disconnect(); cancelAnimationFrame(frame.current); };
  }, [chosen, line]);

  const quote = (id: string) => {
    const spoken = SPOKEN.find(s => s.id === id);
    return spoken ? ui.source(ui[spoken.who], spoken.time, spoken.text[lang]) : "";
  };

  return (
    <div className="trace" ref={root}>
      <svg className="trace-thread" ref={svg} aria-hidden="true" data-off="">
        <defs>
          <linearGradient id={gradient} gradientUnits="userSpaceOnUse">
            <stop offset="0" className="stop-voice" /><stop offset=".55" className="stop-mid" /><stop offset="1" className="stop-record" />
          </linearGradient>
        </defs>
        {Array.from({ length: THREADS }, (_, i) => <path key={i} stroke={`url(#${gradient})`} />)}
        <g><circle r="9" className="ring" /><circle r="3.6" className="dot" /></g>
      </svg>

      <section className="trace-said" data-voice="" aria-labelledby={`${gradient}-said`}>
        <h2 id={`${gradient}-said`}>{ui.said}</h2>
        <ol>
          {SPOKEN.map((spoken, i) => (
            <li key={spoken.id} data-on={line.from.includes(spoken.id) || undefined} data-small-talk={spoken.smallTalk}>
              <svg className="wave" data-wave="" viewBox="0 0 34 78" preserveAspectRatio="none" aria-hidden="true">
                {bars(i).map((w, k) => <rect key={k} x={34 - w} y={k * 6 + 1.5} width={w} height="3" rx="1.5" />)}
              </svg>
              <div>
                <p className="who">{ui[spoken.who]} <time>{spoken.time}</time></p>
                <p className="words"><q data-spoken={spoken.id}>{spoken.text[lang]}</q></p>
                {spoken.smallTalk && <p className="aside">{ui.smallTalk}</p>}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="trace-written" data-record="" aria-labelledby={`${gradient}-written`}>
        <div className="sheet">
          <header><h2 id={`${gradient}-written`}>{ui.written}</h2><p className="draft">{ui.draft}</p></header>
          {NOTE.map(section => (
            <div className="note-section" key={section.id}>
              <h3>{section.title[lang]}</h3>
              {section.lines.length === 0 ? <p className="empty">{ui.empty}</p> : (
                <ul>
                  {section.lines.map(item => (
                    <li key={item.id}>
                      <button type="button" data-line={item.id} aria-pressed={item.id === chosen} onClick={() => { choose(item.id); touch(true); }}>
                        {item.text[lang]}
                      </button>
                      {item.id === chosen && <div className="here" aria-hidden="true">{item.from.map(id => <p key={id}>{quote(id)}</p>)}</div>}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>
      <p className="sr" aria-live="polite">{touched ? ui.announce(line.text[lang], line.from.map(quote).join(" ")) : ""}</p>
    </div>
  );
}
