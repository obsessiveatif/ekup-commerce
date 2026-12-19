# EKÜP üretim arşivi

Arşivdeki dosyalar tasarım sürecini korur. Güncel uygulama [src](../src/) ve [netlify](../netlify/) altında, güncel raporlar [raporlar](../raporlar/) altındadır. Eski yayın bağlantıları, ekran görüntüleri, stoklar, kontrol listeleri ve fiyatlar geçmiş sürümlere aittir. Klasörleri internete açmayın.

## Görseller ve sunumlar

- [Yönetmen sunumu, görsel v19, metin v8, senaryo v12](masaustu/EKÜP%20-%20Görseller%20v19%20-%20Metin%20v8%20-%20Senaryo%20v12/Yonetmen%20sunumu%20-%20v19%20text%20v8%20senaryo%20v12.pptx) ve [ilk sunum](tasarim-sureci/EKUP%20-%20Yeni%20Film/Kilit%2001/EKUP%20-%20Yonetmen%20sunumu.pptx).
- [Masaüstü çalışmaları](masaustu/) içinde yazılı ve yazısız altı karelik panolar, sürüm dosyaları, [29 karelik akış](masaustu/EKUP-29-Kare-v8/), [ara bölüm](masaustu/EKUP-Orta-Bolum-4K-Hazirlik/) ve [Venice kurgusu](masaustu/EKUP-Venice-Kurgu/) bulunur.
- [Marka ve ürün çalışmaları](marka/) ile [tasarım geçmişi](tasarim-sureci/) görsel denemeleri ve eski kurguları içerir.
- [Hareket referansı](hareket-referansi/) tasarım karşılaştırması içindir. Sitede yayımlanmaz. [Seedance denemeleri](seedance-denemeleri/) ve [üretim filmleri](../uretim/) ayrı tutulur.
- [İlk teslim](ilk-teslim/) ve [önceki belgeler](onceki-belgeler/) tarihsel kayıttır. Taşınmış dosyalara giden eski göreli bağlantılar çalışmayabilir. Güncel konumlar için CSV dosyasının son sütununu kullanın.

## Üretim istemleri

[İstemler klasöründeki](promptlar/) 01–05 numaralı kayıtlar Flow, Higgsfield, görsel yönetim, durağan kare ve film geçmişini kapsar. [06 ana istem](promptlar/06-venice-seedance-30s-master-prompt-dec.txt) ve [07 geçişler](promptlar/07-venice-28-transition-prompts-dec.txt) Venice için hazırlanmıştır. 08–10 senaryo, ara bölüm ve kurgu notlarıdır. [11 onaylı metinler](promptlar/11-site-metinleri-v8.md) web sayfasındaki İngilizce v8 metinlerinin denetim kaynağıdır. Yeni bir sürüm yapılırsa bu özgün dosyaları saklayıp yeni dosyaya ayrı sürüm verin.

## Önceki kodlar

[Altı kaynak arşivi](onceki-kodlar/) eski ilk teslimi, Claude sürümünü, Studio v2’yi ve çekim, kurgu, ara kare betiklerini içerir. Bunlar karşılaştırma amaçlı kod kopyalarıdır. Ayrı birer çalışır site paketi olarak hazırlanmadı. Ortak medya, çalışma ortamı ve eski bağımlılıklar arşivlerin içinde tekrarlanmaz.

## Bütünlük

[Dosya dizini](dosya-dizini.csv) 1.437 kaynak eşlemesini kapsar. Aynı içeriğe karşılık gelen kaynaklar ortak bir dosyaya gidebilir. 712 dosya arasında 49 MP4, 338 PNG, 109 JPG, 19 WebP, 6 SVG, 2 PowerPoint, 11 PDF ve destekleyici dosyalar bulunur. Sayılar bu dizinin kapsamına aittir. Sonradan eklenen kod arşivleri ile test ekran görüntüleri ayrıca saklanır. `npm run arsiv:kontrol` her eşleşmenin boyutunu ve SHA-256 özetini karşılaştırır. Özetler teslim kopyalarına aittir.

Kimlik bilgileri, oturum verileri, geçici imzalı bağlantı içeren teknik kayıtlar, tekrar niteliğindeki sıkıştırılmış dosyalar ve ilgisiz dosyalar dışarıda bırakıldı.
