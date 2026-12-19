// Eksik alanların yalnızca adlarını yaz. Gizli içerikleri hiçbir zaman günlüğe basma.
import { loadEnv } from "vite";
const env = { ...loadEnv("production", process.cwd(), ""), ...process.env };
const forced = process.argv.includes("--satis");
if (!forced && env.PUBLIC_STORE_MODE !== "live") {
  if (env.COMMERCE_ENABLED === "true")
    throw Error("Önizlemede COMMERCE_ENABLED kapalı olmalı.");
  console.log("ABD mağazası önizleme modunda. Ödeme kapalı.");
} else {
  const invalid = new Set();
  const check = (k, re = /\S/) => {
    if (!re.test(env[k] || "")) invalid.add(k);
  };
  check("PUBLIC_STORE_MODE", /^live$/);
  check("COMMERCE_ENABLED", /^true$/);
  check("PUBLIC_LAUNCH_REVIEWED", /^true$/);
  check("PUBLIC_SITE_URL", /^https:\/\/[a-z0-9.-]+$/i);
  for (const key of [
    "COMPANY_LEGAL_NAME",
    "COMPANY_ADDRESS",
    "POLICY_DATE",
    "SHIPPING_POLICY",
    "RETURNS_POLICY",
    "RETENTION_POLICY",
    "SALES_TERMS",
    "PRIVACY_NOTICE",
  ])
    check("PUBLIC_" + key);
  for (const key of ["SUPPORT_EMAIL", "PRIVACY_EMAIL"])
    check("PUBLIC_" + key, /^[^@\s]+@[^@\s]+\.[^@\s]+$/);
  check("SHOPIFY_STORE_DOMAIN", /^[a-z0-9-]+\.myshopify\.com$/);
  check("SHOPIFY_CHECKOUT_HOST", /^[a-z0-9-]+(?:\.[a-z0-9-]+)+$/);
  check("SHOPIFY_STOREFRONT_TOKEN");
  const ids = new Set();
  const variants = ["ESPRESSO", "FILTER_WHOLE", "FILTER_GROUND", "TURKISH"];
  for (const sku of variants) {
    const key = "PUBLIC_VARIANT_" + sku,
      price = "PUBLIC_PRICE_" + sku;
    check(key, /^gid:\/\/shopify\/ProductVariant\/[1-9]\d*$/);
    if (ids.has(env[key])) invalid.add(key);
    ids.add(env[key]);
    check(price, /^\d+(?:\.\d{1,2})?$/);
    if (!Number.isFinite(Number(env[price])) || Number(env[price]) <= 0)
      invalid.add(price);
  }
  for (const kind of ["CONTACT", "NEWSLETTER"])
    if (env["PUBLIC_FEATURE_" + kind] === "true")
      check(kind + "_WEBHOOK_URL", /^https:\/\/[^\s]+$/);
  if (env.PUBLIC_FEATURE_ACTIVITY_NOTICE === "true") {
    check("SHOPIFY_ADMIN_TOKEN");
    try {
      const map = JSON.parse(env.VARIANT_TO_PRODUCT);
      for (const sku of variants)
        if (
          map[env["PUBLIC_VARIANT_" + sku]] !==
          sku.toLowerCase().replaceAll("_", "-")
        )
          invalid.add("VARIANT_TO_PRODUCT");
    } catch {
      invalid.add("VARIANT_TO_PRODUCT");
    }
  }
  if (invalid.size) {
    console.error(
      "Satış kapalı. Eksik veya hatalı alanlar\n" + [...invalid].join("\n"),
    );
    process.exitCode = 1;
  } else
    console.log(
      "Yapılandırma alanları tamam. Gerçek sipariş ve iade denemelerini ayrıca yapın.",
    );
}
