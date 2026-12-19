import { site } from "../config/store.config.js";

export function GET() {
  const body = site.indexable
    ? `User-agent: *\nAllow: /\nDisallow: /preview/\n\nSitemap: ${site.url}/sitemap.xml\n`
    : "User-agent: *\nDisallow: /\n";
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
