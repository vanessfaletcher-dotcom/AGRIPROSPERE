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


export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = localizedPages.en.map((_, index) => {
    const languages = Object.fromEntries(
      (Object.keys(localizedPages) as Array<keyof typeof localizedPages>).map((locale) => {
        const slug = localizedPages[locale][index];
        return [locale, `${base}/${locale}${slug ? `/${slug}` : ""}`];
      }),
    );
    languages["x-default"] = languages.fr;
    return (Object.keys(localizedPages) as Array<keyof typeof localizedPages>).map((locale) => {
      const slug = localizedPages[locale][index];
      return {
        url: `${base}/${locale}${slug ? `/${slug}` : ""}`,
        alternates: { languages },
      };
    });
  }).flat();

  const categories = ["agribusiness","agriculture","agro_processing","crop_production","fisheries","infrastructure","investment","partnerships","real_estate","shipping"];
  const categoryPages = categories.flatMap((category) => {
    const languages = Object.fromEntries(
      (Object.keys(localizedPages) as Array<keyof typeof localizedPages>).map((locale) => [
        locale,
        localizedUrl(locale, projectCollection[locale], category),
      ]),
    );
    languages["x-default"] = languages.fr;
    return (Object.keys(localizedPages) as Array<keyof typeof localizedPages>).map((locale) => ({
      url: localizedUrl(locale, projectCollection[locale], category),
      alternates: { languages },
    }));
  });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY;
  if (!url || !key) return [...pages, ...categoryPages];

  const supabase = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  async function fetchAll<T>(query: (from: number, to: number) => PromiseLike<{ data: T[] | null; error: { message: string } | null }>) {
    const rows: T[] = [];
    for (let from = 0; ; from += 1000) {
      const { data, error } = await query(from, from + 999);
      if (error) throw new Error(`Sitemap content query failed: ${error.message}`);
      const batch = data || [];
      rows.push(...batch);
      if (batch.length < 1000) break;
    }
    return rows;
  }

  const [projects, articles] = await Promise.all([
    fetchAll((from, to) => supabase.from("projects").select("slug,updated_at,project_translations!inner(locale)").eq("project_type", "company").eq("status", "published").order("slug").range(from, to)),
    fetchAll((from, to) => supabase.from("articles").select("slug,updated_at,published_at,article_translations!inner(locale)").eq("status", "published").order("slug").range(from, to)),
  ]);

  const projectLocales = new Map<string, Set<string>>();
  for (const project of projects as Array<{slug:string;updated_at?:string|null;project_translations?:Array<{locale:string}>}>) {
    const available = projectLocales.get(project.slug) || new Set<string>();
    for (const translation of project.project_translations || []) available.add(translation.locale);
    projectLocales.set(project.slug, available);
  }
  const projectUpdated = new Map((projects as Array<{slug:string;updated_at?:string|null}>).map((project) => [project.slug, project.updated_at]));
  const projectPages = [...projectLocales.entries()].flatMap(([slug, available]) =>
    (Object.keys(localizedPages) as Array<keyof typeof localizedPages>).filter((locale) => available.has(locale)).map((locale) => ({
      url: localizedUrl(locale, projectCollection[locale], slug),
      lastModified: projectUpdated.get(slug) ? new Date(projectUpdated.get(slug)!) : undefined,
      alternates: { languages: {
        ...Object.fromEntries(
          (Object.keys(localizedPages) as Array<keyof typeof localizedPages>)
            .filter((language) => available.has(language))
            .map((language) => [language, localizedUrl(language, projectCollection[language], slug)]),
        ),
        ...(available.has("fr") ? { "x-default": localizedUrl("fr", projectCollection.fr, slug) } : {}),
      } },
    })),
  );

  const articleLocales = new Map<string, Set<string>>();
  const articleUpdated = new Map<string, string | null>();
  for (const article of articles as Array<{slug:string;updated_at?:string|null;published_at?:string|null;article_translations?:Array<{locale:string}>}>) {
    const available = articleLocales.get(article.slug) || new Set<string>();
    for (const translation of article.article_translations || []) available.add(translation.locale);
    articleLocales.set(article.slug, available);
    articleUpdated.set(article.slug, article.updated_at || article.published_at || null);
  }
  const articlePages = [...articleLocales.entries()].flatMap(([slug, available]) =>
    (Object.keys(localizedPages) as Array<keyof typeof localizedPages>).filter((locale) => available.has(locale)).map((locale) => ({
      url: localizedUrl(locale, newsCollection[locale], slug),
      lastModified: articleUpdated.get(slug) ? new Date(articleUpdated.get(slug)!) : undefined,
      alternates: { languages: {
        ...Object.fromEntries(
          (Object.keys(localizedPages) as Array<keyof typeof localizedPages>)
            .filter((language) => available.has(language))
            .map((language) => [language, localizedUrl(language, newsCollection[language], slug)]),
        ),
        ...(available.has("fr") ? { "x-default": localizedUrl("fr", newsCollection.fr, slug) } : {}),
      } },
    })),
  );

  return [...pages, ...categoryPages, ...projectPages, ...articlePages];
}
