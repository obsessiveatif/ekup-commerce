# EKÜP · Hareket ve etkileşim tasarımı

**3.1.0** · [Filmi aç](https://ekup-coffee-studio.netlify.app/#story) · [Kadranı dene](https://ekup-coffee-studio.netlify.app/#why-ekup) · [Kahve seçiciyi aç](https://ekup-coffee-studio.netlify.app/#finder)

## Sitede neler değişti?

- **Film.** 30 saniyelik kaynak, dört kaydırma hareketi ve beş okuma durağı korundu. Bölüm adı, başlığın iki bölümü ve açıklama kısa aralıklarla beliriyor. Açılıştaki ışık fare hareketini izliyor. Hareketli çekimde bu vurgu geri çekiliyor.
- **Fincan.** Buhar fincanla aynı koordinat sisteminde yükseliyor. Kehribar camın yansıması paketin dönüş açısına bağlı. Sürükleme bırakıldığında paketler son hareketin hızına göre kısa bir mesafe daha kayıyor. Döndürme düğmeleri ve duraklatma denetimi yerinde kaldı.
- **Koleksiyon.** Dört ambalajın kendi zemin rengi var. Filtre değiştiğinde seçili düğmenin altındaki gösterge yer değiştiriyor. Ekranda kalan paketler yeni konumlarına kayıyor. Ürün ayrıntısındaki görsele dokunmak etiketi büyütüyor. Tekrar dokunmak eski ölçüye döndürüyor.
- **Kadran.** Köken, seçim, kavurma ve öğütme aynı anda tek bir ayrıntıyı öne çıkarıyor. Görsele dokunun, yatay kaydırın veya odak üzerindeyken sağ ve sol okları kullanın. Metin başlıkları da ilgili sahneyi açıyor.
- **Demleme ve ürün seçimi.** Üç adımlı rehberin hemen altında, ekipman çizimleriyle kahve seçilebiliyor. Cezve MİRAS’a, espresso makinesi Espresso’ya götürüyor. Filtre için öğütücü sorusunun cevabı doğru South America paketini açıyor. Yanıtlar kaydedilmiyor.
- **Çanta.** Adet değişikliğinde ürünün satırı, klavye odağı ve çantanın açık konumu korunuyor. Güncellenen miktar ile tutar kısa bir hareketle değişiyor. Ürün tamamen çıkarıldığında kalan satırlar boşluğu kapatıyor.

![Bakır kadran](gorseller/kadran.jpg)

<img src="gorseller/bulucu.jpg" width="32%" alt="Ekipman seçimi"> <img src="gorseller/eslesme.jpg" width="32%" alt="Öğütülmüş filtre önerisi"> <img src="gorseller/paket.jpg" width="32%" alt="Ürün detayı ve büyütme düğmesi">

## Hareket kontrolü

Üst çubuktaki dairesel düğme, o sayfadaki dekoratif hareketleri durdurur. Film ve fincan çevresindeki ürünlerin kendi oynatma kontrolleri vardır. Ekran dışında kalan bölümlerin ışık ve yansıma döngüleri bekler. Pencere açıkken veya sekme arka plandayken süsleme hareketleri durur. İşletim sisteminde hareket azaltma açıksa film duraklarına doğrudan geçilebilir.

## Uygulama ve denetim

[Kadran](../src/components/PremiumPoints.astro) ve [kahve seçici](../src/components/StoreCTA.astro) ayrı Astro bileşenleridir. [Hareket denetimi](../src/scripts/motion.js), [stil kuralları](../src/styles/interactions.css), [fincan çevresindeki dönüş](../src/scripts/orbit.js) ve [çanta](../src/scripts/store.js) mevcut tarayıcı özelliklerini kullanır. Yeni bir harici animasyon kütüphanesi eklenmedi.

Yerel önizleme açıkken `node tests/hareket.cjs` çalıştırılabilir. [Denetim](../tests/hareket.cjs) 390 ve 1366 piksel genişlikte önerileri, durdurma düğmesini, kadranı, menüyü, ürün ayrıntısını, çantayı ve azaltılmış hareket seçimini sınar. Ekran görüntüleri `deneme-ciktilari` altına yazılır.

## Görsel araştırma

Çanta ve sayı değişimlerinde [60fps](https://60fps.design/snippets), simgelerin tepki biçiminde [Design Spells](https://designspells.com/), bölüm geçişlerinde [MotionSites](https://motionsites.org/motion), başlığın kademeli açılmasında [Prompt Motion](https://promptmotion.io/prompts/make-it-move) örneklerinden ilham alındı. Kadran, ekipman çizimleri ve hareketler EKÜP için kodlandı.
