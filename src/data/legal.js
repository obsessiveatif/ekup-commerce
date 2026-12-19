// ABD mağazasında yalnızca etkin işlevlere ait bilgilendirme görünür.
import {
  company,
  commerce,
  features,
  isDemoCheckout,
} from "../config/store.config.js";
const preview = isDemoCheckout();
const help = company.supportEmail;
const seller = preview
  ? []
  : [
      [
        "Seller",
        [company.legalName, company.address, help, company.phone]
          .filter(Boolean)
          .join(" · "),
      ],
    ];
export const legalPages = [
  [
    "privacy",
    "Privacy",
    "Privacy policy",
    preview
      ? "You can explore the US store without an account. This preview does not take orders or collect payment details."
      : "How we use your information when you visit or order coffee.",
    [
      ...seller,
      [
        "When you visit",
        "Netlify hosts these pages, images and videos. It processes your IP address, request time, requested URL and browser information to deliver content and protect the site. Our store does not use advertising pixels or third-party analytics.",
      ],
      [
        "The opening globe",
        "The globe normally starts from your browser’s time zone. If you choose Allow region, our host can estimate a location from your connection on your next visit. Our app uses coordinates rounded to whole degrees. It does not request GPS access, store these coordinates or return your IP address to the page. Global Privacy Control disables the optional lookup.",
      ],
      [
        "Your bag and choices",
        "Your browser remembers your bag and privacy preference on this device. Use Privacy choices to change the setting or clear both. The Cookies page explains the time limits.",
      ],
      ...(help
        ? [
            [
              "Contact",
              "We use your name, email and message to reply. If you open an email draft, you choose whether to send it. Please keep card details out of messages.",
            ],
          ]
        : []),
      ...(commerce.endpoints.newsletter
        ? [
            [
              "Email updates",
              "If you subscribe, we share your address and sign-up date with our email provider to send updates. You can unsubscribe using the link in any marketing email.",
            ],
          ]
        : []),
      ...(preview
        ? []
        : [
            [
              "Checkout",
              "Shopify hosts checkout. It processes your order, contact, shipping and payment information with the services involved in payment and delivery. This storefront does not ask for card numbers.",
            ],
            ["How your data is used", company.privacy],
            ["Retention", company.retention],
          ]),
      ...(features.activityNotice
        ? [
            [
              "Order notices",
              "The store may show recently ordered coffees. Notices do not include customer names, addresses, order numbers or amounts.",
            ],
          ]
        : []),
      [
        "Your choices",
        company.privacyEmail
          ? "Depending on your location, you may have rights to access, correct, delete or obtain a copy of your data, or to opt out of certain uses. For privacy requests, write to " +
            company.privacyEmail +
            "."
          : "No customer support mailbox is open during this preview. You can clear the data kept by the store in your browser using Privacy choices. This will not remove infrastructure logs held by the host.",
      ],
    ],
  ],
  [
    "terms",
    "Terms",
    "Terms of use",
    preview
      ? "The US store is open for browsing. You can review a bag without placing an order."
      : "Check your items, shipping details and total before paying.",
    [
      ...seller,
      [
        "Prices",
        preview
          ? "Prices are examples in US dollars. Nothing is reserved or charged when you review a bag."
          : "Prices are in US dollars. Your final total, including applicable taxes and delivery charges, appears at checkout.",
      ],
      ...(preview ? [] : [["Ordering", company.terms]]),
      ...(features.installments
        ? [
            [
              "Installments",
              "Shop Pay Installments may appear at checkout for eligible purchases. Review the payment schedule, interest and total shown by the provider before accepting an offer.",
            ],
          ]
        : []),
      [
        "Coffee information",
        "Check the package for weight and preparation details. Tasting notes describe flavors you might notice in the cup.",
      ],
    ],
  ],
  [
    "shipping",
    "Shipping",
    "Shipping",
    preview
      ? "Delivery is not available in the store preview."
      : "We ship within the United States.",
    preview
      ? [
          [
            "Availability",
            "Adding a coffee to your bag does not create a shipment. No delivery dates or shipping charges have been set.",
          ],
        ]
      : [
          ["Delivery options", company.shipping],
          [
            "Order help",
            "For questions about a delivery, write to " +
              help +
              " with your order number.",
          ],
        ],
  ],
  [
    "returns",
    "Returns",
    "Returns & refunds",
    preview
      ? "This preview does not process purchases or refunds."
      : "Help with a recent order.",
    preview
      ? [
          [
            "Reviewing a bag",
            "You can change quantities, remove coffees or empty your bag at any time. There is no charge to reverse.",
          ],
        ]
      : [
          ["Return policy", company.returns],
          [
            "An issue with your coffee?",
            "Email " +
              help +
              " with your order number and a description of the issue. Please leave payment details out of your message.",
          ],
        ],
  ],
  [
    "cookies",
    "Cookies",
    "Cookies & storage",
    "This storefront uses local storage in your browser. It does not set advertising or analytics cookies.",
    [
      [
        "Shopping bag",
        "The ekup-bag-v2 entry holds product IDs, quantities and an expiry time. It expires seven days after the last change. Emptying your bag removes it.",
      ],
      [
        "Privacy choices",
        "The ekup-privacy-v1 entry stores whether you allow an approximate region and when that choice expires, for up to 180 days. Declining is remembered for the same period. If you make no choice, only essential features run.",
      ],
      [
        "Managing storage",
        "The store removes expired entries when it next reads them. Use Privacy choices to clear your bag and preference now, or clear site data in your browser. If storage is blocked the bag may reset when you leave.",
      ],
      ...(preview
        ? []
        : [
            [
              "Shopify checkout",
              "Checkout runs separately. Shopify and payment providers may use additional cookies to manage your session, payments and fraud prevention.",
            ],
          ]),
    ],
  ],
  [
    "accessibility",
    "Accessibility",
    "Accessibility",
    "You can browse the coffees with a keyboard.",
    [
      [
        "Watching the film",
        "Use the arrow keys or chapter controls to move through the story. You can skip directly to the collection. Enable reduced motion on your device for still frames.",
      ],
      [
        "Using the bag",
        "Tab through controls and press Enter to select a coffee. Each item has quantity and removal buttons. Escape closes an open dialog.",
      ],
      ...(help
        ? [
            [
              "Report a problem",
              "Send the page address, device and a description of the issue to " +
                help +
                ".",
            ],
          ]
        : []),
    ],
  ],
].map(([slug, nav, title, intro, sections]) => ({
  slug,
  nav,
  title,
  intro,
  sections,
}));
export const legalBySlug = Object.fromEntries(
  legalPages.map((p) => [p.slug, p]),
);
