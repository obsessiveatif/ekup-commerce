# Özellikler

*English: [FEATURES.md](../FEATURES.md)*

## Deneyim

- **Açılış dünyası.** Marka renklerinde kısa bir WebGL dünya animasyonu. Ziyaretçinin kendi bölgesinden başlar (ayarlıysa konum uç noktasından, değilse tarayıcının saat diliminden; ağ çağrısı yok, veri saklanmaz) ve kısa yoldan kahvenin kavrulduğu Türkiye'ye döner. Azaltılmış hareket, yavaş cihaz veya hata durumunda kendini atlar. Mağazayı asla engellemez.
- **Kaydırmaya bağlı film.** Bir kaydırma, kaydırma hareketi veya ↓ tuşu tam bir bölüm oynatır ve film bir sonraki durakta bekler; 4–6 hareketle tüm hikâye anlatılır. Trackpad ataleti emilir, tek hareket sahne atlatmaz. "Kahveye geç" her zaman vardır. Masaüstü ve mobil dosyalar, klavye desteği, azaltılmış harekette sabit kareler, hata yedeği.
- **"Neden premium" bölümleri.** Her durakta buzlu cam bir açıklama ve görüntünün arkasında dev bir kelime ("Cherry", "Origin", "Roast", "Ritual", "EKÜP").
- **Alışverişli final.** Film üç pakette biter; amber cam üzerinde İncele / Sepete ekle düğmeleri çıkar, sonra normal ana sayfaya dönüşür. Yukarı kaydırmak filmi tekrar oynatmaz; sayfayı yenilemek veya *Our Story* oynatır.
- **Koleksiyon.** Dört kahve (Espresso, Filtre çekirdek, Filtre öğütülmüş, MİRAS Türk kahvesi) cam vitrinlerde; üzerine gelince ışık süzülür ve hafif eğilir, aile filtreleri, çekirdek / öğütülmüş seçimli ürün pencereleri.
- **Neden farklı tadı var.** Kahvenin neden premium olduğunu anlatan dört cam karttan oluşan koyu kahve bölümü.
- **Demleme rehberi, çağrı, SSS, alt bilgi** aynı cam sistemle yeniden tasarlandı.

## Alışveriş sepeti

- **Cam klasör sepet.** Sepet, krema mermer arka panel üzerinde füme camdan bir klasördür. Her kahve içinde bir karttır. Üzerine gelince cam size doğru eğilir, tıklayınca kahveler yelpaze gibi açılır, bir kahveye tıklayınca detayı açılır, ··· menüsünde Ödeme ve Sepeti boşalt vardır.
- **Sepete uçuş.** Paket karttan kalkar, kavis çizer ve üst menüdeki sepete düşer; sepet onu yumuşakça yakalar, sayı döner, sepet açılır ve yeni kahve klasöre düşer.
- Kahve başına 1–20 adet, ara toplam, tarayıcıda saklama, sekmeler arası eşitleme; fiyatlar her zaman katalogdan yeniden hesaplanır (saklanan veriye güvenilmez).
- **Ödeme** bir uç nokta ayarlanana kadar demo modunda çalışır; sonra sepeti Shopify'a (veya sizin sisteminize) verir ve onun ödeme sayfasına yönlendirir.

## Hareket sistemi

Her yerde yavaş, sakin ve yumuşak: ışık cam kontrollerde imleci izler, ana düğmeler imlece birkaç piksel eğilir, basışlar yumuşakça içe çöker, bölümler bir kez yerine yükselir, pencereler ve sepet süzülerek gelir, kaydırdıkça üst menünün camı koyulaşır. Hepsi `prefers-reduced-motion` ile kapanır.

## Güven, yasal ve yayın

- Gizlilik, Satış Koşulları, Kargo, İade, Çerezler, Erişilebilirlik ve İletişim sayfaları; tek ayar dosyasından doldurulur.
- Çerez ve depolama bildirimi (yalnızca zorunlu depolama; takip kodu yok).
- "Biri az önce sipariş verdi" bildirimi: **varsayılan olarak kapalı**. Gerçek sürüm hazır: son siparişler uç noktasıyla açılır ve yalnızca gerçek, ödenmiş siparişleri gösterir (isim yalnızca izinle).
- Ödeme canlıya geçince demo etiketleri tek anahtarla kapanır.
- SEO: başlıklar, açıklamalar, canonical adresler, Open Graph ve Twitter kartları, `sitemap.xml`, `robots.txt` (yayına kadar indekslemeyi engeller), favicon seti ve web manifest.
- Güvenlik başlıkları ve statik dosyalar için uzun önbellek (`netlify.toml` içinde; başka sunucuya taşıyabilirsiniz).

## Erişilebilirlik

Görünür odaklı klavye erişimi, odağı tutan ve geri veren pencereler, sepet ve bölüm değişiklikleri için ekran okuyucu duyuruları, içeriğe atla bağlantısı, her yerde azaltılmış hareket desteği ve `backdrop-filter` olmayan tarayıcılar için okunur yedekler.
