import test from "node:test";
import assert from "node:assert/strict";
import { normalize } from "../src/scripts/cart-store.js";
import {
  sendContact,
  startCheckout,
  loadVisitorGeo,
} from "../src/scripts/commerce-adapter.js";
import checkout from "../netlify/functions/checkout.mjs";
import contact from "../netlify/functions/contact.mjs";
import newsletter from "../netlify/functions/newsletter.mjs";
import orders from "../netlify/functions/recent-orders.mjs";
import geo from "../netlify/functions/geo.mjs";
const post = (body) =>
  new Request("https://example.test", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
test("Çanta ürün ve fiyatı katalogdan alır, adetleri birleştirir, bozuk veriyi eler", () => {
  const bag = normalize([
    { id: "espresso", quantity: 10, price: 0 },
    { id: "espresso", quantity: 16 },
    null,
    { id: "turkish", quantity: 1.5 },
    { id: "x", quantity: 2 },
  ]);
  assert.equal(bag.length, 1);
  assert.equal(bag[0].quantity, 20);
  assert.equal(bag[0].product.price, 18);
  assert.deepEqual(normalize({}), []);
});
test("Önizleme sipariş, ileti veya konum uydurmaz", async () => {
  assert.deepEqual(await startCheckout([]), { mode: "demo" });
  assert.equal((await sendContact({})).sent, false);
  assert.equal(await loadVisitorGeo(), null);
  delete process.env.SHOPIFY_ADMIN_TOKEN;
  assert.deepEqual(
    await (await orders(new Request("https://example.test"))).json(),
    [],
  );
  assert.equal(
    (await (await geo(new Request("https://example.test"), {})).json())
      .latitude,
    null,
  );
});
test("Formlar eksik veriyi ve hatalı yöntemleri reddeder", async (t) => {
  t.mock.method(
    globalThis,
    "fetch",
    async () => new Response(null, { status: 204 }),
  );
  for (const [key, fn] of [
    ["CONTACT", contact],
    ["NEWSLETTER", newsletter],
  ]) {
    process.env.PUBLIC_STORE_MODE = "live";
    process.env["PUBLIC_FEATURE_" + key] = "true";
    delete process.env[key + "_WEBHOOK_URL"];
    assert.equal((await fn(post({}))).status, 503);
    process.env[key + "_WEBHOOK_URL"] = "https://example.test";
    assert.equal((await fn(new Request("https://example.test"))).status, 405);
    assert.equal((await fn(post(null))).status, 400);
    assert.equal((await fn(post({ email: "invalid" }))).status, 400);
    assert.equal(
      (
        await fn(
          post({
            email: "test@example.test",
            name: "Test",
            message: "hello",
            consent: "newsletter",
          }),
        )
      ).status,
      204,
    );
  }
  assert.equal(fetch.mock.callCount(), 2);
});
test("Sunucu yalnızca onaylı varyantlarla eşleşen çantayı kabul eder", async (t) => {
  const variantId = "gid://shopify/ProductVariant/1";
  const valid = { variantId, productId: "espresso", quantity: 1 };
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      data: {
        cartCreate: {
          cart: {
            lines: {
              nodes: [
                {
                  quantity: 1,
                  merchandise: {
                    id: variantId,
                    price: { amount: "18.00", currencyCode: "USD" },
                  },
                },
              ],
            },
            checkoutUrl: "https://example.test/pay",
          },
        },
      },
    }),
  );
  delete process.env.SHOPIFY_STOREFRONT_TOKEN;
  assert.equal((await checkout(post({}))).status, 503);
  Object.assign(process.env, {
    PUBLIC_STORE_MODE: "live",
    PUBLIC_LAUNCH_REVIEWED: "true",
    COMMERCE_ENABLED: "true",
    SHOPIFY_CHECKOUT_HOST: "example.test",
    PUBLIC_PRICE_ESPRESSO: "18",
    SHOPIFY_STORE_DOMAIN: "example.myshopify.com",
    SHOPIFY_STOREFRONT_TOKEN: "mock",
    PUBLIC_VARIANT_ESPRESSO: variantId,
    SHOPIFY_ALLOWED_VARIANTS: variantId,
  });
  for (const lines of [
    null,
    [],
    [valid, null],
    [valid, valid],
    [{ ...valid, quantity: 21 }],
    [{ ...valid, variantId: "x" }],
  ]) {
    assert.equal(
      (await checkout(post({ currency: "USD", lines }))).status,
      400,
    );
  }
  assert.equal(
    (await checkout(post({ currency: "USD", lines: [valid] }))).status,
    200,
  );
  assert.equal(fetch.mock.callCount(), 1);
  const payload = () => post({ currency: "USD", lines: [valid] });
  process.env.PUBLIC_PRICE_ESPRESSO = "19";
  assert.equal((await checkout(payload())).status, 502);
  process.env.PUBLIC_PRICE_ESPRESSO = "18";
  process.env.SHOPIFY_CHECKOUT_HOST = "invalid.test";
  assert.equal((await checkout(payload())).status, 502);
  process.env.COMMERCE_ENABLED = "false";
  assert.equal((await checkout(payload())).status, 503);
});

test("Bildirimlerde yalnızca yeni ve onaylı ürünler görünür", async (t) => {
  const at = new Date(Date.now() - 120000).toISOString();
  const order = (id, createdAt) => ({
    createdAt,
    displayFinancialStatus: "PAID",
    cancelledAt: null,
    customer: { name: "Private" },
    lineItems: { nodes: [{ variant: { id } }] },
  });
  Object.assign(process.env, {
    SHOPIFY_ADMIN_TOKEN: "mock",
    PUBLIC_STORE_MODE: "live",
    PUBLIC_LAUNCH_REVIEWED: "true",
    COMMERCE_ENABLED: "true",
    SHOPIFY_CHECKOUT_HOST: "example.test",
    PUBLIC_PRICE_ESPRESSO: "18",
    SHOPIFY_STORE_DOMAIN: "example.myshopify.com",
    PUBLIC_FEATURE_ACTIVITY_NOTICE: "true",
    VARIANT_TO_PRODUCT: '{"known":"espresso"}',
  });
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      data: {
        orders: {
          nodes: [
            order("known", at),
            order("unknown", at),
            { ...order("known", at), cancelledAt: at },
            { ...order("known", at), displayFinancialStatus: "REFUNDED" },
            order("known", "2000-01-01"),
            order("known", "invalid"),
          ],
        },
      },
    }),
  );
  const result = await orders(
    new Request("https://example.test/api/recent-orders"),
  );
  assert.deepEqual(await result.json(), [
    {
      productId: "espresso",
      status: "ordered",
      at: new Date(
        Math.floor(Date.parse(at) / 3600000) * 3600000,
      ).toISOString(),
    },
  ]);
});
