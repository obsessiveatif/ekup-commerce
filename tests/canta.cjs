const { webkit } = require("playwright-core");
const assert = require("node:assert/strict");
const { mkdirSync } = require("node:fs");
mkdirSync("deneme-ciktilari", { recursive: true });
(async () => {
  const url = process.argv[2] || "http://127.0.0.1:4321/";
  const b = await webkit.launch();
  try {
    await Promise.all(
      [
        [320, 640],
        [390, 844],
        [768, 980],
        [1366, 800],
      ].map(async ([width, height]) => {
        const p = await b.newPage({
          viewport: { width, height },
          reducedMotion: "reduce",
        });
        p.setDefaultTimeout(5000);
        const errors = [];
        p.on("pageerror", (e) => errors.push(String(e)));
        p.on("console", (m) => {
          if (/content security policy|Refused to load/i.test(m.text()))
            errors.push(m.text());
        });
        const $ = (s) => p.locator(s).first();
        const paths = [
          "products/",
          "story/",
          "contact/",
          "legal/privacy/",
          "legal/cookies/",
          "legal/terms/",
          "legal/returns/",
          "legal/shipping/",
          "legal/accessibility/",
          "",
        ];
        for (const path of paths) {
          await p.goto(url + path, {
            waitUntil: "domcontentloaded",
            timeout: 30000,
          });
          await p.waitForTimeout(180);
          const extra = await p.evaluate(
            () => document.documentElement.scrollWidth - innerWidth,
          );
          if (extra > 1) errors.push(path + " yatay taşma " + extra);
        }
        await p.goto(url + "products/", { waitUntil: "load", timeout: 30000 });
        await $("#choices [data-region=no]").click();
        assert(await $("#choices").isHidden());
        for (const key of [
          "espresso",
          "filter-whole",
          "filter-ground",
          "turkish",
        ]) {
          await $('.shelf [data-add="' + key + '"]').click();
          await $("#cart-dialog[open]").waitFor();
          if (key !== "turkish") await $("#cart-dialog .close").click();
        }
        assert.equal(await $("#count").innerText(), "4");
        assert.equal(await $("#amount").innerText(), "$62");
        assert.equal(await p.locator("#bag-items img").count(), 4);
        await p.waitForTimeout(400);
        await p.screenshot({
          path: "deneme-ciktilari/canta-" + width + ".jpg",
        });
        await $("#view-bag").click();
        await p.waitForTimeout(790);
        await p.screenshot({ path: "deneme-ciktilari/acik-" + width + ".jpg" });
        assert.equal(await $("#lift").getAttribute("aria-expanded"), "true");
        for (const key of [
          "espresso",
          "filter-whole",
          "filter-ground",
          "turkish",
        ]) {
          await $('#bag-items [data-product="' + key + '"]').click();
          await $("#product[open]").waitFor();
          assert.equal(await $("#add").getAttribute("data-add"), key);
          await $("#product .close").click();
        }
        await $("#clear-bag").click();
        assert(await $("#empty").isVisible());
        await $("#cart-dialog .close").click();
        await $('.shelf [data-add="turkish"]').click();
        await $("#cart-dialog .close").click();
        await $("footer [data-settings]").click();
        await $("#privacy-settings [data-region=yes]").click();
        assert.equal(
          await p.evaluate(
            () => JSON.parse(localStorage.getItem("ekup-privacy-v1")).region,
          ),
          true,
        );
        await $("footer [data-settings]").click();
        await $("#erase-local").click();
        assert.equal(await $("#count").innerText(), "0");
        assert.equal(
          await p.evaluate(() => localStorage.getItem("ekup-privacy-v1")),
          null,
        );
        await p.keyboard.press("Escape");
        assert(await $("#choices").isVisible());
        assert.deepEqual(errors, []);
        console.log(
          width,
          "px · 10 sayfa, dört ürün, tutar, açma, seçim, temizleme ve tercihler geçti.",
        );
        await p.close();
      }),
    );
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
