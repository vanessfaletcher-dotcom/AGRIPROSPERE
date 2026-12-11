import Link from "next/link";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { Locale } from "@/lib/i18n";

const divisionLabels: Record<string, string> = {
  agribusiness: "AGRIBUSINESS", agriculture: "AGRICULTURE", agro_processing: "AGRO-PROCESSING",
  crop_production: "CROP PRODUCTION", fisheries: "FISHERIES", infrastructure: "INFRASTRUCTURE",
  investment: "INVESTMENT", partnerships: "PARTNERSHIPS", real_estate: "REAL ESTATE", shipping: "SHIPPING & LOGISTICS",
};

export async function PublishedPortfolio({ locale, kind, division, limit, page = 1 }: { locale: Locale; kind: "projects" | "news"; division?: string; limit?: number; page?: number }) {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) {
    return <div className="published-empty">Connect the public Supabase environment to display approved content.</div>;
  }
  const supabase = await createSupabaseServerClient();
  if (kind === "projects") {
    const pageSize = limit || 10;
    const currentPage = limit ? 1 : Math.max(1, page);
    let query = supabase.from("projects")
      .select("id,slug,division,country,location,featured_image_path,project_video_url,project_video_path,project_translations!inner(title,summary,description,locale)", { count: "exact" })
      .eq("project_type", "company").eq("status", "published")
      .eq("project_translations.locale", locale).order("sort_order").order("id");
    if (division) query = query.eq("division", division);
    query = query.range((currentPage - 1) * pageSize, currentPage * pageSize - 1);
    const { data, error, count } = await query;
    if (error) throw new Error(error.message);
    const totalPages = Math.max(1, Math.ceil((count || 0) / pageSize));
    const heading = division ? (divisionLabels[division] || division) : (locale === "fr" ? "Projets de l’entreprise" : locale === "en" ? "Company Projects" : "مشاريع الشركة");
    const projectRoot = `/${locale}/${locale === "fr" ? "projets" : locale === "ar" ? "المشاريع" : "projects"}`;
    return <section className="published-content-section">
      <div className="section-heading"><div><div className="kicker">AGRIPROSPÈRE / COMPANY PORTFOLIO</div><h2>{heading}</h2><p className="section-intro-copy">{locale === "fr" ? "Chaque fiche présente le contexte, les objectifs et les principaux axes du projet." : locale === "ar" ? "تعرض كل صفحة سياق المشروع وأهدافه ومحاوره الرئيسية." : "Explore each project profile for its context, objectives and key areas of work."}</p></div></div>
      {data?.length ? <>
        <div className="published-project-grid">{data.map((project, index) => {
          const tr = project.project_translations[0];
          const hasVideo = Boolean(project.project_video_url || project.project_video_path);
          const detail = (tr.description || tr.summary || "").trim();
          const cardDescription = detail.length > 250 ? detail.slice(0, 247).replace(/\\s+\\S*$/, "") + "…" : detail;
          const showcaseNumber = String(Math.floor(((currentPage - 1) * pageSize + index) / 10) + 1).padStart(2, "0");
          return <Link className="published-project-card" key={project.id} href={`/${locale}/${locale === "fr" ? "projets" : locale === "ar" ? "المشاريع" : "projects"}/${project.slug}`}>
            <div className="published-project-image" role="img" aria-label={tr.title} style={project.featured_image_path ? { backgroundImage: 'url("' + project.featured_image_path + '")' } : undefined}>
              <span className="published-showcase-number">{locale === "fr" ? "SÉRIE" : locale === "ar" ? "المجموعة" : "SHOWCASE"} {showcaseNumber}</span>
              <span>{divisionLabels[project.division] || project.division.toUpperCase()}</span>
              {hasVideo ? <span className="published-project-video-label">VIDEO</span> : null}
            </div>
            <div className="published-project-copy"><h3>{tr.title}</h3><p>{cardDescription}</p><small>{[project.location, project.country].filter(Boolean).join(" · ")}</small><span className="published-card-cta">{locale === "fr" ? "Lire le projet" : locale === "ar" ? "اقرأ تفاصيل المشروع" : "Read project story"} <span aria-hidden="true">↗</span></span></div>
          </Link>;
        })}</div>
        {!limit && totalPages > 1 ? <nav className="published-pagination" aria-label={locale === "fr" ? "Pagination des projets" : locale === "ar" ? "ترقيم صفحات المشاريع" : "Project pages"}>
          <span>{locale === "fr" ? `Page ${currentPage} sur ${totalPages}` : locale === "ar" ? `الصفحة ${currentPage} من ${totalPages}` : `Page ${currentPage} of ${totalPages}`}</span>
          <div className="published-pagination-links">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => <Link key={number} href={number === 1 ? projectRoot : `${projectRoot}?page=${number}`} aria-current={number === currentPage ? "page" : undefined} className={number === currentPage ? "is-active" : ""}>{number}</Link>)}
          </div>
          {currentPage < totalPages ? <Link className="published-pagination-next" href={`${projectRoot}?page=${currentPage + 1}`}>{locale === "fr" ? "Suivant" : locale === "ar" ? "التالي" : "Next"} →</Link> : null}
        </nav> : null}
      </> : <div className="published-empty">{locale === "fr" ? "Aucun projet de l’entreprise n’est publié pour le moment." : locale === "en" ? "Company projects will appear here when published from the admin workspace." : "ستظهر مشاريع الشركة هنا عند نشرها من لوحة الإدارة."}</div>}
    </section>;
  }
  const { data, error } = await supabase.from("articles").select("id,slug,category,published_at,article_translations!inner(title,excerpt,body,locale)").eq("status", "published").eq("article_translations.locale", locale).order("published_at", { ascending: false });
  if (error) throw new Error(error.message);
  return <section className="published-content-section"><div className="section-heading"><div><div className="kicker">AGRIPROSPÈRE / NEWSROOM</div><h2>{locale === "fr" ? "Actualités publiées" : locale === "en" ? "Latest updates" : "آخر الأخبار"}</h2></div></div>
    {data?.length ? <div className="published-article-grid">{data.map((article) => { const tr = article.article_translations[0]; return <Link className="published-article-card" key={article.id} href={`/${locale}/${locale === "fr" ? "actualites" : locale === "ar" ? "الأخبار" : "news"}/${article.slug}`}><span className="kicker">{article.category || "AGRIPROSPÈRE"}</span><h3>{tr.title}</h3><p>{tr.excerpt || tr.body || ""}</p><small>{article.published_at ? new Date(article.published_at).toLocaleDateString(locale) : ""}</small></Link>; })}</div> : <div className="published-empty">{locale === "fr" ? "Aucune actualité approuvée n’est publiée pour le moment." : locale === "en" ? "There are no approved news articles published yet." : "لا توجد أخبار معتمدة منشورة حتى الآن."}</div>}
  </section>;
}
