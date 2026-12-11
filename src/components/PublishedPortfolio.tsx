import Link from "next/link";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { Locale } from "@/lib/i18n";

export async function PublishedPortfolio({ locale, kind }: { locale: Locale; kind: "projects" | "news" }) {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) {
    return <div className="published-empty">Connect the public Supabase environment to display approved content.</div>;
  }
  const supabase = await createSupabaseServerClient();
  if (kind === "projects") {
    const { data, error } = await supabase.from("projects").select("id,slug,division,country,location,featured_image_path,project_translations!inner(title,summary,description,locale)").eq("status", "published").eq("project_translations.locale", locale).order("sort_order");
    if (error) throw new Error(error.message);
    return <section className="published-content-section"><div className="section-heading"><div><div className="kicker">AGRIPROSPÈRE / PORTFOLIO</div><h2>{locale === "fr" ? "Projets publiés" : locale === "en" ? "Published projects" : "المشاريع المنشورة"}</h2></div></div>
      {data?.length ? <div className="published-project-grid">{data.map((project) => { const tr = project.project_translations[0]; return <Link className="published-project-card" key={project.id} href={`/${locale}/${locale === "fr" ? "projets" : locale === "ar" ? "المشاريع" : "projects"}/${project.slug}`}><div className="published-project-image" role="img" aria-label={tr.title} style={project.featured_image_path ? { backgroundImage: 'url("' + project.featured_image_path + '")' } : undefined}><span>{project.division === "real_estate" ? "REAL ESTATE" : "AGRICULTURE"}</span></div><div className="published-project-copy"><h3>{tr.title}</h3><p>{tr.summary || tr.description || ""}</p><small>{[project.location, project.country].filter(Boolean).join(" · ")}</small></div></Link>; })}</div> : <div className="published-empty">{locale === "fr" ? "Aucun projet n’a encore été approuvé et publié. Les projets apparaîtront ici après validation dans l’espace d’administration." : locale === "en" ? "No projects have been approved and published yet. Projects will appear here after review in the admin workspace." : "لم تتم الموافقة على أي مشروع ونشره بعد. ستظهر المشاريع هنا بعد مراجعتها في لوحة الإدارة."}</div>}
    </section>;
  }
  const { data, error } = await supabase.from("articles").select("id,slug,category,published_at,article_translations!inner(title,excerpt,body,locale)").eq("status", "published").eq("article_translations.locale", locale).order("published_at", { ascending: false });
  if (error) throw new Error(error.message);
  return <section className="published-content-section"><div className="section-heading"><div><div className="kicker">AGRIPROSPÈRE / NEWSROOM</div><h2>{locale === "fr" ? "Actualités publiées" : locale === "en" ? "Latest updates" : "آخر الأخبار"}</h2></div></div>
    {data?.length ? <div className="published-article-grid">{data.map((article) => { const tr = article.article_translations[0]; return <Link className="published-article-card" key={article.id} href={`/${locale}/${locale === "fr" ? "actualites" : locale === "ar" ? "الأخبار" : "news"}/${article.slug}`}><span className="kicker">{article.category || "AGRIPROSPÈRE"}</span><h3>{tr.title}</h3><p>{tr.excerpt || tr.body || ""}</p><small>{article.published_at ? new Date(article.published_at).toLocaleDateString(locale) : ""}</small></Link>; })}</div> : <div className="published-empty">{locale === "fr" ? "Aucune actualité approuvée n’est publiée pour le moment." : locale === "en" ? "There are no approved news articles published yet." : "لا توجد أخبار معتمدة منشورة حتى الآن."}</div>}
  </section>;
}
