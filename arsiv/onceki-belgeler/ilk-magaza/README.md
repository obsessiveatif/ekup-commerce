# EKÜP Coffee — U.S. storefront

*Türkçe: [docs/tr/BENIOKU.md](docs/tr/BENIOKU.md)*

**Premium. And accessible.** A cinematic, glass-styled storefront for EKÜP's U.S. launch: an opening globe that turns from the visitor's own region to Turkey, a scroll-paced hero film with "why it's premium" chapters, a four-coffee collection, a glass-folder shopping bag, a brew guide, legal pages and ready-to-connect endpoints.

The site ships **without a payment system, database or analytics**. Every backend touchpoint is a single configurable endpoint, so your team can plug in Shopify (reference functions included) or any other system.

| | |
|---|---|
| Stack | Astro 7 (static output), React 19 islands, TypeScript, GSAP, Three.js (globe only) |
| Output | Plain static files in `dist/`. Host anywhere: Netlify, Vercel, Cloudflare Pages, S3 + CloudFront, Nginx |
| Node | 22.19 or later |
| Pages | `/` `/story/` `/products/` `/contact/` `/legal/{privacy,terms,shipping,returns,cookies,accessibility}/` `/preview/` (internal) `/sitemap.xml` `/robots.txt` |

## Quick start

```sh
npm ci
cp .env.example .env      # optional: everything works in demo mode without it
npm run dev               # http://127.0.0.1:4321
npm run build             # static site in dist/
npm run preview
```

## Where to change things

| What | File |
|---|---|
| Endpoints, company details, feature flags | [`src/config/store.config.js`](src/config/store.config.js) or `.env` |
| The only code that calls a backend | [`src/scripts/commerce-adapter.js`](src/scripts/commerce-adapter.js) |
| Products and prices | [`src/scripts/products.js`](src/scripts/products.js) |
| Hero film files, scroll stops and chapter words | [`src/scripts/film-copy.js`](src/scripts/film-copy.js) |
| "Why it tastes different" section | [`src/components/PremiumPoints.astro`](src/components/PremiumPoints.astro) |
| Policy text | [`src/data/legal.js`](src/data/legal.js) |
| Glass look and motion | [`src/styles/glass.css`](src/styles/glass.css), [`src/scripts/motion.js`](src/scripts/motion.js) |
| Shopping bag (glass folder) | [`src/components/cart/GlassBag.tsx`](src/components/cart/GlassBag.tsx), [`src/components/ui/glass-folder-cards.tsx`](src/components/ui/glass-folder-cards.tsx) |
| Reference serverless endpoints | [`netlify/`](netlify/) and [`netlify.toml`](netlify.toml) |

## Documentation

- [Features](docs/FEATURES.md) — everything the site does, page by page.
- [Integration guide & endpoint list](docs/INTEGRATION.md) — what to connect, request/response shapes, Shopify step by step, domains, IP-based market routing, DNS.
- [Legal pages](docs/LEGAL.md) — how they were written and what your counsel must confirm.
- [Hero film](docs/FILM.md) — swapping in a new cut, and every prompt used to make the films.
- [Claims to verify](docs/CLAIMS-TO-VERIFY.md) — marketing statements that need supplier evidence.
- [Launch checklist](docs/LAUNCH-CHECKLIST.md) — the go-live list, in order.
- Presentation: the Turkish and English hand-off deck is shared separately.
- **Türkçe belgeler:** [docs/tr/](docs/tr/BENIOKU.md)

## Status

Design, front-end, legal templates and endpoint contracts are complete. Before launch your team must: set your prices, have your lawyer review the policies, fill company details, connect checkout, verify the product claims, and place the final film. See the [launch checklist](docs/LAUNCH-CHECKLIST.md).
