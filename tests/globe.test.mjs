import test from "node:test";
import assert from "node:assert/strict";
import { itinerary } from "../src/scripts/globe/earth.js";
import { visitorOrigin } from "../src/scripts/visitor-origin.js";
import endpoint from "../netlify/functions/geo.mjs";

test("Küre, başlangıç boylamından Türkiye’ye kısa yönde döner", () => {
  for (const [longitude, latitude] of [
    [-157.8, 21],
    [29, 41],
    [35, 39],
    [177, -45],
    [-74, 40.7],
    [0, 0],
  ]) {
    const route = itinerary({ latitude, longitude });
    assert.deepEqual(route(0), { latitude, longitude });
    assert.ok(Math.abs(route(1).latitude - 39) < 0.00001);
    assert.ok(Math.abs((route(1).longitude - 35) % 360) < 0.00001);
    assert.ok(Math.abs(route(1).longitude - longitude) <= 180);
  }
});
test("Bölge yanıtında kimlik alanları bulunmaz ve yanıt önbelleğe alınmaz", async () => {
  const res = await endpoint(
    new Request("https://example.test/api/geo", {
      headers: { "X-Ekup-Region": "allow" },
    }),
    {
      geo: {
        city: "Private",
        latitude: 0,
        longitude: 10,
        country: { code: "AA" },
      },
    },
  );
  assert.deepEqual(await res.json(), {
    latitude: 0,
    longitude: 10,
    country: "AA",
  });
  assert.match(res.headers.get("cache-control"), /no-store/);
});
test("Harita sıfır koordinatını kabul eder ve bozuk veride yerel ayarlara döner", async (t) => {
  globalThis.localStorage = {
    getItem: () => JSON.stringify({ region: true, until: Date.now() + 300000 }),
  };
  t.after(() => delete globalThis.localStorage);
  let payload = { latitude: 0, longitude: "14", country: "AA" };
  t.mock.method(globalThis, "fetch", async () => Response.json(payload));
  assert.deepEqual(await visitorOrigin(), {
    latitude: 0,
    longitude: 14,
    country: "AA",
    source: "geo",
  });
  for (const latitude of [null, false, 100, " ", "unknown"]) {
    payload = { latitude, longitude: 18 };
    const fallback = await visitorOrigin();
    assert.notEqual(fallback.source, "geo");
    assert.ok(Number.isFinite(fallback.latitude));
  }
});
