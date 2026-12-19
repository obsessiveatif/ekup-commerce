# Launch checklist

*Türkçe: [tr/YAYIN-KONTROL-LISTESI.md](tr/YAYIN-KONTROL-LISTESI.md)*

In order. Each line names the file or variable. **Prices and the legal review are decided by the receiving team**; the site has the places ready, you enter the values.

1. **Company & legal details** — fill `PUBLIC_COMPANY_*`, `PUBLIC_*_EMAIL`, `PUBLIC_SUPPORT_PHONE`, `PUBLIC_POLICY_DATE`. Fill shipping/returns specifics in `src/data/legal.js`.
2. **Counsel review (your team)** of all `/legal/*` pages — see [LEGAL.md](LEGAL.md).
3. **Prices (your team)** in `src/scripts/products.js` (the four `price` fields; sample values today: 18 / 16 / 16 / 12 USD).
4. **Claims** — confirm or soften everything in [CLAIMS-TO-VERIFY.md](CLAIMS-TO-VERIFY.md).
5. **Final film** — place the new cut and set the scroll stops: [FILM.md](FILM.md). Re-capture the final still so the three product hotspots line up.
6. **Final English packaging** photos replace the concept pack images (`public/assets/*.webp`, same file names).
7. **Checkout** — Shopify (or other) connected: `PUBLIC_COMMERCE_PROVIDER`, `PUBLIC_CHECKOUT_ENDPOINT`, `PUBLIC_VARIANT_*`. Place a real test order and refund it.
8. **Contact & newsletter** webhooks set and tested.
9. **Demo labels off** — `PUBLIC_FEATURE_DEMO_LABELS=false`.
10. **Purchase notice** — only after real orders exist: `PUBLIC_RECENT_ORDERS_ENDPOINT` + `PUBLIC_FEATURE_ACTIVITY_NOTICE=true`.
11. **Domain** — DNS per [INTEGRATION.md](INTEGRATION.md#domains-ip-addresses-and-markets), HTTPS on, `PUBLIC_SITE_URL` set to the final origin.
12. **Indexing** — `PUBLIC_SITE_INDEXABLE=true`, rebuild, submit `/sitemap.xml` in Google Search Console.
13. **Final QA** — desktop and phone; keyboard only; reduced motion on; slow 3G; add/remove/checkout; every footer link.
