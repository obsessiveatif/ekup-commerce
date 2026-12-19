# Gizlilik ve güvenlik incelemesi

## Bugünkü önizleme

- **Tarayıcı.** Uygulama reklam pikseli, analiz çerezi veya izleme ağı kullanmaz. Sepet, `ekup-bag-v2` adıyla yalnızca ürün kodu, adet ve geçerlilik sonunu tutar. Son değişiklikten yedi gün sonra geçersiz olur. Çanta boşalınca kayıt silinir. Eski sepet verisi varsa bir kez aktarılır.
- **Tercih.** `ekup-privacy-v1` yalnızca bölge tercihi ve süre sonunu en fazla 180 gün tutar. Kabul ve ret aynı ağırlıkta sunulur. Süresi dolan kayıt bir sonraki okumada silinir. [Gizlilik tercihleri](https://ekup-coffee-studio.netlify.app/legal/cookies/) bölümünden iki kayıt da temizlenebilir.
- **Konum.** Tercih yoksa küre cihazın saat dilimiyle başlar. Ağdan yaklaşık konum bir sonraki ziyarette ancak tercih verilirse istenir. Global Privacy Control sinyali tarayıcıda veya sunucuda algılandığında isteğe bağlı bölge kullanılmaz. Şehir ve ham IP uygulama yanıtına girmez. GPS kapalıdır. İzin başlığı, ziyaretçinin kendi tarayıcı tercihini iletir. Kimlik doğrulama aracı değildir.
- **Barındırma.** Netlify, istekleri sunmak ve kötüye kullanımı sınırlamak için ağ bilgilerini işleyebilir. Uygulama bunları müşteri profiline kaydetmez. Tarayıcıdan temizleme barındırma kayıtlarını silmez. Hizmet sağlayıcının kayıt süresi, silme usulü, sözleşmesi ve alt işleyenleri satıcı tarafından doğrulanmalı.
- **Formlar.** Bugün mesaj ve abonelik kabul edilmez. İşletme açıldığında satıcı unvanı, adres, hak talepleri için çalışır iletişim kanalı, işlem amaçları, taraflar ve saklama süreleri [gizlilik sayfasında](../src/data/legal.js) fiilî uygulamayla eşleştirilmeli.

## Teknik denetimler

[Netlify ayarları](../netlify.toml) HTTPS kullanımını, içerik türü korumasını, aynı kaynak çerçevelerini ve kamera, mikrofon, konum sınırlamasını düzenler. [Derleme betiği](../araclar/basliklar.mjs) gömülü betiklerin içerik özetlerinden izin listesi üretir. Stil tarafında dinamik görünüm için satır içi biçimlere izin verilir. Yeni harici hizmet gerektiğinde [CSP rehberine](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP) göre adresleri tek tek değerlendirin.

Sunucu JSON türünü, gelen kaynağı, istek boyutunu ve alanları denetler. Ödeme sağlayıcısından gelen yönlendirme yalnızca tanımlı HTTPS adresine açılır. İşlevlerin IP ve alan adı başına 60 saniyelik [Netlify istek sınırları](https://docs.netlify.com/manage/security/secure-access-to-sites/rate-limiting/) ödeme için 10, iletişim ve bülten için ayrı ayrı 5, sipariş listesi için 30, bölge için 40 olarak yapılandırıldı. Yük altında sınır testi yapılmadı. Bunlar tek başına kötüye kullanımı önlemez.

GitHub deposu özeldir. Sunucu anahtarları, oturumlar ve gerçek ortam dosyaları dahil edilmedi. Hizmete geçmeden çok faktörlü giriş, erişim rolleri, anahtar yenileme, yedek geri yükleme, ihlal yönetimi ve silme talepleri için sorumlular belirlenmeli. [FTC veri güvenliği kılavuzu](https://www.ftc.gov/business-guidance/resources/protecting-personal-information-guide-business) bu iş planı için başvuru kaynağıdır.

## ABD ve Türkiye

Satış hedefi yalnızca ABD. Geçerli kurallar şirketin yerleşimi, ziyaretçilerin eyaletleri, iş hacmi ve veri akışlarına göre incelenmelidir. Örneğin [California Başsavcılığı CCPA açıklaması](https://www.oag.ca.gov/privacy/ccpa) kapsam eşiklerini ve tüketici haklarını açıklar. Global Privacy Control desteği ve tercih ekranı tek başına eyalet kurallarının tümünü karşılamaz.

Satıcı veya veri işleme faaliyeti Türkiye ile bağlantılıysa KVKK kapsamını ayrıca değerlendirin. Gerekliyse veri sorumlusunun kimliği, amaçlar, ilgili taraflar, yöntem, hukuki dayanak ve haklar için [aydınlatma yükümlülüğü](https://www.kvkk.gov.tr/Icerik/2033/Aydinlatma-Yukumlulugu-), [çerez rehberi](https://www.kvkk.gov.tr/SharedFolderServer/CMSFiles/fb193dbb-b159-4221-8a7b-3addc083d33f.pdf) ve [yurt dışına aktarım](https://www.kvkk.gov.tr/Icerik/2053/Yurtdisina-Aktarim) incelenmelidir. İşletme kimliği ve hizmet sözleşmeleri olmadan kesin uygulanabilirlik veya uyum beyanı verilemez.
