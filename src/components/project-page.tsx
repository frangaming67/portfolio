/* eslint-disable @next/next/no-img-element */
import { projects } from "@/content/projects";
import type { Lang, Media, Project } from "@/content/types";
import { homeHref, projectHref, statusLabel, ui } from "@/content/ui";
import { Arrow } from "./arrow";
import { srcSet } from "./srcset";

/**
 * A case study on the kit's system: the dealt split hero with the project's
 * cover, then the write-up and the screens. These sections grow with their
 * text (`.case` in page.css); only the home page is held to one screen each.
 */
export function ProjectPage({ project: p, lang }: { project: Project; lang: Lang }) {
  const t = ui(lang);
  const index = projects.findIndex((x) => x.slug === p.slug);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const shots = p.gallery;

  return (
    <>
      <section className="hero hero--split" data-enter aria-labelledby="hero-h">
        <div className="wrap">
          <div className="hero-text grid hero__grid">
            <div className="hero__text span-5">
              <p className="hero-notice">
                {p.kind[lang]} · {statusLabel[p.status][lang]} · {p.year}
              </p>
              <h1 id="hero-h">{p.name}</h1>
              <p className="hero__lead">{p.tagline[lang]}</p>
              <div className="btn-row">
                {p.demo && (
                  <a className="btn btn--primary" href={p.demo} rel="noopener noreferrer">
                    {t.project.demo}
                    <Arrow />
                  </a>
                )}
                {!p.repo.private && (
                  <a className={`btn ${p.demo ? "btn--secondary" : "btn--primary"}`} href={p.repo.url} rel="noopener noreferrer">
                    {t.project.repo}
                  </a>
                )}
              </div>
              {p.repo.private && <p className="t-small muted case__note">{t.project.privateRepo}</p>}
            </div>
            <div className="hero__media span-6 start-7">
              {p.cover ? (
                <Shot media={p.cover} lang={lang} priority />
              ) : (
                <div className="case__icon">
                  <img src={`/assets/icons/${p.stack[0].toLowerCase()}.svg`} alt={p.stack[0]} width={160} height={160} />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section case" aria-label={t.project.problem}>
        <div className="wrap grid grid--top">
          <div className="span-6 case__col">
            <Block title={t.project.problem} text={p.problem[lang]} />
            <Block title={t.project.solution} text={p.solution[lang]} />
            <Block title={t.project.role} text={p.role[lang]} />
            {p.collaboration && (
              <p className="case__team">
                {t.project.teamWith}{" "}
                <a className="link" href={p.collaboration.ownerUrl} rel="noopener noreferrer">{p.collaboration.owner}</a>.{" "}
                {p.collaboration.share[lang]}
              </p>
            )}
          </div>
          <div className="span-6 start-7 case__col">
            <List title={t.project.highlights} items={p.highlights[lang]} />
            <List title={t.project.decisions} items={p.decisions[lang]} />
            <List title={t.project.facts} items={p.facts[lang]} />
            <div className="case__block">
              <h2>{t.project.stack}</h2>
              <p>{p.stack.join(", ")}</p>
            </div>
            {p.next && <Block title={t.project.next} text={p.next[lang]} />}
          </div>
        </div>
      </section>

      {shots.length > 0 && (
        <section className="section case" aria-label={t.project.gallery}>
          <div className="wrap">
            <div className="section-head">
              <h2>{t.project.gallery}</h2>
            </div>
            <div className="grid grid--top case__shots">
              {shots.map((m) => (
                <div key={m.src} className={m.frame === "phone" ? "span-3 case__phone" : "span-6"}>
                  <Shot media={m} lang={lang} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section case case--pager" aria-label={t.project.back}>
        <div className="wrap grid grid--top">
          <a className="card span-6 case__pager" href={projectHref(lang, prev.slug)}>
            <span className="t-label muted">{t.project.prev}</span>
            <span className="t-card">{prev.name}</span>
          </a>
          <a className="card span-6 start-7 case__pager" href={projectHref(lang, next.slug)}>
            <span className="t-label muted">{t.project.nextProject}</span>
            <span className="t-card">{next.name}</span>
          </a>
          <p className="span-12">
            <a className="link" href={`${homeHref(lang)}#projects`}>{t.project.back}</a>
          </p>
        </div>
      </section>
    </>
  );
}

function Shot({ media, lang, priority = false }: { media: Media; lang: Lang; priority?: boolean }) {
  return (
    <img
      className="case__img"
      src={media.src}
      srcSet={srcSet(media)}
      sizes="(max-width: 1023px) 100vw, 640px"
      alt={media.alt[lang]}
      width={media.width}
      height={media.height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      data-source="client"
      data-subject={media.alt.en}
    />
  );
}

function Block({ title, text }: { title: string; text: string }) {
  return (
    <div className="case__block">
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div className="case__block">
      <h2>{title}</h2>
      <ul className="rows">
        {items.map((it) => (
          <li key={it}><p>{it}</p></li>
        ))}
      </ul>
    </div>
  );
}
