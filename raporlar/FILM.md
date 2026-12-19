# Daldan fincana · Film ve etkileşim

[Filmi aç](https://ekup-coffee-studio.netlify.app/assets/film/ekup-1080.mp4) · [Etkileşimli final](https://ekup-coffee-studio.netlify.app/#cup) · [29 karelik pano](../uretim/29-kare-onizleme-v8.jpg) · [Metin v8](../arsiv/promptlar/11-site-metinleri-v8.md)

30 saniyelik sessiz kurguda saniyede 24 kare bulunur. Metin ve seçim düğmeleri web sayfasında görüntünün üzerinde çizilir. İzleyici duraklarda istediği kadar bekleyebilir. İnternet hızına, duraklamalara ve yumuşak hız geçişlerine bağlı olarak deneyim süresi film süresinden uzundur.

| Durak | Kare | Film zamanı | İçerik |
|---|---:|---:|---|
| Açılış | 0 | 0,00 sn | Dal ve kiraz, mikroiklim ve toprak |
| İlk hareket | 113 | 4,71 sn | İki çekirdek, seçim ve genetik |
| İkinci hareket | 212 | 8,83 sn | Kavurma profili |
| Üçüncü hareket | 380 | 15,83 sn | Öğütme ve doz |
| Dördüncü hareket | 719 | 29,96 sn | Dolum, kapanma ve inişten sonra fincan ve üç ürün |

Her hareketin başında ve sonunda hız değişir. Sahne durunca başlık ve açıklama sırayla görünür. Hareketi azaltma tercihi ve oynatma hatasında durak görselleri kullanılır. Ambalajların üzerinde ürün baskıları korunur. Fincan çevresindeki ürünler film bittiğinde [etkileşimli katmana](../src/scripts/orbit.js) geçer.

## Dosya seçimi

- [Son UHD kopyası](../uretim/EKUP-Seedance-2.5-Print-UHD.mp4) ambalaj düzeltmelerini içerir. Bu dosya Seedance 2.5 görüntülerinden yerelde büyütülüp işlendi. Doğrudan modelin ürettiği doğal 4K iddiası yoktur. Hızlı veya çok eğik açılarda küçük baskılar yumuşayabilir.
- [Üretim klasörü](../uretim/) temel ve ara klipleri, 30 saniyelik ana kurguyu, düzeltme öncesi UHD dosyasını ve [ara bölüm referanslarını](../uretim/orta-bolum/) içerir. `Final-UHD` önceki kopya, `Print-UHD` en son kopyadır.
- [Web dosyaları](../public/assets/film/) küçük ekran için 720p, diğer ekranlar için 1080p sürümleridir. Görüntü kaynakları, beş durak ve final katmanları aynı klasörde tutulur.
- [Hareket mantığı](../src/scripts/video-story.js) ve [zaman kodları](../src/scripts/film-copy.js) birlikte güncellenir. Yeni kurgu hazırlanırsa durak fotoğrafları, fincan maskesi, üç paket koordinatı, ambalaj eşleşmesi ve dört hareket yeniden test edilmelidir.

## Yeniden üretim

Ambalaj düzeltmesi için FFmpeg, Python 3, OpenCV ve NumPy gerekir. Depo kökünde `python3 uretim/filmi-tamamla.py --preview` ara kontrol karelerini üretir. Tam işlem için `python3 uretim/filmi-tamamla.py uretim/EKUP-Seedance-2.5-Final-UHD.mp4 dist-checks/yeni-film.mp4` çalıştırılır. Önce önizlemeyi alın veya hedef klasörü oluşturun. Betik mevcut hedefin üzerine yazmaz. Yeni film, kare sayısı ve ambalaj konumları bu kurguya uygunsa aynı işleme alınabilir. Yeniden video üretimi için [ana istem](../arsiv/promptlar/06-venice-seedance-30s-master-prompt-dec.txt) ve [geçiş istemleri](../arsiv/promptlar/07-venice-28-transition-prompts-dec.txt) saklandı.
