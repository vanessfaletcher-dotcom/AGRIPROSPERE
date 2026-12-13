import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { PublishedDetail } from "@/components/PublishedDetail";
import { PublishedPortfolio } from "@/components/PublishedPortfolio";
import { isLocale, type Locale } from "@/lib/i18n";


const divisionTitles: Record<Locale, Record<string, string>> = {
  en: { agribusiness: "Agribusiness", agriculture: "Agriculture", agro_processing: "Agro-processing", crop_production: "Crop production", fisheries: "Fisheries and aquaculture", infrastructure: "Infrastructure", investment: "Investment", partnerships: "Partnerships", real_estate: "Real estate", shipping: "Shipping and logistics" },
  fr: { agribusiness: "Agro-industrie", agriculture: "Agriculture", agro_processing: "Transformation agroalimentaire", crop_production: "Production végétale", fisheries: "Pêche et aquaculture", infrastructure: "Infrastructures", investment: "Investissement", partnerships: "Partenariats", real_estate: "Immobilier", shipping: "Transport et logistique" },
  ar: { agribusiness: "الأعمال الزراعية", agriculture: "الزراعة", agro_processing: "التصنيع الزراعي والغذائي", crop_production: "الإنتاج النباتي", fisheries: "مصايد الأسماك والاستزراع المائي", infrastructure: "البنية التحتية", investment: "الاستثمار", partnerships: "الشراكات", real_estate: "العقارات", shipping: "الشحن والخدمات اللوجستية" },
};
function companyProjectsLabel(locale: Locale) {
  return locale === "fr" ? "PROJETS DE L’ENTREPRISE" : locale === "ar" ? "مشاريع الشركة" : "COMPANY PROJECTS";
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; collection: string; slug: string }> }): Promise<Metadata> {
  const { locale, collection, slug } = await params;
  if (!isLocale(locale) || !process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) return { title: "AGRIPROSPÈRE" };
  const supabase = await createSupabaseServerClient();
  let title: string | null = null;
  let description: string | null = null;
  if (["projects", "projets", "المشاريع"].includes(collection)) {
    if (slug in divisionTitles.en) return { title: `${divisionTitles[locale][slug]} | AGRIPROSPÈRE` };
    const { data } = await supabase.from("projects").select("project_translations!inner(title,summary,locale)").eq("slug", slug).eq("status", "published").eq("project_translations.locale", locale).maybeSingle();
    const translation = Array.isArray(data?.project_translations) ? data.project_translations[0] : data?.project_translations;
    title = translation?.title ?? null;
    description = translation?.summary ?? null;
  } else if (["news", "actualites", "الأخبار"].includes(collection)) {
    const { data } = await supabase.from("articles").select("article_translations!inner(title,excerpt,locale)").eq("slug", slug).eq("status", "published").eq("article_translations.locale", locale).maybeSingle();
    const translation = Array.isArray(data?.article_translations) ? data.article_translations[0] : data?.article_translations;
    title = translation?.title ?? null;
    description = translation?.excerpt ?? null;
  } else {
    return { title: "AGRIPROSPÈRE" };
  }
  return title ? { title: `${title} | AGRIPROSPÈRE`, description: (description || title).slice(0, 160) } : { title: "AGRIPROSPÈRE" };
}

export default async function PublishedDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; collection: string; slug: string }>;
  searchParams?: Promise<{ page?: string }>;
}) {
  const { locale, collection, slug } = await params;
  const query = searchParams ? await searchParams : { page: undefined };
  const requestedPage = Number.parseInt(query.page || "1", 10);
  const page = Number.isFinite(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  if (!isLocale(locale)) notFound();
  const projectPaths = ["projects", "projets", "المشاريع"];
  const newsPaths = ["news", "actualites", "الأخبار"];
  if (projectPaths.includes(collection)) {
    const divisions = ["agribusiness","agriculture","agro_processing","crop_production","fisheries","infrastructure","investment","partnerships","real_estate","shipping"];
    if (divisions.includes(slug)) return <main dir={locale === "ar" ? "rtl" : "ltr"}><section className="page-hero"><div className="container"><div className="kicker">AGRIPROSPÈRE / {companyProjectsLabel(locale)}</div><h1>{divisionTitles[locale][slug]}</h1></div></section><section className="section"><div className="container"><PublishedPortfolio locale={locale} kind="projects" division={slug} page={page} basePath={`/${locale}/${collection}/${slug}`} /></div></section></main>;
    return <PublishedDetail locale={locale} slug={slug} kind="projects" />;
  }
  if (newsPaths.includes(collection)) return <PublishedDetail locale={locale} slug={slug} kind="news" />;
  notFound();
}
