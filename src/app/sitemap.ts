import type { MetadataRoute } from "next";
import { createClient } from "@supabase/supabase-js";

// Keep every sitemap URL on the verified production host. Do not fall back
// to the temporary Vercel deployment hostname.
const base = "https://www.agriprospere.com";
const localizedPages = {
  fr: ["", "a-propos", "agriculture", "immobilier", "projets", "investissement", "partenariats", "actualites", "contact", "productions"],
  en: ["", "about", "agriculture", "real-estate", "projects", "investment", "partnerships", "news", "contact", "productions"],
  ar: ["", "من-نحن", "الزراعة", "العقارات", "المشاريع", "الاستثمار", "الشراكات", "الأخبار", "اتصل-بنا", "productions"],
} as const;

const projectCollection: Record<keyof typeof localizedPages, string> = {
  fr: "projets",
  en: "projects",
  ar: "المشاريع",
};
const newsCollection: Record<keyof typeof localizedPages, string> = {
  fr: "actualites",
  en: "news",
  ar: "الأخبار",
};

function localizedUrl(locale: keyof typeof localizedPages, section: string, slug?: string) {
  return `${base}/${locale}/${section}${slug ? `/${encodeURIComponent(slug)}` : ""}`;
}

function localizedHomeUrl(locale: keyof typeof localizedPages, slug: string) {
  if (!slug && locale === "fr") return `${base}/`;
  return `${base}/${locale}${slug ? `/${slug}` : ""}`;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = localizedPages.en.map((_, index) => {
    const languages = Object.fromEntries(
      (Object.keys(localizedPages) as Array<keyof typeof localizedPages>).map((locale) => {
        const slug = localizedPages[locale][index];
        return [locale, localizedHomeUrl(locale, slug)];
      }),
    );
    return (Object.keys(localizedPages) as Array<keyof typeof localizedPages>).map((locale) => {
      const slug = localizedPages[locale][index];
      return {
        url: localizedHomeUrl(locale, slug),
        alternates: { languages },
      };
    });
  }).flat();

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY;
  if (!url || !key) return pages;

  const supabase = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const [projectResult, articleResult] = await Promise.all([
    supabase.from("projects").select("slug,updated_at").eq("project_type", "company").eq("status", "published").order("slug").range(0, 999),
    supabase.from("articles").select("slug,updated_at,published_at").eq("status", "published").order("slug").range(0, 999),
  ]);

  const projectPages = (projectResult.data || []).flatMap((project) =>
    (Object.keys(localizedPages) as Array<keyof typeof localizedPages>).map((locale) => ({
      url: localizedUrl(locale, projectCollection[locale], project.slug),
      lastModified: project.updated_at ? new Date(project.updated_at) : undefined,
      alternates: {
        languages: Object.fromEntries(
          (Object.keys(localizedPages) as Array<keyof typeof localizedPages>).map((language) => [
            language,
            localizedUrl(language, projectCollection[language], project.slug),
          ]),
        ),
      },
    })),
  );

  const articlePages = (articleResult.data || []).flatMap((article) =>
    (Object.keys(localizedPages) as Array<keyof typeof localizedPages>).map((locale) => ({
      url: localizedUrl(locale, newsCollection[locale], article.slug),
      lastModified: article.updated_at || article.published_at
        ? new Date(article.updated_at || article.published_at)
        : undefined,
      alternates: {
        languages: Object.fromEntries(
          (Object.keys(localizedPages) as Array<keyof typeof localizedPages>).map((language) => [
            language,
            localizedUrl(language, newsCollection[language], article.slug),
          ]),
        ),
      },
    })),
  );

  return [...pages, ...projectPages, ...articlePages];
}
