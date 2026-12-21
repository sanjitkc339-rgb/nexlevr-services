# Nexlevr — Services Section Rebuild

**Quest 01 · Nexlevr AI-Native Full-Stack internship** — "Rebuild a Nexlevr section":
copy one section of [nexlevr.app](https://www.nexlevr.app) from scratch in Next.js + Tailwind CSS and keep it responsive down to phone width.

This repo rebuilds the **"Four practices. One studio."** services section — the four expanding practice cards (*Automate, Elevate, Amplify, Build*).

| | |
| --- | --- |
| **Live (Vercel, Hobby plan)** | https://nexlevr-services.vercel.app/ |
| **Mirror (GitHub Pages)** | https://sanjitkc339-rgb.github.io/nexlevr-services/ |
| **Original section** | https://www.nexlevr.app/#services |
| **Stack** | Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · TypeScript |

![Desktop preview](docs/preview-desktop.png)

![Mobile preview](docs/preview-mobile.png)

## What's inside

- **Desktop (1024px+)** — four cards in a row. The active card grows (`flex-grow: 4.4` vs `1`) over 700ms with a soft red corner glow, its big gradient wordmark, tagline, description, capability pills and links sliding in. Collapsed cards stay as rails with the practice name set vertically. Switch cards by hover, click, `Tab` focus, or `Enter` / `Space`.
- **Mobile & tablet** — the same four practices become a vertical accordion. One card is open at a time, expands with a `grid-template-rows` transition, and the `+` badge rotates into a red `×`.
- **Scroll reveal** — eyebrow line scales in, headline words rise one by one out of a mask, and the cards fade up once the section enters the viewport (IntersectionObserver, runs once). All motion is disabled under `prefers-reduced-motion`.
- **Header & footer** — frosted pill navigation with a working mobile menu (`Esc` closes it), plus a short credit footer.
- **Matched light palette** — sampled from the live site: sand `#f3ebe1`, paper `#f6f3ee`, ink `#17140f`, brand red `#d23434`, and the wordmark gradient `#a8211a → #d7372a → #ea6a2a` on a faint dot grid.
- **Typography** — Satoshi (self-hosted via `next/font/local`, from Fontshare), Instrument Serif for the italic accent, Geist Mono for labels (both via `next/font/google`).
- **Accessibility** — real `<button>` elements with `aria-expanded` / `aria-controls` on mobile, keyboard-operable cards with `aria-expanded` on desktop, off-screen panels are `inert` and their links removed from the tab order, visible focus rings.

| Hover state | Mobile menu |
| --- | --- |
| ![Hover state](docs/preview-desktop-hover.png) | ![Mobile menu](docs/preview-mobile-menu.png) |

## Run it locally

```bash
npm install
npm run dev
# http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

Lint:

```bash
npm run lint
```

## Project structure

```
app/
  fonts/                 Satoshi woff2 files (400 / 500 / 700 / 900)
  globals.css            Tailwind v4 theme tokens, red gradient text, reveal + ripple keyframes
  layout.tsx             Fonts and metadata
  page.tsx               Header + services section + credit footer
components/
  SiteHeader.tsx         Frosted pill nav with mobile dropdown
  ServicesSection.tsx    The rebuilt section (desktop expanding cards + mobile accordion)
lib/
  site.ts                Links, base path, nav items
public/
  nexlevr-mark.png       Nexlevr wordmark
  nexlevr-symbol.png     Favicon
.github/workflows/
  deploy-pages.yml       Builds a static export and deploys to GitHub Pages
```

## Deployment

- **Vercel (live now, Hobby plan)** — https://nexlevr-services.vercel.app/ is deployed with `npx vercel deploy --prod`. To auto-deploy on every push, connect the repo from **Vercel → Project → Settings → Git** (installs the Vercel GitHub App) or import it at [vercel.com/new](https://vercel.com/new). The regular Next.js build is used, so `output: "export"` stays off and no environment variables are required.
- **GitHub Pages (mirror)** — every push to `main` runs [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml). The workflow builds with `STATIC_EXPORT=true` and `NEXT_PUBLIC_BASE_PATH=/nexlevr-services`, then publishes `out/` via GitHub Pages.

## Notes

- This is an unofficial rebuild made for the Nexlevr internship quest. The original design, copy and brand assets belong to [Nexlevr](https://www.nexlevr.app); not affiliated with or endorsed by Nexlevr.
- "Learn more" links and the header nav point to the matching pages on nexlevr.app so the demo stays connected to the real site.
