// Geçici klasörde sadece sahte değerlerle satış görünümü oluştur. Ağ üzerinden işlem yapma.
import {
  mkdtempSync,
  cpSync,
  symlinkSync,
  readFileSync,
  readdirSync,
  rmSync,
} from "node:fs";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
const dir = mkdtempSync(join(tmpdir(), "ekup-deneme-"));
try {
  for (const name of [
    "package.json",
    "astro.config.mjs",
    "src",
    "araclar",
    "tsconfig.json",
  ])
    cpSync(name, join(dir, name), { recursive: true });
  symlinkSync(resolve("node_modules"), join(dir, "node_modules"), "dir");
  const env = {
    PATH: process.env.PATH,
    HOME: process.env.HOME,
    ASTRO_TELEMETRY_DISABLED: "1",
    PUBLIC_STORE_MODE: "live",
    COMMERCE_ENABLED: "true",
    PUBLIC_LAUNCH_REVIEWED: "true",
    PUBLIC_SITE_URL: "https://example.test",
    PUBLIC_COMPANY_LEGAL_NAME: "Deneme Ltd.",
    PUBLIC_COMPANY_ADDRESS: "Test adresi",
    PUBLIC_SUPPORT_EMAIL: "help@example.test",
    PUBLIC_PRIVACY_EMAIL: "privacy@example.test",
    PUBLIC_POLICY_DATE: "2026-12-19",
    PUBLIC_SHIPPING_POLICY: "Demo shipping",
    PUBLIC_RETURNS_POLICY: "Demo returns",
    PUBLIC_RETENTION_POLICY: "Demo retention",
    PUBLIC_PRIVACY_NOTICE: "Demo privacy",
    PUBLIC_SALES_TERMS: "Demo terms",
    SHOPIFY_CHECKOUT_HOST: "example.test",
    SHOPIFY_STORE_DOMAIN: "example.myshopify.com",
    SHOPIFY_STOREFRONT_TOKEN: "GIZLI_DENEME_DEGERI",
    PUBLIC_FEATURE_CONTACT: "true",
    CONTACT_WEBHOOK_URL: "https://example.test/GIZLI_DENEME_DEGERI",
    PUBLIC_SHOP_PAY_INSTALLMENTS: "true",
  };
  for (const [i, name] of [
    "ESPRESSO",
    "FILTER_WHOLE",
    "FILTER_GROUND",
    "TURKISH",
  ].entries()) {
    env["PUBLIC_PRICE_" + name] = String(23.25 + i);
    env["PUBLIC_VARIANT_" + name] = "gid://shopify/ProductVariant/" + (i + 1);
  }
  const run = (env) =>
    execFileSync("npm", ["run", "build"], { cwd: dir, env, stdio: "pipe" });
  assert.throws(
    () => run({ ...env, PUBLIC_RETURNS_POLICY: "" }),
    /PUBLIC_RETURNS_POLICY/,
  );
  run(env);
  const read = (path) => readFileSync(join(dir, "dist", path), "utf8");
  assert.match(read("index.html"), /Shop Pay Installments/);
  assert.match(read("products/index.html"), /23\.25/);
  assert.match(read("legal/returns/index.html"), /Demo returns/);
  assert.match(read("contact/index.html"), /Send message/);
  for (const path of readdirSync(join(dir, "dist"), { recursive: true }).filter(
    (n) => /\.(js|json|html|css)$/.test(n),
  ))
    assert(!read(path).includes("GIZLI_DENEME_DEGERI"), path);
  console.log(
    "Yalıtılmış derlemede örnek fiyatlar, formlar, taksit bilgisi, politika ve gizli değer ayrımı doğrulandı.",
  );
} finally {
  rmSync(dir, { recursive: true, force: true });
}
