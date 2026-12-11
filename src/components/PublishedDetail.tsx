import Link from "next/link";
import { notFound } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { Locale } from "@/lib/i18n";

type Translation = {
  title: string;
  summary?: string | null;
  description?: string | null;
  objectives?: string | null;
  excerpt?: string | null;
  body?: string | null;
};

const divisionLabels: Record<string, string> = {
  agribusiness: "AGRIBUSINESS",
  agriculture: "AGRICULTURE",
  agro_processing: "AGRO-PROCESSING",
  crop_production: "CROP PRODUCTION",
  fisheries: "FISHERIES",
  infrastructure: "INFRASTRUCTURE",
  investment: "INVESTMENT",
  partnerships: "PARTNERSHIPS",
  real_estate: "REAL ESTATE",
  shipping: "SHIPPING & LOGISTICS",
};

export async function PublishedDetail({
  locale,
  slug,
  kind,
}: {
  locale: Locale;
  slug: string;
  kind: "projects" | "news";
}) {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) {
    notFound();
  }

  const supabase = await createSupabaseServerClient();
  const isProject = kind === "projects";
  const collection = isProject
    ? (locale === "fr" ? "projets" : locale === "ar" ? "المشاريع" : "projects")
    : (locale === "fr" ? "actualites" : locale === "ar" ? "الأخبار" : "news");
  const backLabel = isProject
    ? (locale === "fr" ? "Tous les projets" : locale === "ar" ? "كل المشاريع" : "All company projects")
    : (locale === "fr" ? "Toutes les actualités" : locale === "ar" ? "كل الأخبار" : "All news");

  if (isProject) {
    const { data, error } = await supabase
      .from("projects")
      .select("id,slug,division,country,location,featured_image_path,project_video_url,project_video_path,project_translations!inner(title,summary,description,objectives,locale)")
      .eq("project_type", "company")
      .eq("slug", slug)
      .eq("status", "published")
      .eq("project_translations.locale", locale)
      .maybeSingle();

    if (error || !data) notFound();
    const translation = Array.isArray(data.project_translations)
      ? data.project_translations[0]
      : data.project_translations;
    if (!translation) notFound();
    const videoSource = data.project_video_url || data.project_video_path;

    return (
      <main className="published-detail">
        <div className="container">
          <Link className="text-link" href={`/${locale}/${collection}`}>← {backLabel}</Link>
          <header className="published-detail-heading">
            <span className="kicker">
              {divisionLabels[data.division] || data.division.toUpperCase()}
              {" · "}
              {data.location || data.country || "AFRICA"}
            </span>
            <h1>{translation.title}</h1>
            {translation.summary ? <p>{translation.summary}</p> : null}
          </header>
          {data.featured_image_path ? (
            <div
              className="published-detail-image"
              role="img"
              aria-label={translation.title}
              style={{ backgroundImage: `url("${data.featured_image_path}")` }}
            />
          ) : null}
          {videoSource ? (
            <div className="published-detail-video">
              <video controls playsInline preload="metadata" src={videoSource}>
                Your browser does not support embedded video.
              </video>
            </div>
          ) : null}
          <article className="published-detail-body">
            {translation.description ? <p>{translation.description}</p> : null}
            {translation.objectives ? (
              <section>
                <h2>{locale === "fr" ? "Objectifs" : locale === "ar" ? "الأهداف" : "Objectives"}</h2>
                <p>{translation.objectives}</p>
              </section>
            ) : null}
          </article>
        </div>
      </main>
    );
  }

  const { data, error } = await supabase
    .from("articles")
    .select("id,slug,category,published_at,article_translations!inner(title,excerpt,body,locale)")
    .eq("slug", slug)
    .eq("status", "published")
    .eq("article_translations.locale", locale)
    .maybeSingle();

  if (error || !data) notFound();
  const translation = Array.isArray(data.article_translations)
    ? data.article_translations[0]
    : data.article_translations;
  if (!translation) notFound();

  const paragraphs = ((translation as Translation).body || "")
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <main className="published-detail">
      <div className="container">
        <Link className="text-link" href={`/${locale}/${collection}`}>← {backLabel}</Link>
        <header className="published-detail-heading">
          <span className="kicker">
            {data.category || "AGRIPROSPÈRE"}
            {data.published_at ? ` · ${new Date(data.published_at).toLocaleDateString(locale)}` : ""}
          </span>
          <h1>{translation.title}</h1>
          {translation.excerpt ? <p>{translation.excerpt}</p> : null}
        </header>
        <article className="published-detail-body">
          {paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </article>
      </div>
    </main>
  );
}
