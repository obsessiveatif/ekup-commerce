import { commerce, isDemoCheckout } from "../config/store.config.js";
// Ürünler ABD paketlerine dayanır. Önizleme fiyatları örnektir. Tadım notları aroma izlenimidir.
export const products = [
  {
    id: "espresso",
    name: "Espresso",
    category: "Espresso",
    format: "Whole bean",
    weight: "500 g / 17.6 oz",
    price: 18, // Örnek ABD doları fiyatı
    notes: "Dark chocolate · Dried fruit",
    description:
      "Roasted whole beans with a balanced character, medium body and medium acidity. Grind just before pulling a shot. Roasted and packed in Turkey.",
    ritual: "espresso",
    image: "/assets/espresso.webp",
  },
  {
    id: "filter-whole",
    name: "South America",
    category: "Filter coffee",
    format: "Whole bean",
    weight: "250 g / 8.8 oz",
    price: 16, // Örnek ABD doları fiyatı
    notes: "Forest fruits · Vanilla",
    description:
      "Roasted whole beans for drip and pour-over, with medium body and medium acidity. Grind just before brewing. Roasted and packed in Turkey.",
    ritual: "filter",
    image: "/assets/filter-whole.webp",
  },
  {
    id: "filter-ground",
    name: "South America",
    category: "Filter coffee",
    format: "Ground for drip",
    weight: "250 g / 8.8 oz",
    price: 16, // Örnek ABD doları fiyatı
    notes: "Forest fruits · Vanilla",
    description:
      "Roasted and ground coffee prepared for drip brewing, with medium body and medium acidity. Use straight from the bag in a drip brewer. Roasted and packed in Turkey.",
    ritual: "filter",
    image: "/assets/filter-ground.webp",
  },
  {
    id: "turkish",
    name: "MİRAS",
    category: "Turkish coffee",
    format: "Finely ground · 100% Arabica",
    weight: "100 g / 3.5 oz",
    price: 12, // Örnek ABD doları fiyatı
    notes: "100% Arabica · Cezve",
    description:
      "Finely ground, roasted 100% Arabica coffee for traditional Turkish preparation. Add coffee and cold water to a cezve, stir, then heat gently until foam forms. Roasted and packed in Turkey.",
    ritual: "turkish",
    image: "/assets/turkish.webp",
  },
];

if (!isDemoCheckout())
  for (const p of products) p.price = Number(commerce.prices[p.id]);
