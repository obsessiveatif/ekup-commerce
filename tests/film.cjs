require("node:fs").mkdirSync("deneme-ciktilari", { recursive: true });
const { webkit } = require("playwright-core");
(async () => {
  const b = await webkit.launch({ headless: true });
  try {
    await Promise.all(
      [
        [1440, 820],
        [390, 844],
      ].map(async ([width, height]) => {
        const p = await b.newPage({
          viewport: { width, height },
          reducedMotion: "no-preference",
        });
        p.on("pageerror", (e) => console.log(width, e.message));
        await p.goto(process.argv[2] || "http://127.0.0.1:4321/", {
          waitUntil: "domcontentloaded",
        });
        await p.waitForSelector("#welcome", { state: "hidden", timeout: 7500 });
        for (const i of [1, 2, 3, 4]) {
          await p.locator("#next").click();
          await p.waitForSelector('.stage[data-scene="' + i + '"]', {
            timeout: 24000,
          });
          console.log(
            width,
            i,
            await p.evaluate(() => [
              document.querySelector("video").currentTime,
              document.querySelector(".film-status").textContent,
              document.querySelector("h1").textContent,
            ]),
          );
        }
        await p.waitForTimeout(2100);
        await p.screenshot({ path: "deneme-ciktilari/final" + width + ".jpg" });
        await p
          .locator(".vessel")
          .first()
          .evaluate((e) => e.click());
        await p.waitForSelector("#product[open]", { timeout: 3000 });
        console.log(width, await p.locator("#product-name").textContent());
      }),
    );
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
