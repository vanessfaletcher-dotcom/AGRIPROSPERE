import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { PublishedDetail } from "@/components/PublishedDetail";
import { PublishedPortfolio } from "@/components/PublishedPortfolio";
import { isLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ locale: string; collection: string; slug: string }> }): Promise<Metadata> {
  const { locale, collection, slug } = await params;
  if (!isLocale(locale) || !process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) return { title: "AGRIPROSPÈRE" };
  const supabase = await createSupabaseServerClient();
  let title: string | null = null;
  let description: string | null = null;
  if (["projects", "projets", "المشاريع"].includes(collection)) {
    if (["agribusiness","agriculture","agro_processing","crop_production","fisheries","infrastructure","investment","partnerships","real_estate","shipping"].includes(slug)) return { title: `${slug.replaceAll("_", " ")} | AGRIPROSPÈRE` };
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
    if (divisions.includes(slug)) return <main><section className="page-hero"><div className="container"><div className="kicker">AGRIPROSPÈRE / COMPANY PROJECTS</div><h1>{slug.replaceAll("_", " ")}</h1></div></section><section className="section"><div className="container"><PublishedPortfolio locale={locale} kind="projects" division={slug} page={page} basePath={`/${locale}/${collection}/${slug}`} /></div></section></main>;
    return <PublishedDetail locale={locale} slug={slug} kind="projects" />;
  }
  if (newsPaths.includes(collection)) return <PublishedDetail locale={locale} slug={slug} kind="news" />;
  notFound();
}
