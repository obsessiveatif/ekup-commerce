# EKÜP existing public website audit

2026-10-18. Read-only audit. Sources: `work/site-audit/public-pages.json`, `home-links.json`, the corresponding HTML/text snapshots, supplementary `editorial-pages.json`, and root-agent browser observations explicitly marked below. No forms, comments, orders, emails, registrations or login requests were submitted by this reviewer. The furniture-image response was identified from the JSON redirect record; its binary `.txt` artifact was not read.

## Observed route map

All paths below use https://ekupcoffee.com. The 12 main HTML pages below returned 200 in fetched snapshots; the wishlist destination instead returned an image. Query variants are flows, not necessarily different content pages.

| Route | Purpose / observed content |
|---|---|
| `/` | Turkish homepage, four espresso product cards, story and shop CTAs. Browser title **E³ Coffee**. |
| `/about-us-3/` | About, mission, vision, values, tasting profile, shop/contact CTAs. |
| `/contact-us/` | Bursa address, phone, email, name/email/subject/message form. |
| `/shop/` | Four results; all apparently duplicated 1000 g Espresso Barista Selection at ₺2,000. |
| `/urun-kategori/kahve/` | Coffee category listing the same products. |
| `/urun/e3-coffee-espresso-barista-selection-cekirdek-kahve-1000g/` | Main apparent 1000 g espresso product, ID 29602; description/additional-info tabs, three linked product-image URLs, quantity/cart controls. |
| `/urun/e%C2%B3-coffee-espresso-barista-selection-cekirdek-kahve-1000-g/` | Apparent duplicate, ID 29604. |
| `/urun/e%C2%B3-coffee-espresso-barista-selection-cekirdek-kahve-1000-g-2/` | Apparent duplicate, ID 29606. |
| `/urun/e%C2%B3-coffee-espresso-barista-selection-cekirdek-kahve-1000-g-3/` | Apparent duplicate, ID 29608. |
| `/hesabim/` | Login and registration UI. Register link `?action=register`; login form action `?action=login`. Registration says email will receive password-setup link. |
| `/hesabim/lost-password/` | Username/email password-reset form. |
| `/sepet/` | Empty cart and return-to-shop; checkout link `/odeme/` observed. |
| `/eames-lounge-chair-2/` | **Wishlist link redirects to `/wp-content/uploads/2021/08/eames-lounge-chair-2.jpg`.** Furniture theme/demo remnant. Product wishlist links often instead point to `/?attachment_id=267`; these are not demonstrated working wishlists. |
| `/odeme/` | Linked checkout destination; root inspected its empty-cart flow. This review did not test an order or payment. |
| `/?page_id=3` | Registration's privacy-policy link; root's browser inspection found a 404. |
| `/?s=espresso&post_type=post` | Header search route; root observed **Nothing Found** despite espresso products. Search targets posts in the inspected configuration. |

Observed listing query controls: `per_page=9|12|18|24`, `shop_view=grid&per_row=2|3|4`, and an `orderby` form with default, bestseller, newest, low-to-high and high-to-low choices. Add-to-cart links use IDs 29602/29604/29606/29608 on various referring paths. Product tabs use `#tab-description` and `#tab-additional_information`. `Quick view`, `Add to compare`, gallery enlargement, search and menu UI exist, but a blank/hash href by itself is not proof a JavaScript control is broken. The account/contact/cart forms' visible structure was read; delivery, validation, persistence and payment success were not tested.

### Additional editorial routes discovered through search sidebar

These eight routes were fetched independently on 2026-10-18, all HTTP 200. Every internal content link discovered in this editorial set resolved back to this set or the main routes above; no additional linked content route remained in that set.

| Route | Content |
|---|---|
| `/blog/` | Lists three non-coffee posts below. |
| `/author/egaz16/` | Author archive listing the same three posts. |
| `/category/kamp/` | Camping category, one post, Sept 6, 2026. |
| `/category/mangal/` | Barbecue category, one post, Sept 5, 2026. |
| `/category/outdoor/` | Outdoor category, one post, Sept 4, 2026. |
| `/ilk-kez-kamp-yapacaklar-icin-temel-ekipman-rehberi/` | First-time camping equipment article: tent, sleeping bag/mat, lighting, cooking kit. Explicitly promotes **Ecamp** store. |
| `/dogada-mangal-keyfi-guvenli-ve-lezzetli-puf-noktalari/` | Barbecue charcoal, cooking and fire-safety article. Explicitly promotes **Ecamp** barbecue products/charcoal. |
| `/outdoor-yuruyuslerinde-hafif-ve-dayanikli-ekipman-secimi/` | Hiking gear article: backpack, folding furniture, survival kit, water/food/lighting; promotes “our Outdoor collection.” |

Posts have public comment forms targeting `/wp-comments-post.php`; none submitted. Sidebars link **OUR INSTAGRAM** to `https://www.instagram.com/ozdesignfurniture/`, unrelated furniture branding. Category cards attribute posts to `egaz16`. These are public, reachable brand-confusion sources, not coffee education worth migrating. Social widgets also show unexplained number pairs; do not treat those as verified engagement metrics.

## Valuable brand information worth preserving with attribution

- Existing site's brand narrative: Energy · Espresso · Enjoy; “Good coffee at every stop”; accessible barista-quality coffee at home, office or on the road; roasting and packaging in Turkey.
- About page names **Burak İzgi Enerji San. ve Tic. A.Ş.**, Bursa, as the company behind the brand. Product text labels it brand owner. This is not the same corporate role as the U.S. packaging's manufacturer **Galata Kahve Sanayi ve Ticaret Limited Şirketi** and distributor **Izgi Imports Inc.** Confirm the relationship and which entity operates the U.S. site; differing role labels alone do not establish a contradiction.
- Contact: **Odunluk Mah. Mihraplı Cad. No: 18, Nilüfer / Bursa**; **0224 453 02 82**; **info@ekupcoffee.com**. This is a different address from the packaging manufacturer, and may simply be an office; do not swap them casually or use the Turkish phone as U.S. support without approval.
- About invites bulk-order and dealership enquiries, supporting a future B2B contact concept, without proving a U.S. wholesale program exists.

## Product conflicts with the supplied U.S. PDFs

| Field | Existing Turkish web espresso | Supplied U.S. espresso PDF | Implication |
|---|---|---|---|
| Name / range | E³ Coffee Espresso Barista Selection; four near-identical listings | EKÜP Espresso; four **different** SKUs across all PDFs | Existing product structure is not a U.S. catalog. |
| Weight | 1000 g (35 oz) | 500 g / 17.6 oz (1 lb 1.6 oz) | Do not carry price or quantity over. |
| Species | 100% Arabica in descriptions | No species/blend declared | Obtain approved U.S. specification. |
| Acidity | Low | Medium | Material conflict; possible different blend/profile, not resolvable from these materials. |
| Body | High | Medium | Same. |
| Tasting notes | Dark chocolate, hazelnut, dried fruit | Dark chocolate, dried fruit | Hazelnut does not transfer automatically. |
| Packaging freshness claim | Resealable, aroma valve; “retains first-day freshness” | Cool/dry storage, PD/BBD text; no such preservation promise | Avoid absolute freshness claim; substantiate actual packaging and shelf-life behavior. |

Three duplicate product additional-information tables extract **“Kahve Türü / 0 Arabica”**, despite their descriptions saying 100% Arabica. The plain `e3...1000g` route's table says `%100 Arabica`. This is a concrete catalog-data inconsistency, not evidence of an actual zero-Arabica blend.

The Turkish website does not expose the U.S. MİRAS 100 g, 250 g whole-bean drip or 250 g ground drip products among its four listed results. All supplied PDFs explicitly say Turkey-roasted/packed **imported** beans; the Turkish website's Turkey-roasted claim is consistent with that, but neither supports Turkish farm-origin storytelling.

## Main UX/content issues

1. **Unreconciled identity:** EKÜP domain/assets versus E³ Coffee titles and text; imported-store remnants in wishlist, blog, Instagram and footer theme credits (“WoodMart”, “WooCommerce Themes”).
2. **Duplicated catalog:** four identical-looking 1 kg products, with one faulty species attribute copied three times, instead of the supplied U.S. range.
3. **Broken trust path:** root found privacy link 404. No shipping, returns, terms, FAQ, brew guide, origin-traceability, accessibility, or U.S. region-selector links appear in the inspected primary/footer navigation. This means not found in the inspected link set, not proof no unlinked page exists.
4. **Promises without supporting detail:** homepage advertises free shipping above an unspecified threshold, easy returns/exchanges and secure payment. No observed linked policy details or tested payment confirms how they operate; none should be transferred as U.S. promises.
5. **Mixed languages:** Turkish content mixed with “Login / Register,” “Wishlist,” “Quick view,” “Add to compare,” account boilerplate, “Shop,” “Cart,” and English empty-cart text.
6. **Product discovery mismatch:** header search inspected with `post_type=post` returns no result for espresso while product catalog contains espresso; blog search exposes unrelated old content.
7. **Insufficient product evidence:** no farm, exact growing region, cultivar, processing method, roast date/profile, cupping evidence, rest interval or U.S. delivery policy established. Marketing language alone cannot supply them.

## Scope and source limitations

This is a public-page and visible-flow review, not a server endpoint inventory, authenticated audit, security scan, payment test, or proof that every possible hidden route is discovered. HTTP snapshots do not establish all responsive, keyboard, screen-reader, motion, performance or JavaScript behavior. Root separately inspected the key browser flows named above. No unrelated account/project/VPS/repository was accessed or modified.

The web browsing service could not open the six editorial URLs; direct read-only HTTP requests succeeded and were used for their text/link evidence. Files `editorial-pages.json` and corresponding text snapshots preserve that evidence. External share links, theme vendor pages and unrelated Instagram were identified, not followed as part of the coffee brand's owned-site content. Public website copy is evidence of what the site claims, not independent verification of business facts or coffee quality.
