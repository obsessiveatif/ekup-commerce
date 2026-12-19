# Features

*Türkçe: [tr/OZELLIKLER.md](tr/OZELLIKLER.md)*

## Experience

- **Opening globe.** A short WebGL globe in the brand colours. It starts over the visitor's own region (from a geo endpoint if configured, otherwise from the browser's time zone, with no network call or stored data) and turns the short way round to Turkey, where the brand roasts. Skips itself for reduced motion, slow devices or errors. Never blocks the shop.
- **Scroll-paced hero film.** One scroll, swipe or ↓ key plays exactly one chapter and the film holds at the next stop, so 4–6 deliberate gestures tell the whole story. Trackpad momentum is absorbed so one flick never skips scenes. "Skip to coffee" is always available. Desktop and mobile encodes, keyboard support, reduced-motion still frames, error fallback.
- **"Why it's premium" chapters.** Each stop shows a short claim in a frosted caption, with a giant editorial word ("Cherry", "Origin", "Roast", "Ritual", "EKÜP") behind the footage.
- **Shoppable finale.** The film lands on the three packs with Explore / Add to bag controls in amber glass, then turns into the normal homepage. Scrolling up never replays it; refresh or *Our Story* does.
- **Collection.** Four coffees (Espresso, Filter whole bean, Filter ground, MİRAS Turkish) in glass vitrines with a light sweep and tilt on hover, family filters, product dialogs with the whole-bean / ground switch.
- **Why it tastes different.** A deep-coffee section with four glass panes on what makes the coffee premium.
- **Brew Guide, CTA, FAQ, footer** restyled in the same glass system.

## Shopping bag

- **Glass-folder bag.** The bag is a smoked-glass folder over a crema-marble back panel. Each coffee is a card inside it. Hover leans the glass toward you, click fans the coffees out, click a coffee to open its details, the ··· menu offers Checkout and Empty the bag.
- **Add-to-bag flight.** The package lifts from the card, arcs up and drops into the header bag, the bag catches it with a soft squash, the count rolls, then the bag opens and the new coffee drops into the folder.
- Quantities 1–20 per coffee, subtotal, persistence in the browser, sync across tabs, prices always recomputed from the catalog (never trusted from storage).
- **Checkout** runs in demo mode until an endpoint is configured, then hands the bag to Shopify (or your system) and redirects to its hosted checkout.

## Motion system

Slow, calm and springy, everywhere: light follows the pointer across glass controls, primary buttons lean a few pixels toward the cursor, presses compress softly, sections rise into place once, dialogs and the bag glide in, the header deepens its glass as you scroll. All of it turns off under `prefers-reduced-motion`.

## Trust, legal and launch

- Privacy, Terms of Sale, Shipping, Returns & Refunds, Cookies & Storage, Accessibility and Contact pages, filled from one config file.
- Cookie & storage notice (only strictly necessary storage is used; no trackers).
- "Someone just ordered" notice: **off by default**. A real version is ready: turn it on with the recent-orders endpoint and it shows only real, paid orders (first names only with consent).
- Demo labels switch off with one flag once checkout is live.
- SEO: titles, descriptions, canonical URLs, Open Graph and Twitter cards, `sitemap.xml`, `robots.txt` (blocks indexing until launch), favicon set and web manifest.
- Security headers and long-term caching for static assets (in `netlify.toml`; port to your host).

## Accessibility

Keyboard reachable controls with visible focus, dialogs that trap and return focus, screen-reader announcements for bag changes and chapter changes, a skip link, reduced-motion support throughout, and readable fallbacks where `backdrop-filter` is unavailable.
