// Astro'nun sayfaya gömdüğü betiklere yalnızca tam içerikleriyle izin ver.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
const hashes = new Set();
for (const page of readdirSync("dist", { recursive: true }).filter((p) =>
  p.endsWith(".html"),
)) {
  const html = readFileSync("dist/" + page, "utf8");
  for (const [, tag, content] of html.matchAll(
    /<script\b([^>]*)>([\s\S]*?)<\/script>/gi,
  )) {
    if (!content || /\bsrc\s*=/.test(tag)) continue;
    hashes.add(
      "'sha256-" + createHash("sha256").update(content).digest("base64") + "'",
    );
  }
}
const policy = [
  "default-src 'self'",
  "script-src 'self' " + [...hashes].join(" "),
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  "img-src 'self' data: blob:",
  "media-src 'self' blob:",
  "object-src 'none'",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "connect-src 'self'",
].join("; ");
writeFileSync(
  "dist/_headers",
  "/*\n  Content-Security-Policy: " + policy + "\n",
);
console.log("İzin verilen gömülü betik sayısı", hashes.size);
