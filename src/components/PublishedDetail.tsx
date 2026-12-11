import Link from "next/link";
import { notFound } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { Locale } from "@/lib/i18n";

export async function PublishedDetail({ locale, slug, kind }: { locale: Locale; slug: string; kind: "projects" | "news" }) {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) notFound();
  const supabase = await createSupabaseServerClient();
  const isProject = kind === "projects";
  const collection = isProject ? (locale === "fr" ? "projets" : locale === "ar" ? "المشاريع" : "projects") : (locale === "fr" ? "actualites" : locale === "ar" ? "الأخبار" : "news");
  const backLabel = isProject ? (locale === "fr" ? "Tous les projets" : locale === "ar" ? "كل المشاريع" : "All projects") : (locale === "fr" ? "Toutes les actualités" : locale === "ar" ? "كل الأخبار" : "All news");
  if (isProject) {
    const { data, error } = await supabase.from("projects").select("id,slug,division,country,location,featured_image_path,project_translations!inner(title,summary,description,objectives,locale)").eq("slug", slug).eq("status", "published").eq("project_translations.locale", locale).maybeSingle();
    if (error || !data) notFound();
    const tr = Array.isArray(data.project_translations) ? data.project_translations[0] : data.project_translations;
    if (!tr) notFound();
    return <main className="published-detail"><div className="container"><Link className="text-link" href={`/${locale}/${collection}`}>← {backLabel}</Link><header className="published-detail-heading"><span className="kicker">{data.division === "real_estate" ? "REAL ESTATE" : "AGRICULTURE"} · {data.location || data.country || "AFRICA"}</span><h1>{tr.title}</h1>{tr.summary ? <p>{tr.summary}</p> : null}</header>{data.featured_image_path ? <div className="published-detail-image" role="img" aria-label={tr.title} style={{backgroundImage: 'url("' + data.featured_image_path + '")'}} /> : null}<article className="published-detail-body">{tr.description ? <p>{tr.description}</p> : null}{tr.objectives ? <section><h2>{locale === "fr" ? "Objectifs" : locale === "ar" ? "الأهداف" : "Objectives"}</h2><p>{tr.objectives}</p></section>}</article></div></main>;
  }
  const { data, error } = await supabase.from("articles").select("id,slug,category,published_at,article_translations!inner(title,excerpt,body,locale)").eq("slug", slug).eq("status", "published").eq("article_translations.locale", locale).maybeSingle();
  if (error || !data) notFound();
  const tr = Array.isArray(data.article_translations) ? data.article_translations[0] : data.article_translations;
  if (!tr) notFound();
  return <main className="published-detail"><div className="container"><Link className="text-link" href={`/${locale}/${collection}`}>← {backLabel}</Link><header className="published-detail-heading"><span className="kicker">{data.category || "AGRIPROSPÈRE"}{data.published_at ? " · " + new Date(data.published_at).toLocaleDateString(locale) : ""}</span><h1>{tr.title}</h1>{tr.excerpt ? <p>{tr.excerpt}</p> : null}</header><article className="published-detail-body">{(tr.body || "").split(/\\n{2,}/).filter(Boolean).map((paragraph: string, index: number) => <p key={index}>{paragraph}</p>)}</article></div></main>;
}
