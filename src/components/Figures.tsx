import { FIGURES, publishable, type Figure } from "../content/claims";
import type { Lang } from "../content/lang";

/** Shows approved figures. Without any it shows nothing at all, and the page has to look finished like that. */
export function Figures({ lang, figures = FIGURES }: { lang: Lang; figures?: Figure[] }) {
  const ready = figures.filter(publishable);
  if (!ready.length) return null;
  const date = (day: string) => new Intl.DateTimeFormat(lang === "de" ? "de-DE" : "en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(day));
  return (
    <dl className="figures">
      {ready.map(f => (
        <div key={f.id}><dt>{f.what[lang]}</dt><dd className="figure">{f.value[lang]}</dd>
          <dd>{lang === "de"
            ? `Gemessen an eigenen Testgesprächen (aufgezeichnet, nachgestellt und synthetisch), ${date(f.measuredOn)}, ${f.sampleSize} Messungen, Version ${f.release}. ${f.conditions.de} Keine klinische Studie.`
            : `Measured on our own test consultations (recorded, role-played and synthetic), ${date(f.measuredOn)}, ${f.sampleSize} measurements, version ${f.release}. ${f.conditions.en} Not a clinical trial.`}</dd></div>
      ))}
    </dl>
  );
}
