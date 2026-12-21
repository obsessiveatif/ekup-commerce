# EKÜP · ABD kahve mağazası

[Siteyi aç](https://ekup-coffee-studio.netlify.app/) · [Ürünleri gör](https://ekup-coffee-studio.netlify.app/products/) · [Fincan ve cam paketler](https://ekup-coffee-studio.netlify.app/#cup) · [Teslim raporu](raporlar/TESLIM.md) · [Hareket tasarımı](raporlar/HAREKET.md) · [Önceki sürümün tam paketi (3.0.0)](https://github.com/obsessiveatif/ekup-commerce/releases/download/v3.0.0/EKUP-Commerce-v3.zip)

**Sürüm 3.1.0 · Satış kapalı.** Tasarım ve mağaza deneyimi herkese açık önizlemede. Fiyatlar örnektir. Kurumsal bilgiler, kargo ve iade koşulları ile satış sağlayıcısı henüz belirlenmedi. Sepeti incelemek ödeme veya sipariş oluşturmaz.

![EKÜP açılış sahnesi](raporlar/gorseller/dal.jpg)

[Bakır kadranı dene](https://ekup-coffee-studio.netlify.app/#why-ekup) · [Ekipmanınla kahve seç](https://ekup-coffee-studio.netlify.app/#finder) · [Demleme rehberi](https://ekup-coffee-studio.netlify.app/#ritual)

## Aradığınızı bulun

| İçerik | Konum |
|---|---|
| Güncel site, sayfalar ve etkileşimler | [Kaynak kodu](src/) · [Bileşenler](src/components/) · [Betikler](src/scripts/) · [Stiller](src/styles/) |
| Ürünler ve alışveriş çantası | [Katalog](src/scripts/products.js) · [Çanta](src/components/cart/Canta.astro) · [Sepet kayıtları](src/scripts/cart-store.js) |
| Ödeme, bölge, bildirim, bülten ve iletişim | [Sunucu kodu](netlify/functions/) · [İstek denetimi](netlify/istek.mjs) · [Mağaza rehberi](raporlar/MAGAZA.md) |
| Yayın ve ortam ayarları | [Netlify](netlify.toml) · [Astro](astro.config.mjs) · [Örnek ayarlar](.env.example) · [Sürüm kilidi](package-lock.json) |
| Site varlıkları | [Görseller, yazı tipleri ve film](public/assets/) · [720p ve 1080p web sürümleri](public/assets/film/) |
| Film üretimi | [UHD son kurgu](uretim/EKUP-Seedance-2.5-Print-UHD.mp4) · [29 kare](uretim/kareler/) · [Kurgu betiği](uretim/filmi-tamamla.py) · [Film rehberi](raporlar/FILM.md) |
| Sunumlar, özgün istemler, önceki sürümler | [Arşiv rehberi](arsiv/README.md) · [İstemler](arsiv/promptlar/) · [Dosya dizini](arsiv/dosya-dizini.csv) · [Eski kodlar](arsiv/onceki-kodlar/) |
| Denetimler | [Testler](tests/) · [Araçlar](araclar/) · [Test sonuçları](raporlar/TEST.md) |
| Gizlilik ve açılış | [Gizlilik ve güvenlik](raporlar/GIZLILIK-VE-GUVENLIK.md) · [ABD satış hazırlığı](raporlar/SATIS-ONCESI.md) |

Güncel kılavuzlar, kod açıklamaları ve raporlar Türkçedir. Müşteriye görünen site ABD İngilizcesindedir. Özgün tasarım belgeleri, üretim istemleri, önceki sürümlerin kodları ve ambalajlar kaynak dilinde saklandı.

## Çalıştırma

Node.js 24 ve npm kullanın. Tam teslim ZIP dosyasını indirdiyseniz `EKUP-Commerce` klasörüne geçin. Git ile almak için Git LFS kurulu olmalıdır.

```sh
git lfs install
git clone https://github.com/obsessiveatif/ekup-commerce.git
cd ekup-commerce
git lfs pull
```

```sh
npm ci
npm test
npm run build
npm run preview
```

[Yerel önizleme](http://127.0.0.1:4321/) statik sayfaları çalıştırır. Geliştirme için `npm run dev` kullanın. Netlify işlevleri yerel Astro sunucusunun dışında çalışır. Yayına ait denetim için `npm run test:canli`, örnek satış derlemesi için `npm run test:ayar`, medya için Python 3 ile `npm run arsiv:kontrol` çalıştırın. `npm run satis:kontrol` satıcı bilgileri tamamlanana dek eksik alanları listeleyerek durur.

## Teslim ve yayın

Tam ZIP dosyasında LFS içeriği ve derlenmiş `dist` klasörü bulunur. GitHub’ın otomatik kaynak ZIP’i büyük dosya işaretçileri içerebilir. Yeniden paketlemek için Git kopyasının kökünde `npm run build` ardından `python3 araclar/paketle.py EKUP-Commerce-v3.1.zip` çalıştırın. Sitede yalnızca `dist` içeriğini ve `netlify/functions` işlevlerini yayımlayın. Bu depo herkese açıktır. Arşiv ile raporlar mağazanın yayın dizinine dahil edilmez.

Netlify yayını elle yapıldı. Bu depoya gönderim siteyi kendiliğinden güncellemez. Satış bilgilerini doğrulamadan mağazayı açmayın. Hesap erişim bilgileri, gerçek ortam dosyaları, önbellekler ve bağımlılık klasörleri teslim kapsamı dışındadır.
