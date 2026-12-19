# Film

*English: [FILM.md](../FILM.md)*

## Yeni filmi yerleştirmek (örn. final Seedance 2.5 / Venice filmi)

1. **Masaüstü** (1920×1080 veya 1280×720, H.264, 24 fps, sessiz, akıcı atlama için 0,5 sn'de bir anahtar kare) ve **mobil** (960×540) MP4, bir **poster** (ilk kare, WebP) ve bir **son kare** (WebP) dışa aktarın.
2. Bunları `public/assets/film/` içine koyun ve `src/scripts/film-copy.js` içindeki `FILM` ayarını bu dosyalara yönlendirin.
3. `FILM_CHAPTERS` ayarlayın: her kaydırma durağı için bir kayıt (4–6 en iyisi). `end`, filmin durduğu saniyedir; hareketin doğal olarak durduğu kareleri seçin. `word`, `title`, `emphasis`, `note` ekrandaki metinlerdir.
4. Son karedeki üç tıklanabilir paket alanını hizalayın: `src/styles/video-story.css` içinde `.film-complete .pack-hotspots { inset: … }`.
5. İsteğe bağlı: sayfa arka planının görüntüyle kaynaşması için `src/scripts/film-backdrop.js` içindeki kenar renklerini yeniden örnekleyin.
6. `npm run build` ve kontrol: bir hareket = bir bölüm, son durak mağazayı gösteriyor, Atla çalışıyor, mobil mobil dosyayı oynatıyor.

Şu anki film: 29 anahtar kareden kurulan 30 sn.lik v8 Venice/Seedance kurgusu (`ekup-v8.mp4`), duraklar 4,6 / 7,8 / 11,6 / 21 / 30 sn. Son kare kehribar cam içindeki üç paket ve bakır fincan; tıklama alanları `src/styles/glass.css` içinde.

## Filmler nasıl yapıldı

| Aşama | Araç | Dosya |
|---|---|---|
| Ekim: dört 10 sn'lik klipten 39,5 sn'lik "Flow" filmi | Google Flow | [01-flow-prompt-library-oct.md](../film/01-flow-prompt-library-oct.md) |
| Kasım: fotografik 60 sn inceleme, 18 sn Atelier kurgusu, 16 sn yeniden yapım | Higgsfield · Seedance 2.5, Flux | [02-higgsfield-production-record-nov.json](../film/02-higgsfield-production-record-nov.json) |
| Sanat yönetimi ve görsel referanslar | ImageGen | [03-visual-directions.md](../film/03-visual-directions.md), [04-imagegen-still-prompts.md](../film/04-imagegen-still-prompts.md) |
| Geçmiş, hatalar ve kabul kuralları | — | [05-film-history.md](../film/05-film-history.md) |
| Aralık: Venice'te Seedance 2.5 için 29 anahtar kareli 30 sn ana prompt | Venice · Seedance 2.5 çoklu referans | [06-venice-seedance-30s-master-prompt-dec.txt](../film/06-venice-seedance-30s-master-prompt-dec.txt), [07-venice-28-transition-prompts-dec.txt](../film/07-venice-28-transition-prompts-dec.txt) |
| Aralık: senaryo (Türkçe) | — | [08-new-film-screenplay-tr.md](../film/08-new-film-screenplay-tr.md) |

Promptlar üretim araçlarına verildiği gibi İngilizce bırakıldı. Film yaratıcı bir görselleştirmedir; gösterilen ekipman temsilidir ve paket üzerindeki yazılar kaynak görüntüden gelir, final İngilizce ambalajla karşılaştırın.
