require("node:fs").mkdirSync("deneme-ciktilari", { recursive: true });
const { webkit } = require("playwright-core");
(async () => {
  const b = await webkit.launch({ headless: true });
  try {
    const p = await b.newPage({ reducedMotion: "reduce" });
    p.on("pageerror", (e) => console.log("pageerror", e.message));
    await p.goto(process.argv[2] || "http://127.0.0.1:4321/", {
      waitUntil: "domcontentloaded",
    });
    await p.waitForTimeout(500);
    for (const [width, height] of [
      [1440, 820],
      [390, 844],
      [320, 640],
      [1024, 700],
      [768, 1024],
      [1366, 640],
    ]) {
      await p.setViewportSize({ width, height });
      await p.reload({ waitUntil: "domcontentloaded" });
      await p.waitForTimeout(200);
      for (const i of [0, 1, 2, 3, 4]) {
        await p.locator('[data-stop="' + i + '"]').evaluate((el) => el.click());
        await p.waitForTimeout(70);
        const stat = await p.evaluate(() => {
          const s = (q) => document.querySelector(q),
            box = (q) => s(q).getBoundingClientRect(),
            h = box("header"),
            c = box(".caption"),
            p = box(".caption p");
          return [
            s(".stage").dataset.scene,
            Math.round(c.top - h.bottom),
            Math.round(p.bottom),
            s(".caption h1").textContent,
            document.documentElement.scrollWidth,
          ];
        });
        if (+stat[0] !== i || stat[1] < 0 || stat[4] > width)
          throw Error(JSON.stringify([width, i, stat]));
        if (
          width == 1440 ||
          width == 390 ||
          width === 768 ||
          width === 320 ||
          width === 1366
        )
          await p.screenshot({
            path: "deneme-ciktilari/" + width + "-" + i + ".jpg",
            quality: 72,
          });
      }
    }
    console.log(await p.locator(".caption").innerText());
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
