import { createClient } from "@supabase/supabase-js";
import type { MetadataRoute } from "next";

const base = (process.env.NEXT_PUBLIC_SITE_URL || "https://agriprospere.vercel.app").replace(/\/$/, "");
const localizedPages = {
  fr: ["", "a-propos", "agriculture", "immobilier", "projets", "investissement", "partenariats", "actualites", "contact", "productions"],
  en: ["", "about", "agriculture", "real-estate", "projects", "investment", "partnerships", "news", "contact", "productions"],
  ar: ["", "من-نحن", "الزراعة", "العقارات", "المشاريع", "الاستثمار", "الشراكات", "الأخبار", "اتصل-بنا", "productions"],
} as const;
const locales = ["en", "fr", "ar"] as const;
const projectDivisions = ["agribusiness","agriculture","agro_processing","crop_production","fisheries","infrastructure","investment","partnerships","real_estate","shipping"] as const;

function localizedCollection(locale: (typeof locales)[number], kind: "projects" | "news") {
  if (kind === "projects") return locale === "fr" ? "projets" : locale === "ar" ? "المشاريع" : "projects";
  return locale === "fr" ? "actualites" : locale === "ar" ? "الأخبار" : "news";
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = localizedPages.en.flatMap((_, index) => {
    const languages = Object.fromEntries(locales.map((locale) => {
      const slug = localizedPages[locale][index];
      return [locale, `${base}/${locale}${slug ? `/${slug}` : ""}`];
    }));
    return locales.map((locale) => {
      const slug = localizedPages[locale][index];
      return {
        url: `${base}/${locale}${slug ? `/${slug}` : ""}`,
        alternates: { languages },
      };
    });
  });

  for (const locale of locales) {
    for (const division of projectDivisions) {
      pages.push({ url: `${base}/${locale}/${localizedCollection(locale, "projects")}/${division}` });
    }
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY;
  if (!supabaseUrl || !supabaseKey) return pages;

  const supabase = createClient(supabaseUrl, supabaseKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const [{ data: projects }, { data: articles }] = await Promise.all([
    supabase.from("projects")
      .select("slug,updated_at,project_translations!inner(locale,updated_at)")
      .eq("project_type", "company")
      .eq("status", "published"),
    supabase.from("articles")
      .select("slug,updated_at,article_translations!inner(locale,updated_at)")
      .eq("status", "published"),
  ]);

  const projectLocales = new Map<string, Map<string, string | null>>();
  for (const row of projects || []) {
    const translations = Array.isArray(row.project_translations) ? row.project_translations : [];
    projectLocales.set(row.slug, new Map(translations.map((item) => [item.locale, item.updated_at ?? null])));
  }
  for (const [slug, available] of projectLocales) {
    const languages = Object.fromEntries(locales
      .filter((locale) => available.has(locale))
      .map((locale) => [locale, `${base}/${locale}/${localizedCollection(locale, "projects")}/${slug}`]));
    for (const locale of locales) {
      if (!available.has(locale)) continue;
      const row = (projects || []).find((item) => item.slug === slug);
      const translationUpdatedAt = available.get(locale);
      pages.push({
        url: `${base}/${locale}/${localizedCollection(locale, "projects")}/${slug}`,
        lastModified: translationUpdatedAt ? new Date(translationUpdatedAt) : row?.updated_at ? new Date(row.updated_at) : undefined,
        alternates: { languages },
      });
    }
  }

  const articleLocales = new Map<string, Map<string, string | null>>();
  for (const row of articles || []) {
    const translations = Array.isArray(row.article_translations) ? row.article_translations : [];
    articleLocales.set(row.slug, new Map(translations.map((item) => [item.locale, item.updated_at ?? null])));
  }
  for (const [slug, available] of articleLocales) {
    const languages = Object.fromEntries(locales
      .filter((locale) => available.has(locale))
      .map((locale) => [locale, `${base}/${locale}/${localizedCollection(locale, "news")}/${slug}`]));
    for (const locale of locales) {
      if (!available.has(locale)) continue;
      const row = (articles || []).find((item) => item.slug === slug);
      const translationUpdatedAt = available.get(locale);
      pages.push({
        url: `${base}/${locale}/${localizedCollection(locale, "news")}/${slug}`,
        lastModified: translationUpdatedAt ? new Date(translationUpdatedAt) : row?.updated_at ? new Date(row.updated_at) : undefined,
        alternates: { languages },
      });
    }
  }

  return pages;
}
