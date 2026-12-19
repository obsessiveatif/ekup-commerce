import { site } from "../config/store.config.js";
import { legalPages } from "../data/legal.js";

export function GET() {
  const paths = [
    "/",
    "/products/",
    "/story/",
    "/contact/",
    ...legalPages.map((p) => `/legal/${p.slug}/`),
  ];
  const urls = paths
    .map((p) => `  <url><loc>${site.url}${p}</loc></url>`)
    .join("\n");
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
