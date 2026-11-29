/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from "react";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import type { Lang } from "@/content/types";
import { homeHref, mailto, projectHref, ui } from "@/content/ui";
import { Arrow } from "./arrow";
import { srcSet } from "./srcset";

/**
 * Page chrome shared by every route, built from the taste-skill starter:
 * the fixed nav (nav-centre), main, and footer.closing (close-photo over
 * footer-dark). `altHref` is this page in the other language. Links are plain
 * <a> so each page loads whole and the kit runs on it.
 */
export function Shell({ lang, altHref, children }: { lang: Lang; altHref: string; children: ReactNode }) {
  const t = ui(lang);
  const home = homeHref(lang);
  const solo = projects.filter((p) => !p.collaboration);
  const team = projects.filter((p) => p.collaboration);
  const otherLang = lang === "en" ? "es" : "en";

  return (
    <>
      <header className="nav nav--centre">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">{t.nav.skip}</a>
          <a className="nav__logo" href={`${home}#top`}>
            <span className="mark mark--initial" aria-hidden="true">F</span>
            {site.name}
          </a>
          <nav className="nav__links" aria-label={t.nav.main}>
            <div className="nav__item">
              <a className="nav__link" href={`${home}#projects`}>
                {t.nav.projects}{" "}
                <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <div className="nav__menu">
                <div className="wrap grid">
                  <MenuCol label={lang === "en" ? "On my own" : "Solo"} items={solo} lang={lang} />
                  <MenuCol label={lang === "en" ? "In a team" : "En equipo"} items={team} lang={lang} />
                </div>
              </div>
            </div>
            <div className="nav__item"><a className="nav__link" href={`${home}#work`}>{t.nav.work}</a></div>
            <div className="nav__item"><a className="nav__link" href={`${home}#stack`}>{t.nav.stack}</a></div>
            <div className="nav__item"><a className="nav__link" href={`${home}#about`}>{t.nav.about}</a></div>
          </nav>
          <div className="nav__actions">
            <a className="nav__link" href={altHref} hrefLang={otherLang} lang={otherLang}>{t.nav.other}</a>
            <a className="btn btn--primary" href={mailto(lang, site.email)}>{t.action}</a>
          </div>
          <button className="nav__toggle" type="button" aria-expanded="false" aria-label={t.nav.menu}>
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>

      <main id="top">{children}</main>

      <footer className="footer closing footer--dark ground-inverse" id="contact" aria-labelledby="close-h">
        <div className="wrap">
          <div className="closing__cta close--photo">
            <div className="section-head--split">
              <div>
                <h2 id="close-h">{t.close.title}</h2>
                <p className="t-lead">{t.close.line}</p>
              </div>
              <a className="btn btn--primary" href={mailto(lang, site.email)}>
                {t.action}
                <Arrow />
              </a>
            </div>
            <div className="close__media">
              <img
                src="/projects/frontdesk-ai/dashboard.webp"
                srcSet={srcSet({ src: "/projects/frontdesk-ai/dashboard.webp", width: 2000, frame: "browser" })}
                sizes="(max-width: 639px) 800px, 1280px"
                alt={t.close.imageAlt}
                width={2000}
                height={1250}
                loading="lazy"
                style={{ ["--pos" as string]: "50% 42%" }}
                data-source="client"
                data-subject="the FrontDesk AI lead dashboard"
              />
            </div>
          </div>
          <div className="closing__links">
            <div className="grid">
              <div className="span-4 stack-4">
                <a className="footer__mark" href={`${home}#top`}>{site.name}</a>
                <p className="footer__lede">{t.footer.lede}</p>
              </div>
              <FootCol label={lang === "en" ? "On my own" : "Solo"} items={solo} lang={lang} />
              <FootCol label={lang === "en" ? "In a team" : "En equipo"} items={team} lang={lang} />
              <div className="span-2 footer__col">
                <h3>{t.footer.contact}</h3>
                <ul>
                  <li><a href={mailto(lang, site.email)}>{t.footer.email}</a></li>
                  <li><a href={site.github} rel="noopener noreferrer">GitHub</a></li>
                  <li><a href={site.linkedin} rel="noopener noreferrer">LinkedIn</a></li>
                </ul>
              </div>
              <div className="span-2 footer__col">
                <h3>{t.footer.language}</h3>
                <ul>
                  <li><a href={altHref} hrefLang={otherLang} lang={otherLang}>{t.nav.other}</a></li>
                </ul>
              </div>
            </div>
            <div className="footer__legal">
              <span>&copy; 2026 {site.name}. {t.footer.trademarks}</span>
              <details className="credits">
                <summary>{t.footer.credits}</summary>
                <p>
                  <a href="https://commons.wikimedia.org/wiki/File:La_parte_m%C3%A1s_moderna_de_la_Ciudad_de_Mendoza..jpg" rel="noopener noreferrer">
                    {t.footer.creditsList}
                  </a>
                </p>
              </details>
            </div>
          </div>
        </div>
      </footer>

      {/* the phone bar: system.js shows it once the hero's button has scrolled away */}
      <nav className="actionbar" aria-label={lang === "en" ? "Quick actions" : "Acciones rápidas"}>
        <a className="btn btn--primary" href={mailto(lang, site.email)}>{t.action}</a>
      </nav>
    </>
  );
}

function FootCol({ label, items, lang }: { label: string; items: typeof projects; lang: Lang }) {
  return (
    <div className="span-2 footer__col">
      <h3>{label}</h3>
      <ul>
        {items.map((p) => (
          <li key={p.slug}><a href={projectHref(lang, p.slug)}>{p.name}</a></li>
        ))}
      </ul>
    </div>
  );
}

function MenuCol({ label, items, lang }: { label: string; items: typeof projects; lang: Lang }) {
  return (
    <div className="menu-col span-3">
      <p className="t-label">{label}</p>
      {items.map((p) => (
        <a key={p.slug} href={projectHref(lang, p.slug)}>
          {p.name}
          <span>{p.kind[lang]}</span>
        </a>
      ))}
    </div>
  );
}
