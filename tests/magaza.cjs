require("node:fs").mkdirSync("deneme-ciktilari", { recursive: true });
const { webkit } = require("playwright-core");
const assert = require("node:assert");
(async () => {
  const base = process.argv[2] || "http://127.0.0.1:4321/",
    b = await webkit.launch({ headless: true });
  try {
    await Promise.all(
      [
        [1280, 800],
        [390, 844],
      ].map(async ([width, height]) => {
        const page = await b.newPage({ viewport: { width, height } });
        page.setDefaultTimeout(5500);
        const shot = async (n) =>
          page.screenshot({
            path: "deneme-ciktilari/" + n + "-" + width + ".jpg",
            quality: 78,
          });
        const $ = (s) => page.locator(s).first(),
          wait = (n) => page.waitForTimeout(n);
        page.on("pageerror", (e) => console.error(width, e.message));
        page.on("response", (r) => {
          if (r.status() >= 400 && !r.url().includes("api/geo"))
            console.error(width, r.status(), r.url());
        });
        await page.goto(base, { waitUntil: "domcontentloaded" });
        await $("#welcome-map.ready").waitFor({ timeout: 6500 });
        await wait(920);
        await shot("world");
        await $("#welcome").waitFor({ state: "hidden" });
        console.log(width, "giriş tamamlandı");
        await $(".shop-now").click();
        await wait(1500);
        await shot("shop");
        await $('[data-filter="filter"]').click();
        await wait(780);
        assert.equal(await page.locator("[data-category]:visible").count(), 2);
        await $(".shelf article:visible .display").click();
        await $("#product[open]").waitFor();
        await $('#formats [data-product="filter-ground"]').click();
        await $("#add").click();
        await $("#cart-dialog[open]").waitFor();
        await wait(1350);
        await shot("bag");
        assert.equal(await $("#count").innerText(), "1");
        await $('[data-change="1"]').click();
        assert.equal(await $("#count").innerText(), "2");
        await $("#cart-dialog .close").click();
        await $(".premium-point:nth-child(3) summary").click();
        await wait(740);
        await shot("points");
        await $('[data-method="turkish"]').click();
        assert(await $("#turkish").isVisible());
        await $(".store-cta").evaluate((el) => el.scrollIntoView());
        await wait(1400);
        await shot("cta");
        console.log(
          width,
          "mağaza, filtre, çanta, rehber tamamlandı",
          await $(".store-cta-card").getAttribute("data-shader"),
        );
        await $(".store-faq-item summary").click();
        assert.equal(await page.locator(".store-faq-item[open]").count(), 1);
        await page.goto(base + "products/");
        await wait(500);
        assert.equal(await $("#count").innerText(), "2");
        await page.goto(base + "story/");
        await wait(1350);
        await shot("story");
        console.log(
          width,
          "yardım, ürün, çanta hafızası ve hikâye",
          await page.locator("#globe.ready").count(),
        );
      }),
    );
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
