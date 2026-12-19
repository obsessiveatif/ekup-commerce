# Legal pages: how they were made and what is needed

*Türkçe: [tr/HUKUK.md](tr/HUKUK.md)*

**These are templates, not legal advice.** They were written for a U.S. online shop that sells packaged coffee from U.S. inventory, collects only what checkout needs, uses no ads or trackers, and hands payment to a provider (Shopify). Have a U.S. attorney review them before launch.

## Pages

| Page | URL | Based on |
|---|---|---|
| Privacy Policy | `/legal/privacy/` | CCPA/CPRA (California) and similar state privacy laws (Colorado, Connecticut, Virginia, others): categories collected, purposes, sharing, retention, rights, no sale/sharing, children, contact. Applies the most protective rights to every customer for simplicity. |
| Terms of Service & Sale | `/legal/terms/` | Standard e-commerce terms: order acceptance, pricing, product descriptions (tasting notes ≠ ingredients), risk of loss, liability cap, governing law. |
| Shipping Policy | `/legal/shipping/` | FTC Mail, Internet, or Telephone Order Merchandise Rule: say when you ship, and notify/refund when you can't. |
| Returns & Refunds | `/legal/returns/` | Food products: unopened returns, no opened returns, replacements for damaged or wrong items. |
| Cookies & Storage | `/legal/cookies/` | Lists exactly what the site stores. Only strictly necessary storage, so no consent banner is legally required in the U.S.; the notice is informational. |
| Accessibility | `/legal/accessibility/` | WCAG 2.2 AA target and a contact route (ADA-related demand letters are common for U.S. shops). |
| Contact | `/contact/` | Support email, phone and form. |

## What you must provide

Fill these in `.env` (or `src/config/store.config.js`). Every `[bracket]` in the page text comes from here:

- Legal entity name, registered address and state of organization
- Support email, privacy email, support phone
- Policy effective date
- Shipping coverage, cut-off time, carriers, delivery times, free-shipping threshold (in `src/data/legal.js` → shipping)
- Return window and who pays return shipping (returns)

## What counsel should confirm

1. State privacy law thresholds that apply to you and whether a "Do Not Sell or Share" link is required (only if you add ad or tracking tools).
2. Sales tax collection (handled by Shopify Tax if you use Shopify checkout).
3. FDA food facility registration for the importer, and that U.S. labels meet FDA labeling rules (English labels, net weight in metric and U.S. units, name and address of manufacturer/distributor, country of origin).
4. Marketing claims: see [CLAIMS-TO-VERIFY.md](CLAIMS-TO-VERIFY.md). The FTC requires evidence for objective claims (origin, altitude, sorting, freshness).
5. The purchase notice may only show real orders.
6. Email marketing: CAN-SPAM (unsubscribe link, physical address); SMS needs express written consent (TCPA).

## Changing the text

All policy text lives in [`src/data/legal.js`](../src/data/legal.js) as plain sections. Edit, rebuild, done. The navigation, footer links and sitemap update automatically.
