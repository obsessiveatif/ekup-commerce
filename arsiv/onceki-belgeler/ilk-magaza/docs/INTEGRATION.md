# Integration guide

*Türkçe: [tr/ENTEGRASYON.md](tr/ENTEGRASYON.md)*

The site is static. It talks to a backend in exactly one file, [`src/scripts/commerce-adapter.js`](../src/scripts/commerce-adapter.js), and only at the addresses set in [`src/config/store.config.js`](../src/config/store.config.js) (or the matching `PUBLIC_*` variables in `.env`). Any endpoint left empty keeps that feature in demo mode, so you can connect them one at a time.

## Endpoint list

| # | Purpose | Variable | Method | Request | Response | Reference implementation |
|---|---|---|---|---|---|---|
| 1 | **Checkout** | `PUBLIC_CHECKOUT_ENDPOINT` | POST | `{currency:"USD", lines:[{productId, variantId, quantity}]}` | `{checkoutUrl}` → the site redirects there | [`netlify/functions/checkout.mjs`](../netlify/functions/checkout.mjs) (Shopify Storefront `cartCreate`) |
| 2 | **Contact form** | `PUBLIC_CONTACT_ENDPOINT` | POST | `{name, email, message}` | any 2xx | [`contact.mjs`](../netlify/functions/contact.mjs) → forwards to a webhook |
| 3 | **Newsletter** | `PUBLIC_NEWSLETTER_ENDPOINT` | POST | `{email}` | any 2xx | [`newsletter.mjs`](../netlify/functions/newsletter.mjs) |
| 4 | **Recent orders** (purchase notice) | `PUBLIC_RECENT_ORDERS_ENDPOINT` | GET | — | `[{productId, status:"ordered"\|"shipped", at, firstName?}]` | [`recent-orders.mjs`](../netlify/functions/recent-orders.mjs) (Shopify Admin API) |
| 5 | **Visitor location** (globe start, market) | `PUBLIC_VISITOR_GEO_ENDPOINT` | GET | — | `{latitude, longitude, country?, market?}` | [`netlify/edge-functions/geo.js`](../netlify/edge-functions/geo.js) |
| 6 | **Remote catalog** (optional) | `PUBLIC_PRODUCTS_ENDPOINT` | GET | — | array shaped like [`products.js`](../src/scripts/products.js) | — |

Rules for every endpoint:
- Same origin is simplest (`/api/...`). If you host the API elsewhere, allow the site's origin with CORS.
- Timeouts are 12 s (0.7 s for geo). Failures never break the page: checkout shows a message, everything else falls back to demo behaviour.
- **Never put secrets in `PUBLIC_*` variables.** Shopify tokens, webhook URLs and API keys belong in your host's server-side environment.

Product IDs used by the site: `espresso`, `filter-whole`, `filter-ground`, `turkish`. Map them to your store's variant IDs with `PUBLIC_VARIANT_*`.

## Connecting Shopify (recommended path)

1. Create the Shopify store and the four products/variants. Note each **variant GID** (`gid://shopify/ProductVariant/...`).
2. In Shopify admin → *Settings → Apps and sales channels → Develop apps*, create an app with **Storefront API** access (`unauthenticated_write_checkouts`, `unauthenticated_read_product_listings`) and, for the purchase notice, **Admin API** `read_orders`.
3. Deploy this repo to Netlify (or port the four functions to your platform; they are ~50 lines each with no dependencies).
4. Set server-side variables: `SHOPIFY_STORE_DOMAIN`, `SHOPIFY_STOREFRONT_TOKEN`, `SHOPIFY_ALLOWED_VARIANTS`, optionally `SHOPIFY_ADMIN_TOKEN`, `VARIANT_TO_PRODUCT`, `SHOPIFY_API_VERSION` (defaults to `2026-07`; use the newest stable version listed in Shopify's docs).
5. Set public variables: `PUBLIC_COMMERCE_PROVIDER=shopify`, `PUBLIC_CHECKOUT_ENDPOINT=/api/checkout`, the four `PUBLIC_VARIANT_*`.
6. Rebuild. *Try checkout* now creates a Shopify cart and opens Shopify's hosted checkout, which handles payment, tax, shipping rates, discount codes and order emails.
7. When orders flow, set `PUBLIC_RECENT_ORDERS_ENDPOINT=/api/recent-orders` and `PUBLIC_FEATURE_ACTIVITY_NOTICE=true`, and `PUBLIC_FEATURE_DEMO_LABELS=false`.

Reference: Shopify's [cart management guide](https://shopify.dev/docs/storefronts/headless/building-with-the-storefront-api/cart/manage) and [`cartCreate` payload](https://shopify.dev/docs/api/storefront/latest/payloads/CartCreatePayload).

## Connecting something else

Implement the same contracts on your platform (Stripe Checkout Sessions, WooCommerce, Medusa, a custom API) and set the `PUBLIC_*` URLs. If your system needs a different flow, edit only `startCheckout()` in the adapter; the rest of the site does not change.

## The purchase notice ("someone just ordered")

- Off by default (`PUBLIC_FEATURE_ACTIVITY_NOTICE=false`). With no endpoint it would show clearly labelled DEMO events, which must not be used publicly: invented purchase activity can be a deceptive practice under FTC rules.
- Real mode: the recent-orders function returns only paid orders from the last 48 h, mapped to product IDs. It sends **no names, cities or amounts** unless you set `SHOW_FIRST_NAMES=true`, which you should do only if checkout collects consent for it. The notice shows at most one event every 28–42 s, never during the film or open dialogs, and can be dismissed for the session.

## Domains, IP addresses and markets

The site is a static bundle, so it has **no fixed server IP of its own**: it is served by whichever CDN you deploy to, and that host gives you the DNS records.

| Record | Example on Netlify | Notes |
|---|---|---|
| Apex `ekupcoffee.com` | `A 75.2.60.5` (Netlify load balancer) or use Netlify DNS | Confirm the current value in your host's domain panel; it differs by host. |
| `www` | `CNAME <your-site>.netlify.app` | Redirect apex ↔ www to one canonical host. |
| HTTPS | automatic (Let's Encrypt) | Set `PUBLIC_SITE_URL` to the final https origin. |

**IP-based market routing (.com for the U.S., the Turkish store for Turkey).** The visitor's IP is looked up at the CDN edge, never stored:
- `GET /api/geo` returns `{country, market}` from the edge (Netlify `context.geo`, Cloudflare `request.cf.country`, Vercel `x-vercel-ip-country`).
- Recommended behaviour: **suggest, don't force.** Show visitors from Turkey a small "Visit EKÜP Türkiye" prompt and remember their choice. Forced IP redirects block travellers and search crawlers (Google crawls mostly from the U.S.).
- Add `hreflang` alternates (`en-US` ↔ `tr-TR`) once the Turkish site's URLs are final.

## Data the site keeps

Only browser storage: `ekup-demo-cart-v1` (bag), `ekup-atelier-story-v1` (film seen, this tab), `ekup-cookie-notice` (notice seen), `ekup-demo-activity-dismissed-v1` (notice dismissed). No cookies are set by the site itself. No analytics are installed; if you add any, update the Cookies page and add consent where required.
