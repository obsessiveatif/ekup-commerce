# Mağaza ve sunucu bağlantıları

Site Astro ile statik üretilir. Tarayıcı kodu [mağaza bağdaştırıcısını](../src/scripts/commerce-adapter.js), sunucu ise [Netlify işlevlerini](../netlify/functions/) kullanır. Önizlemede ağ üzerinden kart, adres veya sipariş toplanmaz. Shopify, henüz seçilmemiş satış sağlayıcısı için hazır bir uygulama seçeneğidir. Farklı bir sağlayıcı seçilirse ilgili bağlantılar değiştirilir.

| Adres | Yöntem | Önizleme | Satış modunda |
|---|---|---|---|
| `/api/products` | GET | Dört ürün ve örnek USD fiyatları | Yayında oluşturulan katalog. Gerçek zamanlı stok verisi içermez. |
| `/api/geo` | GET | Varsayılan olarak üç boş alan | Aynı izin kuralıyla ülke ve tam dereceye yuvarlanmış yaklaşık konum |
| `/api/checkout` | POST | 503, ödeme kapalı | Doğrulanmış sepet için sağlayıcı ödeme adresi |
| `/api/recent-orders` | GET | 200, boş liste | Özellik açılırsa son 48 saatin ödenmiş ve iptal edilmemiş siparişlerinden ürün bilgisi |
| `/api/contact` | POST | 503, gönderim kapalı | Etkinleştirilirse ad, e-posta ve mesajı HTTPS hedefine aktarır |
| `/api/newsletter` | POST | 503, kayıt kapalı | Açık bülten tercihi ve tarih ile adresi HTTPS hedefine aktarır |

## Ürün ve ödeme eşlemesi

| Ürün kodu | Ortam anahtarının son bölümü | Paketin özelliği |
|---|---|---|
| espresso | ESPRESSO | 500 g, çekirdek |
| filter-whole | FILTER_WHOLE | 250 g, çekirdek |
| filter-ground | FILTER_GROUND | 250 g, filtre için öğütülmüş |
| turkish | TURKISH | 100 g, ince öğütülmüş |

1. [Örnek ayarlardan](../.env.example) hareketle her ürün için `PUBLIC_VARIANT_*` ve `PUBLIC_PRICE_*` değerlerini belirleyin. Bir varyanta yalnızca bir ürün karşılık gelir. ABD kataloğunu USD yapın. Teslimat bölgelerini sağlayıcıda yalnızca ABD olacak şekilde sınırlayın. Alıcının ülke bilgisinin US olması tek başına teslimat kısıtlaması sağlamaz.
2. `SHOPIFY_STORE_DOMAIN`, `SHOPIFY_STOREFRONT_TOKEN`, `SHOPIFY_CHECKOUT_HOST` alanlarını sunucuda tanımlayın. Ödeme ana bilgisayarını deneme akışındaki gerçek adresle birebir eşleştirin. API sürümü varsayılan olarak 2026-07. Kullanıma geçmeden önce mağaza ve güncel sürüm desteğini kontrol edin.
3. Sunucu USD, ürün kimliği ve 1–20 arası tam adet doğrular. Yinelenen varyantları reddeder. [Shopify sepet oluşturma](https://shopify.dev/docs/api/storefront/latest/mutations/cartcreate) yanıtında ürünlerin adet, ana fiyat, para birimi ve varyantı eşleşmelidir. Uyarı, beklenmeyen alan adı veya fiyat farkında yönlendirme durur. Kart bilgisi yalnızca sağlayıcı sayfasına girilir. Sepet oluşturulması ödeme kanıtı sayılmaz.
4. Gerçek sipariş onayı, gönderim ve geri ödeme e-postalarını [Shopify müşteri bildirimlerinden](https://help.shopify.com/en/manual/fulfillment/setup/notifications/customer-notifications) hazırlayın. Gönderici alan adını doğrulayın. Test siparişinde alıcının sipariş numarasını ve durum bağlantısını gördüğünü doğrulayın. Bu depoda ayrı bir e-posta sunucusu veya sipariş veritabanı yoktur.
5. `PUBLIC_SHOP_PAY_INSTALLMENTS` yalnızca taksit bilgisinin görünümünü yönetir. [Shop Pay Installments](https://help.shopify.com/en/manual/payments/shop-pay-installments) hesabı ve uygunluk doğrulanmadan açmayın. Planlar ve tutarlar sağlayıcıda değerlendirilir. Abonelik ya da otomatik borçlandırma tanımlanmadı.

## Mağazada gösterilen sipariş bildirimi

Alıcıya gönderilen kişisel sipariş onayından ayrı çalışır. `PUBLIC_FEATURE_ACTIVITY_NOTICE`, salt okuma yetkili `SHOPIFY_ADMIN_TOKEN` ve `VARIANT_TO_PRODUCT` eşlemesi gerekir. Harita, Shopify varyant kimliğini yukarıdaki ürün koduna bağlayan bir JSON nesnesidir. Sunucu en yeni 20 kayda, her kaydın ilk satırına bakar ve zamanı saat başına yuvarlar. İade edilmiş, iptal edilmiş veya tanınmayan kayıtlar gösterilmez. Müşteri, şehir, tutar ve sipariş kimliği dönmez.

Özellik açıksa ana sayfa yaklaşık 90 saniyede bir, film alanından aşağı inildiğinde ve açık pencere yokken yeni bir ürünü gösterebilir. Zaman ifadesi yakın geçmişi anlatır. Gerçek zamanlı uyarı garantisi yoktur. Yanıt en çok 120 saniye önbelleğe alınabilir. Yeni kayıt yoksa bildirim yoktur. Düşük hacimli mağazada kimlik çıkarımı riski değerlendirilmeden açılmamalıdır.

## Formlar ve açılış

İletişim ve bülten için `PUBLIC_FEATURE_CONTACT` ve `PUBLIC_FEATURE_NEWSLETTER` ayrı ayrı yönetilir. `CONTACT_WEBHOOK_URL` ve `NEWSLETTER_WEBHOOK_URL` sunucu tarafında saklanır. İzin kaydı, abonelikten çıkış ve engelleme listesi ilgili sağlayıcıda denenmelidir. Bülten ile iletişim mesajı amaçları ayrıdır.

Satış modunda herkese açık yapılandırmayı derleme ortamına, işlevlerin okuyacağı değerleri ayrıca çalışma ortamına verin. `PUBLIC_STORE_MODE=live`, `COMMERCE_ENABLED=true` ve `PUBLIC_LAUNCH_REVIEWED=true` yalnızca incelemeden sonra birlikte kullanılmalıdır. Önce ayrı bir deneme mağazası ve deneme ödeme yöntemi kullanın. `npm run satis:kontrol` yalnızca yapılandırma alanlarını denetler. Canlı ödeme yetkisini veya mevzuata uyumu test etmez. Acil durumda sunucudaki satış anahtarını kapatıp önizleme ayarlarıyla yeniden yayınlayın.
