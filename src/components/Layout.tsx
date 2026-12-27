import type { ReactNode } from "react";
import type { Lang } from "../content/lang";
import { link, type Page } from "../content/pages";
import { UI } from "../content/ui";
import { find } from "../content/pages";
import { Say } from "./Say";

const MAIN = ["product", "integration", "patient-data", "partners"];
const MORE = ["testing", "about", "contact", "portal"];
const LEGAL = ["legal-notice", "privacy", "accessibility"];

const Link = ({ id, lang, page }: { id: string; lang: Lang; page: Page | null }) =>
  <a href={link(id, lang)} aria-current={page?.id === id ? "page" : undefined}>{find(id).title[lang]}</a>;

export function Layout({ page, lang, portal, children }: { page: Page | null; lang: Lang; portal: boolean; children: ReactNode }) {
  const ui = UI[lang], other: Lang = lang === "en" ? "de" : "en";
  const more = MORE.filter(id => id !== "portal" || portal);
  const logo = <img src="/medicalvox-logo.png" alt="MedicalVox" width="216" height="40" />;
  return (
    <>
      <a className="skip" href="#content">{ui.skip}</a>
      <header className="top">
        <div className="wrap">
          <a className="logo" href={link("home", lang)}>{logo}</a>
          <nav aria-label={ui.mainNav} className="wide">{MAIN.map(id => <Link key={id} id={id} lang={lang} page={page} />)}</nav>
          <div className="tools">
            {portal && <a className="wide" href={link("portal", lang)} aria-current={page?.id === "portal" ? "page" : undefined}>{find("portal").title[lang]}</a>}
            <a className="language" href={(page ?? find("home")).path[other]} hrefLang={other} lang={other} aria-label={`${ui.otherLanguageShort}, ${ui.otherLanguage}`}>{ui.otherLanguageShort}</a>
            <a className="button" href={link("demo", lang)}>{ui.bookDemo}</a>
            <details className="menu">
              <summary>{ui.menu}</summary>
              <nav aria-label={ui.menu}>{[...MAIN, ...more].map(id => <Link key={id} id={id} lang={lang} page={page} />)}</nav>
            </details>
          </div>
        </div>
      </header>
      <main id="content">{children}</main>
      <footer className="bottom">
        <div className="wrap">
          <div className="about">{logo}<p><Say id="footer-purpose" lang={lang} /></p></div>
          <nav aria-label={ui.footerNav}>{[...MAIN, ...more].map(id => <Link key={id} id={id} lang={lang} page={page} />)}</nav>
          <nav aria-label={ui.legalNav}>{LEGAL.map(id => <Link key={id} id={id} lang={lang} page={page} />)}</nav>
          <p className="quiet">{ui.noCookies}</p>
        </div>
      </footer>
    </>
  );
}
