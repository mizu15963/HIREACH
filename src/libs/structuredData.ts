// 構造化データ（JSON-LD。仕様: docs/site.md の「構造化データ」）
import { SITE } from "@constants/index.ts";

// TOP に置く WebSite と Organization（個人事業のため住所・設立日などは入れない）
export const homeStructuredData = (site: URL) => [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    alternateName: SITE.nameKana,
    url: site.href,
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    alternateName: SITE.nameKana,
    url: site.href,
    logo: new URL("/images/logo.png", site).href,
  },
];

// パンくず（下層ページ）
export const breadcrumbStructuredData = (site: URL, items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "トップ", path: "/" }, ...items].map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: new URL(item.path, site).href,
  })),
});
