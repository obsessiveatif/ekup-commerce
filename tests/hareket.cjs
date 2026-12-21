// Mağaza etkileşimlerini gerçek WebKit sayfalarında, ödeme göndermeden dene.
const { webkit } = require("playwright-core");
const assert = require("node:assert/strict");
const out = "deneme-ciktilari";
require("node:fs").mkdirSync(out, { recursive: true });
const base = process.argv[2] || "http://127.0.0.1:4321/";
async function check(browser, width, height) {
  const p = await browser.newPage({
    viewport: { width, height },
    hasTouch: width < 768,
  });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (
      /Content Security Policy|Refused to load|ResizeObserver loop/i.test(
        m.text(),
      )
    )
      errors.push(m.text());
  });
  p.setDefaultTimeout(8000);
  const el = (s) => p.locator(s).first(),
    click = (s) => el(s).click();
  const frame = async (name, ms = 700) => {
    await p.waitForTimeout(ms);
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 1,
      ),
      width + "px " + name + " yatay taşma",
    );
    await p.screenshot({
      path: out + "/hareket-" + name + "-" + width + ".jpg",
      quality: 85,
    });
  };
  const scroll = async (s) => {
    await el(s).evaluate((n) =>
      n.scrollIntoView({ block: "start", behavior: "instant" }),
    );
    await p.waitForTimeout(550);
  };
  await p.goto(base + "#story", {
    waitUntil: "domcontentloaded",
    timeout: 45000,
  });
  await p.evaluate(() => document.fonts.ready);
  await el(".stage.lit").waitFor();
  await frame("giris");
  const running = () =>
    el(".sunlight i").evaluate((e) => getComputedStyle(e).animationPlayState);
  assert.equal(await running(), "running");
  await click("#ambience");
  assert.equal(await running(), "paused");
  await click("#ambience");
  assert.equal(await running(), "running");
  if (width < 901) {
    await click("#toggle");
    await frame("menu", 450);
    await p.keyboard.press("Escape");
    assert.equal(await el("#toggle").getAttribute("aria-expanded"), "false");
    await click("#toggle");
  }
  await click('#menu a[href="/#why-ekup"]');
  await frame("kadran", 1400);
  assert.equal(await running(), "paused");
  assert.equal(
    await el(".lens .active").getAttribute("src"),
    "/assets/film/0.webp",
  );
  await click(".lens");
  await el(".lens").focus();
  await p.keyboard.press("ArrowRight");
  assert.equal(
    await el(".lens .active").getAttribute("src"),
    "/assets/film/2.webp",
  );
  await click(".premium-point:last-child summary");
  await frame("ogutum", 950);
  assert.equal(
    await el(".lens .active").getAttribute("src"),
    "/assets/film/3.webp",
  );
  await scroll("#ritual");
  await click('[data-method="turkish"]');
  await frame("demleme");
  await scroll(".store-cta");
  await frame("bulucu");
  for (const id of ["espresso", "filter-whole", "filter-ground", "turkish"]) {
    if (id.startsWith("filter")) await click('[data-page-link="filter"]');
    await click('[data-page-link="' + id + '"]');
    assert(await el('[data-page="' + id + '"]').isVisible());
    if (id === "filter-ground") await frame("sonuc");
    await click(".match:not([hidden]) [data-product]");
    assert.equal(await el("#add").getAttribute("data-add"), id);
    await p.keyboard.press("Escape");
    await click(".match:not([hidden]) .again");
  }
  await scroll("#collection");
  await frame("koleksiyon");
  await click('[data-filter="filter"]');
  await frame("filtre");
  assert.equal(await p.locator(".shelf article:visible").count(), 2);
  await click('.shelf .display[data-product="filter-whole"]');
  await click('#formats [data-product="filter-ground"]');
  await frame("paket");
  await click(".product-media");
  assert.equal(await el(".product-media").getAttribute("aria-pressed"), "true");
  await frame("detay");
  await click(".product-media");
  await click("#add");
  await el("#cart-dialog[open]").waitFor();
  await click("#lift");
  await click('[data-change="1"]');
  assert.equal(await el("#lift").getAttribute("aria-expanded"), "true");
  assert.equal(await el("#count").innerText(), "2");
  assert.equal(await el("#amount").innerText(), "$32");
  assert(
    await el('[data-change="1"]').evaluate((n) => document.activeElement === n),
  );
  await click('[data-change="-1"]');
  assert.equal(await el("#amount").innerText(), "$16");
  await click(".remove");
  assert(await el("#empty").isVisible());
  await p.keyboard.press("Escape");
  await p.goto(base + "#cup", {
    waitUntil: "domcontentloaded",
    timeout: 45000,
  });
  await frame("fincan", 2800);
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.waitForTimeout(380);
  assert(await el("#ambience").isHidden());
  assert(await el(".steam").isHidden());
  assert.equal(
    await el(".skip-motion").getAttribute("aria-label"),
    "Play rotation",
  );
  assert.deepEqual(errors, []);
  await p.close();
  console.log(
    width +
      " px · hareket, menü, kadran, rehber, dört öneri, büyüteç, çanta, fincan ve azaltılmış hareket geçti.",
  );
}
(async () => {
  const browser = await webkit.launch();
  try {
    await Promise.all(
      [
        [390, 844],
        [1366, 820],
      ].map(([w, h]) => check(browser, w, h)),
    );
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
