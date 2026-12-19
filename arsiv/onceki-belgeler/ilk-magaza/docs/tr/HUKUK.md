# Yasal sayfalar: nasıl hazırlandı, neler gerekli

*English: [LEGAL.md](../LEGAL.md)*

**Bunlar şablondur, hukuki tavsiye değildir.** ABD stoğundan paketli kahve satan, yalnızca ödeme için gereken bilgiyi toplayan, reklam veya takip kodu kullanmayan ve ödemeyi bir sağlayıcıya (Shopify) bırakan bir ABD online mağazası için yazıldı. **Avukat seçimi ve incelemesi sizin ekibinizdedir**; yayından önce bir ABD avukatına inceletin.

## Sayfalar

| Sayfa | Adres | Dayanak |
|---|---|---|
| Gizlilik Politikası | `/legal/privacy/` | CCPA/CPRA (Kaliforniya) ve benzeri eyalet gizlilik yasaları (Colorado, Connecticut, Virginia ve diğerleri): toplanan veri türleri, amaçlar, paylaşım, saklama süresi, haklar, satış/paylaşım yok, çocuklar, iletişim. Basitlik için en koruyucu haklar her müşteriye tanınır. |
| Hizmet ve Satış Koşulları | `/legal/terms/` | Standart e-ticaret koşulları: siparişin kabulü, fiyat, ürün açıklamaları (tat notları ≠ içerik), hasar riski, sorumluluk sınırı, uygulanacak hukuk. |
| Kargo Politikası | `/legal/shipping/` | FTC Posta, İnternet veya Telefonla Sipariş Kuralı: ne zaman gönderileceğini söyleyin, gönderilemezse bildirin/iade edin. |
| İade ve Geri Ödeme | `/legal/returns/` | Gıda ürünleri: açılmamış ürün iadesi, açılmış ürün iadesi yok, hasarlı veya yanlış ürüne değişim. |
| Çerezler ve Depolama | `/legal/cookies/` | Sitenin tam olarak neyi sakladığı. Yalnızca zorunlu depolama var; ABD'de izin bandı yasal olarak gerekmez, bildirim bilgilendirme amaçlıdır. |
| Erişilebilirlik | `/legal/accessibility/` | WCAG 2.2 AA hedefi ve iletişim yolu (ABD'de ADA kaynaklı ihtarnameler yaygındır). |
| İletişim | `/contact/` | Destek e-postası, telefon ve form. |

## Sizin sağlamanız gerekenler

`.env` (veya `src/config/store.config.js`) içine doldurun. Sayfa metnindeki her `[köşeli parantez]` buradan gelir:

- Şirket unvanı, kayıtlı adres ve kuruluş eyaleti
- Destek e-postası, gizlilik e-postası, destek telefonu
- Politika yürürlük tarihi
- Kargo kapsamı, son sipariş saati, kargo firmaları, teslim süreleri, ücretsiz kargo eşiği (`src/data/legal.js` → shipping)
- İade süresi ve iade kargosunu kimin ödediği (returns)

## Avukatınızın onaylaması gerekenler

1. Size uygulanan eyalet gizlilik yasası eşikleri ve "Do Not Sell or Share" bağlantısının gerekip gerekmediği (yalnızca reklam veya takip aracı eklerseniz).
2. Satış vergisi tahsilatı (Shopify ödeme kullanılırsa Shopify Tax halleder).
3. İthalatçının FDA gıda tesisi kaydı ve ABD etiketlerinin FDA etiket kurallarına uygunluğu (İngilizce etiket, metrik ve ABD biriminde net ağırlık, üretici/dağıtıcı adı ve adresi, menşe ülke).
4. Pazarlama iddiaları: bkz. [DOGRULANACAK-IDDIALAR.md](DOGRULANACAK-IDDIALAR.md). FTC, nesnel iddialar (menşe, rakım, ayıklama, tazelik) için kanıt ister.
5. Satın alma bildirimi yalnızca gerçek siparişleri gösterebilir.
6. E-posta pazarlaması: CAN-SPAM (abonelikten çıkma bağlantısı, fiziksel adres); SMS için açık yazılı izin (TCPA).

## Metni değiştirmek

Tüm politika metinleri `src/data/legal.js` içinde düz bölümler halindedir. Düzenleyin, yeniden derleyin, bitti. Gezinme, alt bilgi bağlantıları ve site haritası kendiliğinden güncellenir. Not: sayfalar sitede İngilizcedir, çünkü ABD müşterilerine yöneliktir.
