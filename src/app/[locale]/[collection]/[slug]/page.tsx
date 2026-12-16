import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { PublishedDetail } from "@/components/PublishedDetail";
import { PublishedPortfolio } from "@/components/PublishedPortfolio";
import { isLocale, type Locale } from "@/lib/i18n";

const projectCollections: Record<Locale, string> = { fr: "projets", en: "projects", ar: "المشاريع" };
const newsCollections: Record<Locale, string> = { fr: "actualites", en: "news", ar: "الأخبار" };

export async function generateMetadata({ params }: { params: Promise<{ locale: string; collection: string; slug: string }> }): Promise<Metadata> {
  const { locale, collection, slug } = await params;
  if (!isLocale(locale)) return { title: "AGRIPROSPÈRE", robots: { index: false, follow: true } };
  const isProject = ["projects", "projets", "المشاريع"].includes(collection);
  const isNews = ["news", "actualites", "الأخبار"].includes(collection);
  if (!isProject && !isNews) return { title: "AGRIPROSPÈRE", robots: { index: false, follow: true } };

  const isCategory = isProject && ["agribusiness","agriculture","agro_processing","crop_production","fisheries","infrastructure","investment","partnerships","real_estate","shipping"].includes(slug);
  const categoryNames: Record<string, Record<Locale, string>> = {
    agribusiness: { fr: "Agrobusiness", en: "Agribusiness", ar: "الأعمال الزراعية" },
    agriculture: { fr: "Agriculture", en: "Agriculture", ar: "الزراعة" },
    agro_processing: { fr: "Transformation agroalimentaire", en: "Agro-processing", ar: "التصنيع الزراعي والغذائي" },
    crop_production: { fr: "Production végétale", en: "Crop production", ar: "الإنتاج النباتي" },
    fisheries: { fr: "Pêche et aquaculture", en: "Fisheries and aquaculture", ar: "مصايد الأسماك والاستزراع المائي" },
    infrastructure: { fr: "Infrastructures", en: "Infrastructure", ar: "البنية التحتية" },
    investment: { fr: "Investissement", en: "Investment", ar: "الاستثمار" },
    partnerships: { fr: "Partenariats stratégiques", en: "Strategic partnerships", ar: "الشراكات الاستراتيجية" },
    real_estate: { fr: "Immobilier", en: "Real estate", ar: "العقارات" },
    shipping: { fr: "Transport maritime et logistique", en: "Shipping and logistics", ar: "الشحن والخدمات اللوجستية" },
  };

  let title: string | null = isCategory ? categoryNames[slug][locale] : null;
  let description: string | null = isCategory
    ? (locale === "fr" ? `Découvrez les projets AGRIPROSPÈRE dans le domaine ${title!.toLowerCase()}.`
      : locale === "ar" ? `اكتشفوا مشاريع AGRIPROSPÈRE في مجال ${title}.`
      : `Explore AGRIPROSPÈRE projects in ${title!.toLowerCase()}.`)
    : null;
  let availableLocales: string[] = isCategory ? ["fr","en","ar"] : [];
  let featuredImage: string | null = null;

  if (!isCategory) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY;
    if (url && key) {
      const supabase = await createSupabaseServerClient();
      if (isProject) {
        const { data } = await supabase.from("projects")
          .select("featured_image_path,project_translations!inner(title,summary,locale)")
          .eq("project_type", "company").eq("slug", slug).eq("status", "published").maybeSingle();
        const translations = Array.isArray(data?.project_translations) ? data.project_translations : data?.project_translations ? [data.project_translations] : [];
        featuredImage = data?.featured_image_path ?? null;
        availableLocales = translations.map((translation) => translation.locale);
        const translation = translations.find((item) => item.locale === locale);
        title = translation?.title ?? null;
        description = translation?.summary ?? null;
      } else {
        const { data } = await supabase.from("articles")
          .select("featured_image_path,published_at,article_translations!inner(title,excerpt,locale)")
          .eq("slug", slug).eq("status", "published").maybeSingle();
        const translations = Array.isArray(data?.article_translations) ? data.article_translations : data?.article_translations ? [data.article_translations] : [];
        featuredImage = data?.featured_image_path ?? null;
        availableLocales = translations.map((translation) => translation.locale);
        const translation = translations.find((item) => item.locale === locale);
        title = translation?.title ?? null;
        description = translation?.excerpt ?? null;
      }
    }
  }

  if (!title) return { title: "Content not found | AGRIPROSPÈRE", robots: { index: false, follow: true } };
  const collectionForLocale = isProject ? projectCollections : newsCollections;
  const canonicalPath = `/${locale}/${collectionForLocale[locale]}/${encodeURIComponent(slug)}`;
  const languages = Object.fromEntries(
    (["fr", "en", "ar"] as Locale[])
      .filter((language) => availableLocales.includes(language))
      .map((language) => [language, `/${language}/${collectionForLocale[language]}/${encodeURIComponent(slug)}`]),
  );
  if (languages.fr) languages["x-default"] = languages.fr;
  const summary = description?.slice(0, 160);
  return {
    title,
    ...(summary ? { description: summary } : {}),
    alternates: { canonical: canonicalPath, languages },
    openGraph: { type: "article", siteName: "AGRIPROSPÈRE", title, ...(summary ? { description: summary } : {}), ...(featuredImage ? { images: [featuredImage] } : {}), url: canonicalPath },
    twitter: { card: featuredImage ? "summary_large_image" : "summary", title, ...(summary ? { description: summary } : {}), ...(featuredImage ? { images: [featuredImage] } : {}) },
  };
}

export default async function PublishedDetailPage({ params }: { params: Promise<{ locale: string; collection: string; slug: string }> }) {
  const { locale, collection, slug } = await params;
  if (!isLocale(locale)) notFound();
  const projectPaths = ["projects", "projets", "المشاريع"];
  const newsPaths = ["news", "actualites", "الأخبار"];
  if (projectPaths.includes(collection)) {
    const divisions = ["agribusiness","agriculture","agro_processing","crop_production","fisheries","infrastructure","investment","partnerships","real_estate","shipping"];
    if (divisions.includes(slug)) {
      const categoryNames: Record<string, Record<Locale, string>> = {
        agribusiness: { fr: "Agrobusiness", en: "Agribusiness", ar: "الأعمال الزراعية" },
        agriculture: { fr: "Agriculture", en: "Agriculture", ar: "الزراعة" },
        agro_processing: { fr: "Transformation agroalimentaire", en: "Agro-processing", ar: "التصنيع الزراعي والغذائي" },
        crop_production: { fr: "Production végétale", en: "Crop production", ar: "الإنتاج النباتي" },
        fisheries: { fr: "Pêche et aquaculture", en: "Fisheries and aquaculture", ar: "مصايد الأسماك والاستزراع المائي" },
        infrastructure: { fr: "Infrastructures", en: "Infrastructure", ar: "البنية التحتية" },
        investment: { fr: "Investissement", en: "Investment", ar: "الاستثمار" },
        partnerships: { fr: "Partenariats stratégiques", en: "Strategic partnerships", ar: "الشراكات الاستراتيجية" },
        real_estate: { fr: "Immobilier", en: "Real estate", ar: "العقارات" },
        shipping: { fr: "Transport maritime et logistique", en: "Shipping and logistics", ar: "الشحن والخدمات اللوجستية" },
      };
      const categoryTitle = categoryNames[slug][locale];
      const kicker = locale === "fr" ? "AGRIPROSPÈRE / PROJETS DE L’ENTREPRISE" : locale === "ar" ? "AGRIPROSPÈRE / مشاريع الشركة" : "AGRIPROSPÈRE / COMPANY PROJECTS";
      return <main><section className="page-hero"><div className="container"><div className="kicker">{kicker}</div><h1>{categoryTitle}</h1></div></section><section className="section"><div className="container"><PublishedPortfolio locale={locale} kind="projects" division={slug} /></div></section></main>;
    }
    return <PublishedDetail locale={locale} slug={slug} kind="projects" />;
  }
  if (newsPaths.includes(collection)) return <PublishedDetail locale={locale} slug={slug} kind="news" />;
  notFound();
}
