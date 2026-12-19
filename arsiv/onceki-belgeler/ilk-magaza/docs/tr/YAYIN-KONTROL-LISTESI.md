# Yayın kontrol listesi

*English: [LAUNCH-CHECKLIST.md](../LAUNCH-CHECKLIST.md)*

Sırasıyla. Her satır ilgili dosyayı veya değişkeni belirtir. **Fiyatlar ve hukuki inceleme sizin ekibinizin kararıdır**; sitede bunlar için yer hazır, değerleri siz girersiniz.

1. **Şirket ve yasal bilgiler** — `PUBLIC_COMPANY_*`, `PUBLIC_*_EMAIL`, `PUBLIC_SUPPORT_PHONE`, `PUBLIC_POLICY_DATE` doldurun. Kargo/iade ayrıntılarını `src/data/legal.js` içinde doldurun.
2. **Avukat incelemesi (sizin ekibiniz)** — tüm `/legal/*` sayfaları; bkz. [HUKUK.md](HUKUK.md).
3. **Fiyatlar (sizin ekibiniz)** — `src/scripts/products.js` içindeki dört `price` alanı (şu an örnek değerler: 18 / 16 / 16 / 12 USD, kodda "SAMPLE PRICE" olarak işaretli).
4. **İddialar** — [DOGRULANACAK-IDDIALAR.md](DOGRULANACAK-IDDIALAR.md) içindeki her şeyi doğrulayın veya yumuşatın.
5. **Final film** — yeni kurguyu yerleştirip durakları ayarlayın: [FILM.md](FILM.md). Üç paket alanının hizalanması için son kareyi yeniden alın.
6. **Final İngilizce ambalaj** fotoğrafları konsept paket görsellerinin yerine geçer (`public/assets/*.webp`, aynı dosya adları).
7. **Ödeme** — Shopify (veya başka) bağlı: `PUBLIC_COMMERCE_PROVIDER`, `PUBLIC_CHECKOUT_ENDPOINT`, `PUBLIC_VARIANT_*`. Gerçek bir test siparişi verin ve iade edin.
8. **İletişim ve bülten** webhook'ları ayarlı ve test edilmiş.
9. **Demo etiketleri kapalı** — `PUBLIC_FEATURE_DEMO_LABELS=false`.
10. **Satın alma bildirimi** — yalnızca gerçek siparişler oluştuktan sonra: `PUBLIC_RECENT_ORDERS_ENDPOINT` + `PUBLIC_FEATURE_ACTIVITY_NOTICE=true`.
11. **Alan adı** — DNS için [ENTEGRASYON.md](ENTEGRASYON.md#alan-adı-ip-adresleri-ve-pazarlar), HTTPS açık, `PUBLIC_SITE_URL` final adres.
12. **İndeksleme** — `PUBLIC_SITE_INDEXABLE=true`, yeniden derleyin, `/sitemap.xml` dosyasını Google Search Console'a gönderin.
13. **Son kontrol** — masaüstü ve telefon; yalnızca klavye; azaltılmış hareket açık; yavaş 3G; ekle/çıkar/ödeme; her alt bilgi bağlantısı.
