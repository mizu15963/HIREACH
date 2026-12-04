// サイトマップ（/sitemap.xml。仕様: docs/site.md の「サイトマップ」）
// ページを足したら PAGES にも足す。404 は載せない
import type { APIRoute } from "astro";
export const prerender = true;

const PAGES = ["/", "/business/", "/profile/", "/contact/"];

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL("https://www.example.com/");
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...PAGES.map((path) => `  <url>\n    <loc>${new URL(path, base).href}</loc>\n  </url>`),
    "</urlset>",
    "",
  ].join("\n");
  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
