// 構造化データ（JSON-LD。仕様: docs/site.md の「構造化データ」）
import { COMPANY, SITE } from "@constants/index.ts";

// TOP に置く WebSite と Organization
export const homeStructuredData = (site: URL) => [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.title,
    alternateName: SITE.titleEn,
    url: site.href,
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY.name,
    alternateName: COMPANY.nameEn,
    url: site.href,
    logo: new URL("/images/logo.png", site).href,
    address: {
      "@type": "PostalAddress",
      postalCode: COMPANY.postalCode,
      addressCountry: "JP",
      streetAddress: COMPANY.address,
    },
  },
];

// パンくず（下層ページ）
export const breadcrumbStructuredData = (site: URL, items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "TOP", path: "/" }, ...items].map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: new URL(item.path, site).href,
  })),
});
