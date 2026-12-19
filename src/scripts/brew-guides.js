// Ürün bilgileri ABD ambalajından, demleme önerileri genel kaynaklardan gelir.
export const brewGuides = {
  espresso: {
    heading: "Richness, in balance.",
    description:
      "Dark chocolate and dried fruit are this coffee’s tasting notes. Grind just before brewing to preserve aroma, then keep dose and output consistent while adjusting grind to explore the balance in your cup.",
    steps: [
      [
        "GRIND FRESH",
        "Grind whole beans just before brewing to enjoy their aroma.",
      ],
      ["MEASURE BOTH", "Weigh your coffee dose and the espresso in your cup."],
      ["TASTE & REFINE", "Keep both weights steady. Change grind, then taste."],
    ],
    product: "espresso",
    label: "Explore Espresso",
  },
  filter: {
    heading: "Let the finer notes come through.",
    description:
      "Forest-fruit and vanilla notes are a starting point for tasting. Brewing strength changes which qualities stand out. Keep your recipe consistent, then adjust one variable to find the balance you enjoy.",
    steps: [
      [
        "YOUR FORMAT",
        "Choose whole bean to grind fresh, or our ready-ground drip coffee.",
      ],
      [
        "MEASURE YOUR BREW",
        "Weigh coffee and water so you can repeat the cup.",
      ],
      [
        "TASTE & REFINE",
        "Keep water fixed. Adjust coffee dose a little, then taste.",
      ],
    ],
    product: "filter-whole",
    label: "Explore Filter",
  },
  turkish: {
    heading: "Fine texture. A fuller ritual.",
    description:
      "MİRAS is finely ground, 100% Arabica coffee. Its unfiltered preparation keeps the grounds in the cup, giving Turkish coffee its distinctive texture. Gentle heating brings the ritual together; the grounds settle before you sip.",
    steps: [
      ["READY TO BREW", "The fine grind is already prepared for your cezve."],
      [
        "HEAT GENTLY",
        "Stir coffee into cold water, then heat until foam forms.",
      ],
      [
        "LET IT SETTLE",
        "Pour into your cup. Give the grounds a moment to settle.",
      ],
    ],
    product: "turkish",
    label: "Explore MİRAS",
  },
};
