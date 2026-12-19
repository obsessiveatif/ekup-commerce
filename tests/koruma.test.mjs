import { test } from "node:test";
import assert from "node:assert/strict";
import { guard, readBody } from "../netlify/istek.mjs";
import {
  KEY,
  choice,
  regionAllowed,
  saveChoice,
} from "../src/scripts/privacy.js";
import {
  CART_STORAGE_KEY,
  saveLines,
  readStoredLines,
} from "../src/scripts/cart-store.js";
import geo from "../netlify/functions/geo.mjs";
import newsletter from "../netlify/functions/newsletter.mjs";
import checkout from "../netlify/functions/checkout.mjs";
const url = "https://example.test";
const post = (obj, headers = {}) =>
  new Request(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(obj),
  });
test("Farklı kaynak, hatalı tür ve büyük veri reddedilir", async () => {
  assert.equal(guard(post({}, { origin: "https://other.test" })).status, 403);
  assert.equal(guard(post({}, { "Content-Type": "text/plain" })).status, 415);
  assert.equal(guard(post({}, { "Content-Length": "16385" })).status, 413);
  assert.equal(await readBody(post("ü".repeat(10000))), null);
});
test("Önizlemede yanlışlıkla tanımlanan ödeme anahtarı tek başına çalışmaz", async () => {
  process.env.SHOPIFY_STOREFRONT_TOKEN = "mock";
  process.env.PUBLIC_STORE_MODE = "preview";
  assert.equal((await checkout(post({}))).status, 503);
});
test("Bölge seçilmediyse veya GPC açıksa konum verilmez", async () => {
  for (const headers of [{}, { "Sec-GPC": "1", "X-Ekup-Region": "allow" }]) {
    const data = await (
      await geo(new Request(url, { headers }), {
        geo: { latitude: 10.4, longitude: 15.6, country: { code: "US" } },
      })
    ).json();
    assert.deepEqual(data, { country: null, latitude: null, longitude: null });
  }
  const res = await geo(
    new Request(url, { headers: { "X-Ekup-Region": "allow" } }),
    { geo: { latitude: 10.4, longitude: 15.6, country: { code: "US" } } },
  );
  assert.deepEqual(await res.json(), {
    country: "US",
    latitude: 10,
    longitude: 16,
  });
});
test("Saklama süresi geçince çanta ve tercih yeniden okunamaz", (t) => {
  const data = new Map();
  globalThis.localStorage = {
    getItem: (k) => data.get(k) ?? null,
    setItem: (k, v) => data.set(k, v),
    removeItem: (k) => data.delete(k),
  };
  t.after(() => delete globalThis.localStorage);
  assert.equal(regionAllowed(), false);
  const now = Date.now();
  saveLines([{ id: "turkish", quantity: 2, extra: "private" }]);
  assert.deepEqual(JSON.parse(data.get(CART_STORAGE_KEY)).items, [
    { id: "turkish", quantity: 2 },
  ]);
  saveChoice(true);
  assert.equal(regionAllowed(), true);
  t.mock.method(Date, "now", () => now + 181 * 86400000);
  assert.equal(choice(), null);
  assert.deepEqual(readStoredLines(), []);
  assert(!data.has(KEY) && !data.has(CART_STORAGE_KEY));
});
test("Bülten izni olmadan iletişim sağlayıcısına erişilmez", async (t) => {
  process.env.PUBLIC_FEATURE_NEWSLETTER = "true";
  process.env.PUBLIC_STORE_MODE = "live";
  process.env.NEWSLETTER_WEBHOOK_URL = "https://example.test";
  t.mock.method(
    globalThis,
    "fetch",
    async () => new Response(null, { status: 204 }),
  );
  assert.equal(
    (await newsletter(post({ email: "name@example.test" }))).status,
    400,
  );
  assert.equal(fetch.mock.callCount(), 0);
});
