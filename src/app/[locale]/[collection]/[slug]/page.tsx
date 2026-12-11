import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { PublishedDetail } from "@/components/PublishedDetail";
import { isLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ locale: string; collection: string; slug: string }> }): Promise<Metadata> {
  const { locale, collection, slug } = await params;
  if (!isLocale(locale) || !process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) return { title: "AGRIPROSPÈRE" };
  const isProject = ["projects", "projets", "المشاريع"].includes(collection);
  const isNews = ["news", "actualites", "الأخبار"].includes(collection);
  if (!isProject && !isNews) return { title: "AGRIPROSPÈRE" };
  const supabase = await createSupabaseServerClient();
  const table = isProject ? "projects" : "articles";
  const translation = isProject ? "project_translations" : "article_translations";
  const titleField = "title";
  const { data } = await supabase.from(table).select(`slug,${translation}!inner(${titleField},summary,excerpt,locale)`).eq("slug", slug).eq("status", "published").eq(`${translation}.locale`, locale).maybeSingle();
  const rows = data?.[translation] as Array<{ title?: string; summary?: string | null; excerpt?: string | null }> | undefined;
  const row = rows?.[0];
  return row ? { title: `${row.title} | AGRIPROSPÈRE`, description: (row.summary || row.excerpt || row.title || "").slice(0, 160), alternates: { canonical: `/${locale}/${collection}/${slug}` } } : { title: "AGRIPROSPÈRE" };
}

export default async function PublishedDetailPage({ params }: { params: Promise<{ locale: string; collection: string; slug: string }> }) {
  const { locale, collection, slug } = await params;
  if (!isLocale(locale)) notFound();
  const projectPaths = ["projects", "projets", "المشاريع"];
  const newsPaths = ["news", "actualites", "الأخبار"];
  if (projectPaths.includes(collection)) return <PublishedDetail locale={locale} slug={slug} kind="projects" />;
  if (newsPaths.includes(collection)) return <PublishedDetail locale={locale} slug={slug} kind="news" />;
  notFound();
}
