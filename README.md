# Ofer Grunfeld Law Firm Launchpad (Front-End)

Single-page, front-end only React application for a landing page website.

## Features

- Single page with a sticky header; a menu button at 1200px and below
- 15 languages, each at its own address (`/en/`, `/he/`, `/de/` ...), linked by the language menu in the header
- `/` sends each visitor to a language by country, English when the country has none of its own
- Hero, About, Services, Testimonials, FAQ, Contact and Footer
- Each fact (address, phone, license and so on) appears in one section only
- WhatsApp, phone, email, Google Maps and Waze links; a WhatsApp/call bar on phones
- Responsive design for mobile, tablet, and desktop

## Stack

- React 18
- Vite 5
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
`scripts/prerender.mjs`, which writes the full page of every language as static HTML
(`dist/en/index.html`, `dist/he/index.html` ...). Search engines and AI crawlers that do not run JavaScript
see the whole page. Per-language title, description, canonical, hreflang, Open Graph tags and
JSON-LD (LegalService, Person, WebSite, FAQPage) come from `src/seo.ts`; all visible text, including
the FAQ, lives in `src/strings/<language>.ts`.

## Languages

- `src/languages.ts`: the list, and the five that open first in the menu.
- `src/strings/<language>.ts`: the text. A text change goes into every file; TypeScript (`npx tsc --noEmit -p .`) reports a missing line.
- `src/reviews.ts`: client reviews in the words they were written in. Translations are in the strings files.
- `src/privacy/<language>.html`: the privacy policy, translated from `public/privacy.html` (English and Hebrew).
- `src/countries.ts`: which country gets which language. `functions/index.ts` uses it on Cloudflare, for `/` only.
  `https://ofergrunfeld.com/?country=DE` shows what a visitor from Germany gets.
- The 13 translations were made from the English and Hebrew by AI (December 2026) and no native speaker has read them yet.

## SEO files

The build writes `sitemap.xml`. `public/` holds `robots.txt`, `llms.txt`, `404.html` (also turns off the Pages SPA
fallback, so unknown URLs return a real 404), `_headers` (long cache for hashed assets, noindex on
`ofergrunfeld.pages.dev`), the favicons and `og.jpg` (share image).

## Hosting

- Live site: https://ofergrunfeld.com, on Cloudflare Pages (project `ofergrunfeld` in Ofer's Cloudflare account). Every push to `main` deploys automatically. Build: `npm run build`, output `dist`.
- The old GitHub Pages URL (ofer-grunfeld.github.io/home) only serves `redirect/` until 2027-06-17, then gets turned off.

## Notes

- Contact details can be edited in:
  - `src/components/links.ts` (phone, fax, email) and `contact.address` in `src/strings/`
- Main styling is in:
  - `src/styles.css` (navy to white tones only, no accent colour; colour and shadow tokens at the top)
