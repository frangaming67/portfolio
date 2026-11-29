/* eslint-disable @next/next/no-img-element */
import { languages, projects, slugByName, tools, type StackItem } from "@/content/projects";
import { site } from "@/content/site";
import type { Lang } from "@/content/types";
import { mailto, projectHref, ui } from "@/content/ui";
import { Arrow } from "./arrow";
import { srcSet } from "./srcset";

/*
  type: service (taste-skill, kind service, site-kind other)
  deal: hero split, nav nav-centre, close close-photo, footer footer-dark, rhythm space,
        buttons solid, mark initial, palette cool-grey-cobalt, type newsreader
        (red-hat, the second pairing, fails the hero-lines stress test too: kept the first, waived)
  moments: photo-chapters in #projects (all five projects in the space of one section),
           picture-develops in #work (the step-by-step screen develops as it arrives)
*/
export function Home({ lang }: { lang: Lang }) {
  return (
    <>
      <Hero lang={lang} />
      <Projects lang={lang} />
      <Work lang={lang} />
      <Stack lang={lang} />
      <About lang={lang} />
    </>
  );
}

function Hero({ lang }: { lang: Lang }) {
  const t = ui(lang);
  return (
    <section className="hero hero--split" data-enter aria-labelledby="hero-h">
      <div className="wrap">
        <div className="hero-text grid hero__grid">
          <div className="hero__text span-5">
            <h1 id="hero-h">{t.hero.title}</h1>
            <p className="hero__lead">{t.hero.lead}</p>
            <div className="btn-row">
              <a className="btn btn--primary" href={mailto(lang, site.email)}>
                {t.action}
                <Arrow />
              </a>
              <a className="btn btn--secondary" href="#projects">{t.hero.second}</a>
            </div>
          </div>
          <div className="hero__media span-6 start-7">
            <img
              src="/projects/frontdesk-ai/chat.webp"
              srcSet={srcSet({ src: "/projects/frontdesk-ai/chat.webp", width: 2000, frame: "browser" })}
              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 100vw, 1150px"
              alt={projects.find((p) => p.slug === "frontdesk-ai")?.gallery[0]?.alt[lang] ?? ""}
              width={2000}
              height={1250}
              style={{ ["--ly-pos" as string]: "92% 0%" }}
              fetchPriority="high"
              data-source="client"
              data-subject="FrontDesk AI guided chat"
            />
            <div className="ly-float">
              <div className="ly-float__row">
                <span className="ly-live">{t.hero.floatLive}</span>
                <span>{t.hero.floatWhere}</span>
              </div>
              <div className="ly-float__title">{t.hero.floatTitle}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Projects({ lang }: { lang: Lang }) {
  const t = ui(lang);
  const main = projects.filter((p) => p.summary && p.cover);
  return (
    <section className="section" id="projects" data-moment="photo-chapters" aria-labelledby="projects-h">
      <div className="wrap mo-ph">
        <div className="mo-ph__head">
          <h2 id="projects-h">{t.projects.title}</h2>
          <p>{t.projects.lead}</p>
        </div>
        <ol className="mo-ph__list">
          {main.map((p) => (
            <li key={p.slug} className="mo-ph__ch">
              <figure className="mo-ph__pic">
                <img
                  src={p.cover!.src}
                  srcSet={srcSet(p.cover!)}
                  sizes="(max-width: 639px) 800px, 1280px"
                  alt={p.cover!.alt[lang]}
                  width={p.cover!.width}
                  height={p.cover!.height}
                  loading="lazy"
                  data-source="client"
                  data-subject={`${p.name} screen`}
                />
              </figure>
              <h3>{p.name}</h3>
              <p>{p.summary![lang]}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Work({ lang }: { lang: Lang }) {
  const t = ui(lang);
  const mv = projects.find((p) => p.slug === "mathvoice");
  const shot = mv?.gallery.find((m) => m.src.endsWith("algebra.webp"));
  return (
    <section className="section g2m" id="work" aria-labelledby="work-h">
      <div className="wrap grid grid--top">
        <div className="span-6">
          <div className="section-head">
            <h2 id="work-h">{t.work.title}</h2>
            <p>{t.work.lead}</p>
          </div>
          <ul className="rows">
            {t.work.steps.map((s) => (
              <li key={s.name}>
                <span className="rows__name">{s.name}</span>
                <p>{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
        {shot && (
          <figure className="develop span-6 start-7" data-moment="picture-develops">
            <img
              src={shot.src}
              alt={shot.alt[lang]}
              width={shot.width}
              height={shot.height}
              loading="lazy"
              data-source="client"
              data-subject="MathVoice step-by-step algebra"
            />
          </figure>
        )}
      </div>
    </section>
  );
}

function Stack({ lang }: { lang: Lang }) {
  const t = ui(lang);
  const items: StackItem[] = [...languages, ...tools];
  return (
    <section className="section" id="stack" aria-labelledby="stack-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="stack-h">{t.stack.title}</h2>
          <p>{t.stack.lead}</p>
        </div>
        <div className="ic-grid ic-grid--mosaic ic-grid--cols-2 ic-grid--cols-4">
          {items.map((it) => {
            const only = it.where.length === 1 ? slugByName[it.where[0]] : undefined;
            const body = (
              <>
                <span className={`ic-tile ic-tile--40${it.wide ? " ic-tile--wide" : ""}`}>
                  <img className={`ic ic-40${it.wide ? " ic-wide" : ""}`} src={`/assets/icons/${it.icon}.svg`} alt="" width={40} height={40} loading="lazy" />
                </span>
                <span>
                  <span className="ic-cell__name">{it.name}</span>
                  <span className="ic-cell__meta">{it.where.join(", ")}</span>
                </span>
              </>
            );
            return only ? (
              <a key={it.name} className="ic-cell" href={projectHref(lang, only)}>{body}</a>
            ) : (
              <div key={it.name} className="ic-cell">{body}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function About({ lang }: { lang: Lang }) {
  const t = ui(lang);
  return (
    <section className="section g2m" id="about" aria-labelledby="about-h">
      <div className="wrap grid grid--top">
        <div className="span-6">
          <div className="section-head">
            <h2 id="about-h">{t.about.title}</h2>
          </div>
          <p className="t-lead measure about__body">{t.about.body}</p>
          <p className="t-label about__label">{t.about.recordsTitle}</p>
          <ul className="rows">
            {t.about.records.map((r) => (
              <li key={r.name}>
                <span className="rows__name">{r.name}</span>
                <span className="rows__value tabular">{r.year}</span>
              </li>
            ))}
          </ul>
        </div>
        <figure className="about__photo span-6 start-7">
          {/* stand-in: Francisco's own portrait goes here */}
          <img
            src="/assets/img/photo-f25093651-960.jpg"
            srcSet="/assets/img/photo-f25093651-960.jpg 960w, /assets/img/photo-f25093651-1920.jpg 1920w"
            sizes="(min-width: 640px) and (max-width: 1023px) 1920px, 960px"
            alt={t.about.photoAlt}
            width={960}
            height={500}
            loading="lazy"
            data-source="stand-in"
            data-subject="Mendoza city and the Andes"
          />
        </figure>
      </div>
    </section>
  );
}
