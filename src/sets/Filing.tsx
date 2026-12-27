import { useEffect, useRef } from "react";
import type { Lang } from "../content/lang";
import { WORDS } from "../content/visit-words";
import { NOTE, SPOKEN } from "../content/visit";

/** The same condition as in index.css: only then the stage stands still while the reader scrolls. */
const MOVES = "(min-width: 53.8125em) and (min-height: 42.5em) and (prefers-reduced-motion: no-preference)";
const between = (p: number, from: number, to: number) => Math.min(1, Math.max(0, (p - from) / (to - from)));
const smooth = (t: number) => t * t * (3 - 2 * t);

/** While the reader scrolls, spoken lines move into the note. At rest, and without script, the finished note stands there. */
export function Filing({ lang }: { lang: Lang }) {
  const ui = WORDS[lang], root = useRef<HTMLDivElement>(null);
  const serious = SPOKEN.filter(s => !s.smallTalk);

  useEffect(() => {
    const box = root.current, stage = box?.firstElementChild as HTMLElement | null;
    if (!box || !stage) return;
    const media = matchMedia(MOVES);
    const get = (selector: string) => stage.querySelector<HTMLElement>(selector);
    let waiting = 0;

    const draw = () => {
      waiting = 0;
      const area = box.getBoundingClientRect(), zero = stage.getBoundingClientRect();
      const p = media.matches ? between((parseFloat(getComputedStyle(stage).top) || 0) - area.top, 0, area.height - stage.offsetHeight) : 1;
      serious.forEach(({ id }, i) => {
        const t = between(p, 0.04 + i * 0.18, 0.24 + i * 0.18);
        const from = get(`[data-from="${id}"] q`), to = get(`[data-to="${id}"]`), fly = get(`[data-fly="${id}"]`);
        if (!from || !to || !fly) return;
        const a = from.getBoundingClientRect(), b = to.getBoundingClientRect(), k = smooth(t);
        fly.style.visibility = t > 0 && t < 1 ? "visible" : "hidden";
        fly.style.width = `${a.width + 2}px`;
        fly.style.transform = `translate(${a.left - zero.left + (b.left - a.left) * k}px, ${a.top - zero.top + (b.top - a.top) * k}px)`;
        fly.style.opacity = String(1 - between(t, 0.8, 1));
        to.style.opacity = String(between(t, 0.8, 1));
        from.toggleAttribute("data-gone", t > 0);
      });
      const done = between(p, 0.8, 0.92);
      const summary = get("[data-summary]");
      if (summary) summary.style.opacity = String(done);
      get('[data-from="parking"] q')?.toggleAttribute("data-gone", done > 0);
      stage.toggleAttribute("data-done", done === 1);
    };
    const ask = () => { if (!waiting) waiting = requestAnimationFrame(draw); };
    draw();
    addEventListener("scroll", ask, { passive: true });
    addEventListener("resize", ask);
    media.addEventListener("change", ask);
    return () => { cancelAnimationFrame(waiting); removeEventListener("scroll", ask); removeEventListener("resize", ask); media.removeEventListener("change", ask); };
  }, [lang]);

  return (
    <div className="filing" ref={root}>
      <div className="filing-stage">
        <section className="filing-said" aria-label={ui.said}>
          <h3>{ui.said}</h3>
          <ol>
            {SPOKEN.map(s => (
              <li key={s.id} data-from={s.id}>
                <p className="who">{ui[s.who]}</p>
                <p className="words"><q>{s.text[lang]}</q></p>
                {s.smallTalk && <p className="aside">{ui.smallTalk}</p>}
              </li>
            ))}
          </ol>
        </section>
        <section className="sheet" aria-label={ui.written}>
          <header><h3>{ui.written}</h3><p className="draft">{ui.draft}</p></header>
          {NOTE.map(section => (
            <div className="filing-row" key={section.id}>
              <h4>{section.title[lang]}</h4>
              <div>
                {section.lines.length === 0 && <p className="empty">{ui.empty}</p>}
                {section.lines.map(line => section.id === "summary"
                  ? <p key={line.id} data-summary="">{line.text[lang]}</p>
                  : <p key={line.id} data-to={line.from[0]}>{line.text[lang]}</p>)}
              </div>
            </div>
          ))}
        </section>
        {serious.map(s => <span className="fly" data-fly={s.id} key={s.id} aria-hidden="true">{s.text[lang]}</span>)}
      </div>
    </div>
  );
}
