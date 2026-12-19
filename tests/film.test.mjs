import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { scenes } from "../src/scripts/film-copy.js";

test("Dört kaydırma ile beş durak, dolum ve final arasında kesinti yok", () => {
  assert.deepEqual(
    scenes.map((s) => s.frame),
    [0, 113, 212, 380, 719],
  );
  scenes.forEach((_, i) =>
    assert.ok(readFileSync("public/assets/film/" + i + ".webp").length > 2000),
  );
});
test("Başlıklar ve paragraflar onaylı İngilizce v8 metniyle aynı", () => {
  const approved = readFileSync(
    "arsiv/promptlar/11-site-metinleri-v8.md",
    "utf8",
  ).replaceAll("*", "");
  for (const scene of scenes)
    assert.ok(
      approved.includes(scene.title + " " + scene.em + "\n\n" + scene.note),
      scene.name,
    );
});
