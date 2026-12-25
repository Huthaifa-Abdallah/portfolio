# Personal Portfolio · Huthaifa Abdallah

Static portfolio site for Huthifa Tabanjah. Built with [Astro](https://astro.build) + [Tailwind CSS v4](https://tailwindcss.com). English + Arabic (RTL), dark/light mode, zero client-side frameworks.

## Highlights

- English and Arabic pages with right-to-left support.
- Light and dark themes, a projects section, and a writing section.
- A configurable competitive-programming section with optional Codeforces integration.

## Getting started

Clone the repository and install its dependencies:

```sh
git clone https://github.com/Huthaifa-Abdallah/portfolio.git
cd portfolio
npm ci
npm run dev
```

## Commands

Requires Node ≥ 20 (a `mise.toml` pins Node 22 if you use mise).

| Command           | Action                                   |
| ----------------- | ---------------------------------------- |
| `npm install`     | Install dependencies                     |
| `npm run dev`     | Dev server at `localhost:4321`           |
| `npm run build`   | Production build to `./dist/`            |
| `npm run preview` | Preview the production build locally     |

## Where things live

- `src/site.config.ts` — name, links, email, CV path, Codeforces handle (set it to enable the live rating card)
- `src/i18n/ui.ts` — every user-facing string, English and Arabic
- `src/content/posts/` — writing (markdown; `draft: true` hides a post)
- `public/cv/` — the downloadable CV PDF
- `astro.config.mjs` — site URL (update after deploy / when you buy a domain)

## Languages

- `/` — English (LTR)
- `/ar/` — Arabic (RTL)

Deployment instructions: see `DEPLOY.md` (added at the end of the build process).
