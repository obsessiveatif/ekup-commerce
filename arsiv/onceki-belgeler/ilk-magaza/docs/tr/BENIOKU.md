# EKÜP Coffee — ABD mağazası

*English: [README.md](../../README.md)*

**Premium. Ve ulaşılabilir.** EKÜP'ün ABD lansmanı için sinematik, cam görünümlü bir mağaza: ziyaretçinin bulunduğu bölgeden Türkiye'ye dönen bir açılış dünyası, "neden premium" duraklarıyla kaydırmaya bağlı bir film, dört kahvelik koleksiyon, cam klasör şeklinde alışveriş sepeti, demleme rehberi, yasal sayfalar ve bağlanmaya hazır uç noktalar (endpoint).

Site **ödeme sistemi, veritabanı veya analitik olmadan** teslim edilir. Her arka uç bağlantısı tek bir ayarlanabilir uç noktadır; ekibiniz Shopify'ı (hazır fonksiyonlar dahil) ya da başka bir sistemi bağlayabilir.

| | |
|---|---|
| Teknoloji | Astro 7 (statik çıktı), React 19 adacıkları, TypeScript, GSAP, Three.js (yalnızca dünya animasyonu) |
| Çıktı | `dist/` içinde düz statik dosyalar. Her yerde barındırılabilir: Netlify, Vercel, Cloudflare Pages, S3 + CloudFront, Nginx |
| Node | 22.19 veya üstü |
| Sayfalar | `/` `/story/` `/products/` `/contact/` `/legal/{privacy,terms,shipping,returns,cookies,accessibility}/` `/preview/` (iç kullanım) `/sitemap.xml` `/robots.txt` |

## Hızlı başlangıç

```sh
npm ci
cp .env.example .env      # isteğe bağlı: onsuz her şey demo modunda çalışır
npm run dev               # http://127.0.0.1:4321
npm run build             # statik site dist/ içinde
npm run preview
```

## Neyi nerede değiştirirsiniz

| Ne | Dosya |
|---|---|
| Uç noktalar, şirket bilgileri, özellik anahtarları | `src/config/store.config.js` veya `.env` |
| Arka uca bağlanan tek kod | `src/scripts/commerce-adapter.js` |
| Ürünler ve fiyatlar | `src/scripts/products.js` |
| Film dosyaları, kaydırma durakları, bölüm kelimeleri | `src/scripts/film-copy.js` |
| "Neden farklı tadı var" bölümü | `src/components/PremiumPoints.astro` |
| Politika metinleri | `src/data/legal.js` |
| Cam görünüm ve hareket | `src/styles/glass.css`, `src/scripts/motion.js` |
| Alışveriş sepeti (cam klasör) | `src/components/cart/GlassBag.tsx`, `src/components/ui/glass-folder-cards.tsx` |
| Hazır sunucusuz uç noktalar | `netlify/` ve `netlify.toml` |

## Belgeler (Türkçe)

- [Özellikler](OZELLIKLER.md): sitenin yaptığı her şey.
- [Entegrasyon ve uç nokta listesi](ENTEGRASYON.md): neyin nasıl bağlanacağı, Shopify adım adım, alan adı, IP ve DNS.
- [Yasal sayfalar](HUKUK.md): nasıl yazıldıkları ve avukatınızın neyi onaylaması gerektiği.
- [Film](FILM.md): yeni filmi yerleştirme ve kullanılan tüm promptlar.
- [Doğrulanacak iddialar](DOGRULANACAK-IDDIALAR.md): kanıt gerektiren pazarlama cümleleri.
- [Yayın kontrol listesi](YAYIN-KONTROL-LISTESI.md): sırasıyla yayına alma adımları.
- Sunum: Türkçe ve İngilizce teslim sunumu ayrıca paylaşılır.

## Durum

Tasarım, ön yüz, yasal şablonlar ve uç nokta sözleşmeleri tamamdır. Yayından önce **sizin ekibinizin** yapacakları: fiyatları belirlemek, avukatınıza yasal sayfaları inceletmek, şirket bilgilerini doldurmak, ödemeyi bağlamak, ürün iddialarını doğrulamak ve final filmi yerleştirmek. Bkz. [yayın kontrol listesi](YAYIN-KONTROL-LISTESI.md).
