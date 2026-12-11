import type { MetadataRoute } from "next";

const base = (process.env.NEXT_PUBLIC_SITE_URL || "https://agriprospere.vercel.app").replace(/\/$/, "");
const localizedPages = {
  fr: ["", "a-propos", "agriculture", "immobilier", "projets", "investissement", "partenariats", "actualites", "contact"],
  en: ["", "about", "agriculture", "real-estate", "projects", "investment", "partnerships", "news", "contact"],
  ar: ["", "من-نحن", "الزراعة", "العقارات", "المشاريع", "الاستثمار", "الشراكات", "الأخبار", "اتصل-بنا"],
} as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = localizedPages.en.map((_, index) => {
    const languages = Object.fromEntries(
      (Object.keys(localizedPages) as Array<keyof typeof localizedPages>).map((locale) => {
        const slug = localizedPages[locale][index];
        return [locale, `${base}/${locale}${slug ? `/${slug}` : ""}`];
      }),
    );
    return (Object.keys(localizedPages) as Array<keyof typeof localizedPages>).map((locale) => {
      const slug = localizedPages[locale][index];
      return {
        url: `${base}/${locale}${slug ? `/${slug}` : ""}`,
        alternates: { languages },
      };
    });
  }).flat();
  return pages;
}
