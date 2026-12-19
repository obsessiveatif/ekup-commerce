# EKÜP Coffee Studio · v2

[Canlı önizleme](https://ekup-coffee-studio.netlify.app/) · [Camlı final](https://ekup-coffee-studio.netlify.app/#cup) · [Mağaza](https://ekup-coffee-studio.netlify.app/products/) · [Telefon ve masaüstü](https://ekup-coffee-studio.netlify.app/preview/)

## Teslim raporu

Ana kaynaklar, `ekup-files` içindeki `ekup-glass-cart` dalının 328168f sürümü ve EKÜP Studio’daki Seedance 2.5 kurgusu. Önceki projenin Türkçe ve İngilizce belgeleri [arşivde](https://github.com/obsessiveatif/ekup-studio/blob/main/docs/archive-claude/README.md). Arşivdeki eski sürüm numaraları, bağlantılar ve yayın planı tarihsel kayıttır. Güncel dosyalar [film rehberi](https://github.com/obsessiveatif/ekup-studio/blob/main/docs/FILM.md), [mağaza bağlantıları](https://github.com/obsessiveatif/ekup-studio/blob/main/docs/INTEGRATION.md) ve [onaylı İngilizce metinler](https://github.com/obsessiveatif/ekup-studio/blob/main/docs/copy-v8.md).

| Bölüm | Sonuç |
| --- | --- |
| Açılış | Küre bağlantının yaklaşık bölgesinden Türkiye’ye döner. Ağ verisi gelmezse saat dilimini kullanır. GPS izni istemez. Giriş atlanabilir. |
| Film | Dört kaydırmada beş okuma anı. Sahne sonuna doğru hız düşer, görüntü durunca başlık ve açıklama sırayla belirir. Paket dolumu ile final arasında ayrıca tıklamak gerekmez. |
| Ambalajlar | Üç ürünün kendi baskısı, hareketli ön yüzler izlenerek yerleştirildi. Çok eğik veya bulanık anlarda küçük harfler yumuşayabilir. 30 saniyelik UHD kopya yerel olarak büyütüldü. Tarayıcı, ekran genişliğine göre 720p veya 1080p sürümü oynatır. |
| Final | Referans videosundaki önde ve arkada hareket fikri onaylı 29. kareye uygulandı. Gerçek paket görünümü korunur. Kehribar camlı ürünler fincan çevresinde yavaşça döner. Sürükleme, duraklatma, oklar, ürün ayrıntısı ve hızlı ekleme çalışır. |
| Mağaza | Dört ürün, üç kategori, iki filtre kahve seçeneği. Açık cam menü, hareketli ışık, paket uçuşu, cam sepet, miktar takibi ve tarayıcıda saklama. |
| İçerik | Katlanır dört kalite açıklaması, demleme yöntemleri, hareketli bakır nokta deseni, klavyeyle açılan sorular, marka hikâyesi, iletişim ve altı politika sayfası. |
| Erişilebilirlik | Hareketi azaltma tercihinde küre ve otomatik dönüş devre dışı. Film yerine durak kareleri seçilebilir. Normal kullanımda oynatma duraklatılıp sürdürülebilir. |
| Yayın | Netlify önizlemesi herkese açık. Kaynak depo özel. Arama motoru indekslemesi kapalı. GitHub ve Netlify yayınları ayrı. |

### Kontroller

- On otomatik test, örnek mağazanın sepetini, hatalı verileri, formları, ödeme isteklerini, anonim siparişleri, coğrafi rotayı, dört hareketi ve metin uyumunu kapsar. `npm test` ile tekrarlanır.
- Canlı sistemde `node tests/live.mjs` ile 29 okuma kontrolü yapıldı. Sayfalar, ürün listesi, konum, anonim siparişler, görseller, video aralık desteği, site haritası ve 404 yanıtı kontrol edildi. Ödeme, iletişim ve bülten yalnızca POST kabul ettiği için GET yanıtları 405’tir.
- WebKit üzerinde telefon ve masaüstü boyutlarında küre, dört durak, ürün seçimi ve sipariş vermeden sepet önizlemesi denendi. Farklı genişliklerde duraklar ayrıca kontrol edildi. Fiziksel cihaz denemesi yapılmadı.

### Satış için açık kalanlar

Fiyatlar örnektir. Canlı ödeme, e-posta teslimi, bülten ve sipariş bildirimi kapalıdır. İletişim sayfası e-posta taslağı açar. Gerçek satıştan önce dört ürünün fiyatı, stok kodu, baskı bilgisi, içerik iddiaları, şirket adresi, kargo, iade ve gizlilik metinleri doğrulanmalı. Sağlayıcı bağlantıları ve deneme siparişi için [entegrasyon rehberini](https://github.com/obsessiveatif/ekup-studio/blob/main/docs/INTEGRATION.md) kullanın.

## Release review

The previous glass storefront and the Seedance 2.5 film now share one Astro site. The original typography and five English copy blocks are HTML. A location-aware canvas globe introduces the film. The fourth gesture takes the viewer through filling, sealing and the copper cup. A brief focus shift lands on the approved amber-glass image. Each pack then becomes an independent, keyboard-accessible control. The orbit supports drag, pause, rotation and quick add. Open [the landing composition](https://ekup-coffee-studio.netlify.app/#cup) to review it directly.

The four-coffee collection, animated glass bag, guide, FAQ and shader were adapted from the previous storefront. The public preview uses sample USD prices, a local cart and email drafts. There is no live payment, order intake or newsletter delivery. Confirm product claims, prices, company information and policies before enabling store integrations. The attached 4K delivery is an upscale. See [film notes](https://github.com/obsessiveatif/ekup-studio/blob/main/docs/FILM.md) for source quality, render steps and frame numbers and [service setup](https://github.com/obsessiveatif/ekup-studio/blob/main/docs/INTEGRATION.md) for the API contracts.

Run `npm test` for local checks. Run `node tests/live.mjs` for read-only HTTP checks. No order is placed by either suite.
