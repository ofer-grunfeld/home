# Ofer Grunfeld Law Firm Launchpad (Front-End)

Single-page, front-end only React application for a landing page website.

## Features

- Single-page layout with synchronized top nav + sticky tab navigation
- English/Hebrew language toggle with full RTL/LTR layout switching
- Light/Dark mode toggle with `localStorage` persistence
- Hero, About, Forensic Services, Testimonials, Contact, and Footer sections
- Contact modal with WhatsApp / Email / SMS / Phone actions
- Mini popups for phone options and maps (Google Maps / Waze)
- Keyword-based bilingual search overlay with weighted matching
- Responsive design for mobile, tablet, and desktop

## Stack

- React 18
- Vite 5
- Framer Motion
- Custom CSS (no backend)

## Run

```bash
bun install
bun run dev
```

## Build

```bash
bun run build
bun run preview
```

`build` runs the normal Vite build, then a small SSR build of `src/entry-server.tsx`, then
`scripts/prerender.mjs`, which writes the full page as static HTML: Hebrew at `dist/index.html` (`/`)
and English at `dist/en/index.html` (`/en/`). Search engines and AI crawlers that do not run JavaScript
see the whole page. Per-language title, description, canonical, hreflang, Open Graph tags and
JSON-LD (LegalService, Person, WebSite, FAQPage) come from `src/seo.ts`; all visible text, including
the FAQ, lives in `src/components/LanguageContext.tsx`.

## SEO files

`public/` holds `robots.txt`, `sitemap.xml`, `llms.txt`, `404.html` (also turns off the Pages SPA
fallback, so unknown URLs return a real 404), `_headers` (long cache for hashed assets, noindex on
`ofergrunfeld.pages.dev`), the favicons and `og.jpg` (share image). Update `<lastmod>` in
`sitemap.xml` when the content changes.

## Hosting

- Live site: https://ofergrunfeld.com, on Cloudflare Pages (project `ofergrunfeld` in Ofer's Cloudflare account). Every push to `main` deploys automatically. Build: `npm run build`, output `dist`.
- The old GitHub Pages URL (ofer-grunfeld.github.io/home) only serves `redirect/` until 2027-06-17, then gets turned off.

## Notes

- Contact details can be edited in:
  - `src/components/LanguageContext.tsx` (`contactData` object)
- Opening hours are not in the JSON-LD on purpose: the site says Sun-Thu 09:00-18:00 and the Google
  Business Profile says 09:00-17:00. Add `openingHoursSpecification` in `src/seo.ts` once settled.
- Main styling is in:
  - `src/styles.css`
