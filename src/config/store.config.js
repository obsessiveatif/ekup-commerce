// PUBLIC_ alanları tarayıcıya gider. Gizli anahtarlar yalnızca Netlify işlevlerinde okunur.
const env = import.meta.env ?? {};
const pick = (key, fallback = "") => String(env[key] ?? fallback).trim();
const live = pick("PUBLIC_STORE_MODE") === "live";
export const site = {
  url: pick(
    "PUBLIC_SITE_URL",
    "https://ekup-coffee-studio.netlify.app",
  ).replace(/\/$/, ""),
  name: "EKÜP Coffee",
  tagline: "Premium and approachable with EKÜP.",
  indexable: live && pick("PUBLIC_SITE_INDEXABLE") === "true",
  locale: "en-US",
  currency: "USD",
};
export const company = {
  legalName: pick("PUBLIC_COMPANY_LEGAL_NAME"),
  address: pick("PUBLIC_COMPANY_ADDRESS"),
  supportEmail: pick("PUBLIC_SUPPORT_EMAIL"),
  privacyEmail: pick("PUBLIC_PRIVACY_EMAIL"),
  phone: pick("PUBLIC_SUPPORT_PHONE"),
  policyEffectiveDate: pick("PUBLIC_POLICY_DATE"),
  shipping: pick("PUBLIC_SHIPPING_POLICY"),
  returns: pick("PUBLIC_RETURNS_POLICY"),
  retention: pick("PUBLIC_RETENTION_POLICY"),
  terms: pick("PUBLIC_SALES_TERMS"),
  privacy: pick("PUBLIC_PRIVACY_NOTICE"),
};
export const commerce = {
  provider: live ? "shopify" : "demo",
  endpoints: {
    products: "",
    checkout: live ? "/api/checkout" : "",
    contact:
      live && pick("PUBLIC_FEATURE_CONTACT") === "true" ? "/api/contact" : "",
    newsletter:
      live && pick("PUBLIC_FEATURE_NEWSLETTER") === "true"
        ? "/api/newsletter"
        : "",
    recentOrders: live ? "/api/recent-orders" : "",
    visitorGeo: "/api/geo",
  },
  variantIds: {
    espresso: pick("PUBLIC_VARIANT_ESPRESSO"),
    "filter-whole": pick("PUBLIC_VARIANT_FILTER_WHOLE"),
    "filter-ground": pick("PUBLIC_VARIANT_FILTER_GROUND"),
    turkish: pick("PUBLIC_VARIANT_TURKISH"),
  },
  prices: {
    espresso: pick("PUBLIC_PRICE_ESPRESSO"),
    "filter-whole": pick("PUBLIC_PRICE_FILTER_WHOLE"),
    "filter-ground": pick("PUBLIC_PRICE_FILTER_GROUND"),
    turkish: pick("PUBLIC_PRICE_TURKISH"),
  },
  maxQuantity: 20,
};
export const features = {
  activityNotice: live && pick("PUBLIC_FEATURE_ACTIVITY_NOTICE") === "true",
  installments: live && pick("PUBLIC_SHOP_PAY_INSTALLMENTS") === "true",
};
export const isDemoCheckout = () => !live;
