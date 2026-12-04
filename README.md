# Francisco Basigalup — Portfolio

> **Don't take my word for it. Run it.**

My personal site: every project I've built, told as honest case studies, in English (`/`) and Spanish (`/es/`).

**Live:** [franciscobasigalup.vercel.app](https://franciscobasigalup.vercel.app)

Built with Next.js 16 (App Router, static export), React 19, TypeScript and Tailwind CSS 4. No backend, no database, no tracking: `npm run build` produces plain HTML, CSS and JS in `out/`.

## Deploy

**Vercel (recommended):** import the repo at vercel.com and accept the defaults. The production URL is detected automatically for social-share cards. With a custom domain, set `NEXT_PUBLIC_SITE_URL=https://your-domain` in the project's environment variables.

**GitHub Pages or any static host:** build with your public URL, `NEXT_PUBLIC_SITE_URL=https://your-domain npm run build`, then upload `out/`. Without it, share cards, hreflang links and the sitemap point to `http://localhost:3000`. A GitHub Pages *project* site (served under `/repo-name/`) also needs `basePath: "/repo-name"` in `next.config.ts`; a user site (`username.github.io`) does not.

## Structure

```
src/
  app/                 routes: / and /projects/[slug] (English), /es and /es/projects/[slug] (Spanish)
  components/          home sections, case-study page, project grid, device frames
  content/             all site copy and data
public/projects/       screenshots and diagrams
```
