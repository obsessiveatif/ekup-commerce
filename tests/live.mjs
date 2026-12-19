// Yayındaki Netlify sitesinin sayfa ve hizmetlerini yalnızca okur.
import assert from "node:assert/strict";
import { products } from "../src/scripts/products.js";
const base = new URL(
  process.argv[2] || "https://ekup-coffee-studio.netlify.app/",
);
const paths = [
  "",
  "story/",
  "products/",
  "contact/",
  "preview/",
  "robots.txt",
  "sitemap.xml",
  ...[
    "privacy",
    "terms",
    "returns",
    "shipping",
    "cookies",
    "accessibility",
  ].map((s) => "legal/" + s + "/"),
  "api/products",
  "api/geo",
  "api/recent-orders",
  "api/contact",
  "api/checkout",
  "api/newsletter",
  "missing-page/",
  ...[
    "0.webp",
    "1.webp",
    "2.webp",
    "3.webp",
    "4.webp",
    "amber.png",
    "table.png",
    "ekup-1080.mp4",
    "ekup-720.mp4",
  ].map((s) => "assets/film/" + s),
];
async function check(path) {
  const video = path.endsWith(".mp4");
  const want =
    path === "missing-page/"
      ? 404
      : video
        ? 206
        : ["api/contact", "api/checkout", "api/newsletter"].includes(path)
          ? 405
          : 200;
  const res = await fetch(new URL(path, base), {
    headers: video ? { Range: "bytes=0-39" } : {},
    signal: AbortSignal.timeout(30000),
  });
  assert.equal(res.status, want, path);
  if (video) {
    assert.equal((await res.arrayBuffer()).byteLength, 40);
    assert.match(res.headers.get("content-type"), /^video\/mp4/);
  }
  if (!path) {
    assert.match(
      res.headers.get("content-security-policy") || "",
      /script-src/,
    );
    assert.equal(res.headers.get("x-content-type-options"), "nosniff");
  }
  if (!path)
    assert.equal((await res.text()).match(/class="jewel"/g)?.length, 3);
  if (path === "api/products")
    assert.deepEqual(
      (await res.json()).map((p) => p.id).sort(),
      products.map((p) => p.id).sort(),
    );
  if (path === "api/geo") {
    assert.match(res.headers.get("cache-control"), /no-store/);
    assert.deepEqual(Object.keys(await res.json()).sort(), [
      "country",
      "latitude",
      "longitude",
    ]);
  }
  if (path === "api/recent-orders") assert.ok(Array.isArray(await res.json()));
  if (!res.bodyUsed) await res.body?.cancel();
  console.log(res.status, "/" + path);
}
for (let i = 0; i < paths.length; i += 4)
  await Promise.all(paths.slice(i, i + 4).map(check));
console.log(paths.length + " denetim geçti");
