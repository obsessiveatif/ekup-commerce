# Entegrasyon rehberi

*English: [INTEGRATION.md](../INTEGRATION.md)*

Site statiktir. Arka uçla yalnızca tek bir dosyadan, `src/scripts/commerce-adapter.js`, ve yalnızca `src/config/store.config.js` içinde (veya `.env` dosyasındaki karşılık gelen `PUBLIC_*` değişkenlerinde) ayarlanan adreslerle konuşur. Boş bırakılan her uç nokta o özelliği demo modunda tutar; böylece birer birer bağlayabilirsiniz.

## Uç nokta (endpoint) listesi

| # | Amaç | Değişken | Metot | İstek | Yanıt | Hazır uygulama |
|---|---|---|---|---|---|---|
| 1 | **Ödeme** | `PUBLIC_CHECKOUT_ENDPOINT` | POST | `{currency:"USD", lines:[{productId, variantId, quantity}]}` | `{checkoutUrl}` → site oraya yönlendirir | `netlify/functions/checkout.mjs` (Shopify Storefront `cartCreate`) |
| 2 | **İletişim formu** | `PUBLIC_CONTACT_ENDPOINT` | POST | `{name, email, message}` | herhangi bir 2xx | `contact.mjs` → webhook'a iletir |
| 3 | **Bülten** | `PUBLIC_NEWSLETTER_ENDPOINT` | POST | `{email}` | herhangi bir 2xx | `newsletter.mjs` |
| 4 | **Son siparişler** (satın alma bildirimi) | `PUBLIC_RECENT_ORDERS_ENDPOINT` | GET | — | `[{productId, status:"ordered"\|"shipped", at, firstName?}]` | `recent-orders.mjs` (Shopify Admin API) |
| 5 | **Ziyaretçi konumu** (dünya başlangıcı, pazar) | `PUBLIC_VISITOR_GEO_ENDPOINT` | GET | — | `{latitude, longitude, country?, market?}` | `netlify/edge-functions/geo.js` |
| 6 | **Uzak katalog** (isteğe bağlı) | `PUBLIC_PRODUCTS_ENDPOINT` | GET | — | `products.js` biçiminde dizi | — |

Tüm uç noktalar için kurallar:
- En kolayı aynı alan adıdır (`/api/...`). API başka yerdeyse sitenin adresine CORS izni verin.
- Zaman aşımı 12 sn (konum için 0,7 sn). Hatalar sayfayı bozmaz: ödeme bir mesaj gösterir, diğerleri demo davranışına döner.
- **Gizli bilgileri asla `PUBLIC_*` değişkenlerine koymayın.** Shopify token'ları, webhook adresleri ve API anahtarları barındırma sağlayıcısının sunucu ortam değişkenlerinde durur.

Sitenin kullandığı ürün kimlikleri: `espresso`, `filter-whole`, `filter-ground`, `turkish`. Bunları `PUBLIC_VARIANT_*` ile mağazanızdaki varyant kimliklerine eşleyin.

## Shopify bağlama (önerilen yol)

1. Shopify mağazasını ve dört ürünü/varyantı oluşturun. Her **varyant GID'sini** (`gid://shopify/ProductVariant/...`) not edin.
2. Shopify yönetiminde *Settings → Apps and sales channels → Develop apps* altında **Storefront API** erişimli (`unauthenticated_write_checkouts`, `unauthenticated_read_product_listings`) ve satın alma bildirimi için **Admin API** `read_orders` izinli bir uygulama oluşturun.
3. Bu repoyu Netlify'a yükleyin (veya dört fonksiyonu kendi platformunuza taşıyın; her biri bağımlılıksız ~50 satır).
4. Sunucu değişkenleri: `SHOPIFY_STORE_DOMAIN`, `SHOPIFY_STOREFRONT_TOKEN`, `SHOPIFY_ALLOWED_VARIANTS`, isteğe bağlı `SHOPIFY_ADMIN_TOKEN`, `VARIANT_TO_PRODUCT`, `SHOPIFY_API_VERSION` (varsayılan `2026-07`; Shopify belgelerindeki en yeni kararlı sürümü kullanın).
5. Açık değişkenler: `PUBLIC_COMMERCE_PROVIDER=shopify`, `PUBLIC_CHECKOUT_ENDPOINT=/api/checkout`, dört `PUBLIC_VARIANT_*`.
6. Yeniden derleyin. *Try checkout* artık bir Shopify sepeti oluşturur ve ödeme, vergi, kargo ücreti, indirim kodu ve sipariş e-postalarını yöneten Shopify ödeme sayfasını açar.
7. Siparişler gelmeye başlayınca `PUBLIC_RECENT_ORDERS_ENDPOINT=/api/recent-orders`, `PUBLIC_FEATURE_ACTIVITY_NOTICE=true` ve `PUBLIC_FEATURE_DEMO_LABELS=false` yapın.

Kaynak: Shopify [sepet yönetimi rehberi](https://shopify.dev/docs/storefronts/headless/building-with-the-storefront-api/cart/manage) ve [`cartCreate`](https://shopify.dev/docs/api/storefront/latest/payloads/CartCreatePayload).

## Başka bir sistem bağlama

Aynı sözleşmeleri kendi platformunuzda uygulayın (Stripe Checkout Sessions, WooCommerce, Medusa, özel API) ve `PUBLIC_*` adreslerini girin. Farklı bir akış gerekiyorsa yalnızca adaptördeki `startCheckout()` fonksiyonunu değiştirin; sitenin geri kalanı değişmez.

## Satın alma bildirimi ("biri az önce sipariş verdi")

- Varsayılan olarak kapalı (`PUBLIC_FEATURE_ACTIVITY_NOTICE=false`). Uç nokta olmadan açık bırakılırsa açıkça DEMO etiketli olaylar gösterir; bunlar herkese açık sitede kullanılmamalıdır: uydurma satın alma hareketi FTC kurallarına göre aldatıcı uygulama sayılabilir.
- Gerçek mod: son siparişler fonksiyonu yalnızca son 48 saatteki ödenmiş siparişleri ürün kimliğiyle döndürür. `SHOW_FIRST_NAMES=true` yapılmadıkça **isim, şehir veya tutar göndermez**; bunu yalnızca ödeme sırasında izin alınıyorsa yapın. Bildirim en fazla 28–42 saniyede bir çıkar, film veya açık pencere sırasında çıkmaz ve oturum boyunca kapatılabilir.

## Alan adı, IP adresleri ve pazarlar

Site statik bir paket olduğu için **kendine ait sabit bir sunucu IP'si yoktur**: hangi CDN'e yüklerseniz oradan sunulur ve DNS kayıtlarını o sağlayıcı verir.

| Kayıt | Netlify örneği | Not |
|---|---|---|
| Kök alan `ekupcoffee.com` | `A 75.2.60.5` (Netlify yük dengeleyici) veya Netlify DNS | Güncel değeri sağlayıcınızın alan adı panelinden doğrulayın; sağlayıcıya göre değişir. |
| `www` | `CNAME <siteniz>.netlify.app` | Kök ↔ www'yi tek ana adrese yönlendirin. |
| HTTPS | otomatik (Let's Encrypt) | `PUBLIC_SITE_URL` değerini final https adresi yapın. |

**IP'ye göre pazar yönlendirme (ABD için .com, Türkiye için Türk mağazası).** Ziyaretçinin IP'si CDN kenarında okunur, asla saklanmaz:
- `GET /api/geo` kenardan `{country, market}` döndürür (Netlify `context.geo`, Cloudflare `request.cf.country`, Vercel `x-vercel-ip-country`).
- Önerilen davranış: **önerin, zorlamayın.** Türkiye'den gelenlere küçük bir "EKÜP Türkiye'yi ziyaret edin" önerisi gösterin ve seçimlerini hatırlayın. Zorunlu IP yönlendirmesi yolcuları ve arama motoru tarayıcılarını engeller (Google çoğunlukla ABD'den tarar).
- Türk sitesinin adresleri kesinleşince `hreflang` alternatiflerini (`en-US` ↔ `tr-TR`) ekleyin.

## Sitenin sakladığı veriler

Yalnızca tarayıcı depolaması: `ekup-demo-cart-v1` (sepet), `ekup-atelier-story-v1` (film izlendi, bu sekme), `ekup-cookie-notice` (bildirim görüldü), `ekup-demo-activity-dismissed-v1` (bildirim kapatıldı). Site kendisi çerez koymaz. Analitik kurulu değildir; eklerseniz Çerezler sayfasını güncelleyin ve gerekiyorsa izin alın.
