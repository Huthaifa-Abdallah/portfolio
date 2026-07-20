# Deploying the site

The site is fully static (`dist/` after `npm run build`) — it can be hosted anywhere for free. Two recommended options, both with automatic deploys on every push.

**First, push the repo to GitHub** (one-time):

```bash
# create an empty repo on github.com first (e.g. "portfolio"), then:
cd ~/portfolio
git remote add origin git@github.com:Huthaifa-Abdallah/portfolio.git
git push -u origin main
```

---

## Option A — Vercel (recommended: simplest, no config)

1. Go to [vercel.com](https://vercel.com) → sign up with your GitHub account (free Hobby plan).
2. **Add New → Project** → import the `portfolio` repo.
3. Vercel auto-detects Astro (build `astro build`, output `dist/`). Change nothing. **Deploy.**
4. Your site is live at `https://<project-name>.vercel.app`. Every `git push` to `main` redeploys automatically.

After the first deploy, put the real URL into the code:
- `astro.config.mjs` → `SITE_URL`
- `public/robots.txt` → `Sitemap:` line

Commit and push — canonical URLs, hreflang, OG tags, and the sitemap now point at the right host.

## Option B — GitHub Pages

Best used as a **user site** (repo named `Huthaifa-Abdallah.github.io`) so the site lives at the domain root. Project repos (`username.github.io/portfolio/`) need a `base` path in `astro.config.mjs`, and this site's internal links assume it lives at the root — prefer the user-site repo or Vercel.

1. Create/rename the repo to `Huthaifa-Abdallah.github.io` and push `main` there.
2. Create `.github/workflows/deploy.yml` with:

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: withastro/action@v3
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - name: Deploy
        id: deployment
        uses: actions/deploy-pages@v4
```

3. Repo → **Settings → Pages** → Source: **GitHub Actions**.
4. Push; the site goes live at `https://huthaifa-abdallah.github.io`. Update `SITE_URL` + `robots.txt` as above.

---

## Custom domain guide

1. **Buy the domain** (~$10–12/year): [Cloudflare Registrar](https://www.cloudflare.com/products/registrar/) (at-cost pricing), [Porkbun](https://porkbun.com), or [Namecheap](https://www.namecheap.com). Good candidates: `huthifa.dev`, `tabanjah.dev`, `huthifa.codes`. Note: `.dev` domains are HTTPS-only — both hosts give you HTTPS automatically, so that's fine.

2. **Connect it:**

   **Vercel:** Project → Settings → Domains → Add. Then at your registrar create the DNS records Vercel shows you:
   - apex (`huthifa.dev`): `A` record → `76.76.21.21`
   - `www`: `CNAME` → `cname.vercel-dns.com`

   **GitHub Pages:** Repo → Settings → Pages → Custom domain. At the registrar: `CNAME` record `www` → `huthaifa-abdallah.github.io`, and for the apex four `A` records → `185.199.108.153`, `.109.153`, `.110.153`, `.111.153`. Also add the domain to a `public/CNAME` file so deploys keep it.

3. **Update the code** (one commit): `SITE_URL` in `astro.config.mjs`, `Sitemap:` in `public/robots.txt`. Push.

4. Wait for DNS (minutes to a few hours). Verify HTTPS works and `http://` redirects.

---

## Launch checklist

Deploy, then walk this list top to bottom:

- [ ] `SITE_URL` in `astro.config.mjs` and `public/robots.txt` point at the real URL (not `huthifa.vercel.app` placeholder)
- [ ] **OG image renders**: paste your URL into [opengraph.xyz](https://www.opengraph.xyz) or a private LinkedIn/WhatsApp message — you should see the dark card with your name and the payment flow
- [ ] **CV link works**: click "Download CV" on the live site; PDF opens. ⚠️ The current PDF predates the Amazon internship — swap in an updated CV at `public/cv/Huthifa-Tabanjah-CV.pdf` when you have one
- [ ] **Email is right**: `huthifatabangh777@gmail.com` — send yourself a test mail from the contact button
- [ ] **Mobile pass**: on a real phone — menu opens/closes, payment-flow switch flips, diagram scrolls horizontally, text readable without zoom
- [ ] **Arabic pass**: `/ar/` — everything mirrored (RTL), reads naturally, no broken layout
- [ ] **Keyboard pass**: Tab through the page — skip link appears first, every link/button reachable, focus visible
- [ ] **Dark mode**: toggle, reload — choice persists, no flash of wrong theme
- [ ] **Lighthouse**: Chrome DevTools → Lighthouse → Mobile on the deployed URL. Expect ≥95 on all four. (Run it on the deployed site, not `localhost`.)
- [ ] **Search Console**: [search.google.com/search-console](https://search.google.com/search-console) → add property → submit `sitemap-index.xml`
- [ ] Later: set `codeforcesHandle` in `src/site.config.ts` to light up the live rating card; add per-project repo links in `src/data/projects.ts`
