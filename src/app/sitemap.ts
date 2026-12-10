import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const pages = ["", "a-propos", "agriculture", "immobilier", "projets", "investissement", "partenariats", "actualites", "contact"];
  const enPages = ["", "about", "agriculture", "real-estate", "projects", "investment", "partnerships", "news", "contact"];
  const arPages = ["", "من-نحن", "الزراعة", "العقارات", "المشاريع", "الاستثمار", "الشراكات", "الأخبار", "اتصل-بنا"];
  const entries = [
    ...pages.map((page) => ({ url: `${base}/fr${page ? `/${page}` : ""}`, lastModified: new Date(), alternates: { languages: {} } })),
    ...enPages.map((page) => ({ url: `${base}/en${page ? `/${page}` : ""}`, lastModified: new Date(), alternates: { languages: {} } })),
    ...arPages.map((page) => ({ url: `${base}/ar${page ? `/${page}` : ""}`, lastModified: new Date(), alternates: { languages: {} } })),
  ];
  return entries;
}
