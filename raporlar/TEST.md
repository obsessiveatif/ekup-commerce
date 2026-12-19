# Sürüm 3.0.0 · Test kaydı

[Kontrol edilen site](https://ekup-coffee-studio.netlify.app/) · [Sabit yayın kopyası](https://6b265ea259c810dfd41ae17c--ekup-coffee-studio.netlify.app/)

| Denetim | Sonuç |
|---|---|
| Derleme | 12 HTML sayfası ve içerik güvenliği başlığı üretildi. |
| Birim ve hizmet testleri | 15 test geçti. Çanta, süre sonu, bozuk kayıt, farklı kaynak, istek boyutu, izinsiz bölge, GPC, onaylı metinler, sipariş süzme, alan adı ve fiyat farkı denetlendi. |
| Yayındaki site | 29 adres kontrolü geçti. 404, izin verilmeyen yöntemler için 405 ve videoların aralık isteklerinde 206 yanıtları beklenen sonuçlardır. |
| Kapalı özellikler | Yayında boş JSON ile ödeme, iletişim ve bülten 503 döndürdü. İzin verilmemiş veya GPC açık konum isteklerinde tüm alanlar boştu. |
| Çanta ve tercihler | Yerel ve yayımlanan sitede 320, 390, 768 ve 1366 piksel genişlikte on sayfa tarandı. Dört farklı üründe toplam 62 örnek USD, açma, ürün seçimi, boşaltma ve tercih silme doğrulandı. |
| Film ve mağaza | WebKit üzerinde 390 ve 1440 pikselde dört hareketle fincana ulaşıldı ve MİRAS açıldı. 390 ve 1280 pikselde filtre, ürün türü, adet, sepetin sayfalar arasında korunması, sorular, demleme ve hikâye denetlendi. |
| Hareket | Beş durak altı ekran ölçüsünde kontrol edildi. Tek kaydırmanın birden fazla durağı atlamaması, klavyeyle duraklatma, dönüş, sürükleme, hızlı ekleme ve siparişsiz inceleme denendi. |
| Yalıtılmış satış denemesi | Sahte ayarlarla fiyat, iletişim, taksit bilgisi ve iade metni görünür oldu. Eksik iade politikası derlemeyi durdurdu. Örnek gizli değer tarayıcı çıktısında bulunmadı. |
| Arşiv | 1.437 kaynağın 712 dosya ile boyut ve içerik eşleşmesi doğrulandı. Git LFS yerel bütünlük denetimi geçti. |
| Bağımlılıklar | Bu sürümde npm denetimi bilinen bir açık bildirmedi. Bu sonuç bağımsız güvenlik testi yerine geçmez. |

## Tekrarlama

```sh
npm ci
npm test
npm run test:ayar
npm run build
npm run arsiv:kontrol
npm run test:canli
```

Görsel kontroller için `npx playwright-core install webkit` ile WebKit kurun. Önizlemeyi `npm run preview` ile 4321 numaralı bağlantı noktasında çalıştırın. Başka bir terminalde `npm run test:tarayici` çalıştırın. Tek denetim için örneğin `node tests/canta.cjs https://ekup-coffee-studio.netlify.app/` kullanılabilir. Görüntüler `deneme-ciktilari` altına kaydedilir. [Seçilmiş ekran görüntüleri](gorseller/) rapora eklenmiştir.

## Sınırlar

Fiziksel telefon testleri, tüm tarayıcı aileleri, ekran okuyucu denetimi, gerçek sipariş, banka tahsilatı, taksit onayı, teslimat ve sağlayıcı e-postası denenmedi. Shopify testleri örnek yanıtlarla yapıldı. Canlı ödeme hesabı, şirket politikaları ve satıcı bilgileri yoktur. Ticari açılış için [ayrı liste](SATIS-ONCESI.md) izlenmelidir.
