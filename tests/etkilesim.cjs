require("node:fs").mkdirSync("deneme-ciktilari", { recursive: true });
const { webkit } = require("playwright-core");
const assert = require("node:assert/strict");
(async () => {
  const base = process.argv[2] || "http://127.0.0.1:4321/",
    b = await webkit.launch({ headless: true });
  try {
    const p = await b.newPage({ viewport: { width: 1440, height: 820 } });
    p.on("pageerror", (e) => console.error("Error", e.message));
    p.setDefaultTimeout(8000);
    const $ = (s) => p.locator(s).first(),
      sleep = (t) => p.waitForTimeout(t),
      pos = () =>
        $('[data-item="0"]').evaluate((e) =>
          Math.round(e.getBoundingClientRect().x),
        );
    await p.goto(base + "#cup", { waitUntil: "domcontentloaded" });
    await $('.stage[data-scene="4"]').waitFor();
    await sleep(2400);
    const x = await pos();
    await sleep(680);
    assert.notEqual(x, await pos());
    await $(".skip-motion").click();
    await sleep(70);
    const y = await pos();
    await sleep(510);
    assert.equal(y, await pos());
    await $('[data-turn="1"]').click();
    await sleep(1520);
    assert.notEqual(y, await pos());
    console.log("Doğrudan bağlantı ve dönüş kontrolleri geçti.");
    await p.screenshot({ path: "deneme-ciktilari/turn.jpg", quality: 85 });
    const z = await pos();
    await p.mouse.move(900, 400);
    await p.mouse.down();
    await p.mouse.move(665, 400, { steps: 6 });
    await p.mouse.up();
    await sleep(120);
    assert.notEqual(z, await pos());
    await $('.pick [data-add="turkish"]').click();
    await $("#cart-dialog[open]").waitFor();
    await $("#checkout").click();
    await $("#info[open]").waitFor();
    assert.match(await $("#info-body").innerText(), /No order/);
    await p.keyboard.press("Escape");
    await p.keyboard.press("Escape");
    await sleep(400);
    await p.mouse.move(800, 400);
    await p.mouse.wheel(0, 500);
    await sleep(440);
    assert(await p.evaluate(() => scrollY > 0));
    await p.mouse.wheel(0, -900);
    await sleep(450);
    assert.equal(await $(".stage").getAttribute("data-scene"), "4");
    console.log("Sürükleme, hızlı ekleme, önizleme ve tek oynatma geçti.");
    await p.goto(base + "#story", { waitUntil: "domcontentloaded" });
    await p.reload({ waitUntil: "domcontentloaded" });
    await sleep(650);
    for (let i = 0; i < 4; i++) {
      await p.mouse.wheel(0, 140);
      await sleep(55);
    }
    await $(".stage.playing").waitFor();
    await $('.stage[data-scene="1"]').waitFor({ timeout: 17000 });
    await sleep(550);
    assert.equal(await $(".stage").getAttribute("data-scene"), "1");
    assert.equal(await $(".film-status").innerText(), "");
    console.log("Tek hareketle dört tekerlek olayı, tek durak.");
    await p.keyboard.press("ArrowDown");
    await $(".stage.playing").waitFor();
    await p.keyboard.press("Space");
    await $(".stage.suspended").waitFor();
    await p.keyboard.press("Space");
    await $('.stage[data-scene="2"]').waitFor({ timeout: 16000 });
    console.log("Klavye, duraklatma ve sürdürme geçti.");
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
