# EKÜP · Mağaza bağlantıları / Store connections

[Önizleme · Live preview](https://ekup-coffee-studio.netlify.app)

## Durum

Site örnek USD fiyatlarıyla çalışıyor. Sipariş almıyor. Ürünler, filtreler, öğütme seçenekleri, sepet ve toplam hesabı tarayıcıda çalışır. İletişim formu kullanıcıya bir e-posta taslağı açar. Bülten ve sipariş bildirimleri kapalıdır. Konum servisi bağlanmadığında küre, tarayıcının saat dilimini kullanır.

1. Ürün paketleriyle gramajları, menşei, işleme ve hasat beyanlarını, fiyatları ve stokları kontrol edin. Doğrulanmayan beyanları satıştan önce düzeltin.
2. Yasal şirket adı, adres, destek ile gizlilik iletişim bilgileri ve yürürlük tarihini ekleyin. `src/data/legal.js` içindeki metinler taslaktır. Gerçek gönderim, iade ve veri işleme uygulamalarına göre inceleyin.
3. Ödeme için dört ürün eşleşmesini yapılandırın. Sunucu tarafında fiyatları ve stokları denetleyin. Gerçek müşteriye açmadan önce test siparişi, ücret, kargo, iptal ve iade deneyin.
4. Sunucudaki gizli değerleri yalnızca barındırma hizmetine ekleyin. Formlara istek sınırı ve spam koruması ekleyin. Yayın alan adını belirledikten sonra indekslemeyi açın.

## Setup

Use `.env.example` as the build template. `PUBLIC_` values go into the browser build. Configure credentials in the host's server environment. Rebuild and deploy after changes. Configure both build and function scopes for the four public variant IDs. The deployment serves only `dist/` plus `netlify/functions/`.

| Route | Method | Behavior |
| --- | --- | --- |
| /api/products | GET | Local catalog snapshot. A remote list configured with PUBLIC_PRODUCTS_ENDPOINT must contain all four ids and valid numeric prices. |
| /api/checkout | POST | USD lines with productId, variantId and integer quantity 1–20. Returns an HTTPS checkoutUrl when the Shopify cart succeeds. |
| /api/contact | POST | name, email, message. Enable PUBLIC_CONTACT_ENDPOINT only after configuring CONTACT_WEBHOOK_URL. |
| /api/newsletter | POST | email. Requires NEWSLETTER_WEBHOOK_URL and PUBLIC_NEWSLETTER_ENDPOINT. |
| /api/recent-orders | GET | Empty by default. Returns anonymized product events only when configured. |
| /api/geo | GET | Enabled for the globe. Host-provided approximate coordinates, no GPS or persistent storage. A timeout or missing coordinates uses the browser time zone. |

For Shopify set PUBLIC_COMMERCE_PROVIDER to shopify, PUBLIC_CHECKOUT_ENDPOINT to /api/checkout, and configure SHOPIFY_STORE_DOMAIN, SHOPIFY_STOREFRONT_TOKEN and a supported SHOPIFY_API_VERSION. Map espresso, filter-whole, filter-ground and turkish to their distinct PUBLIC_VARIANT_* IDs. Optionally restrict SHOPIFY_ALLOWED_VARIANTS. The browser never sets the checkout price. Test the service and error states on a staging site before opening sales.

Keep PUBLIC_FEATURE_ACTIVITY_NOTICE disabled unless real events are approved and configured. That feature needs the admin token on the server, VARIANT_TO_PRODUCT and PUBLIC_RECENT_ORDERS_ENDPOINT. Verify the actual delivery process, policy pages, mailbox, support contacts, fulfillment and taxes before enabling PUBLIC_SITE_INDEXABLE.

## Deploy

The current Netlify project is `ekup-coffee-studio`. Check the CLI account and linked site first. Deploying without the functions and rewrites disables the service routes. Git LFS files must be hydrated before building.

```sh
npm test
npm run build
netlify status
netlify deploy --prod --no-build --dir=dist --functions=netlify/functions
```
