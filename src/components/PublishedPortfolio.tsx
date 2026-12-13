import Link from "next/link";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { Locale } from "@/lib/i18n";

const divisionLabels: Record<Locale, Record<string, string>> = {
  en: {
    agribusiness: "AGRIBUSINESS", agriculture: "AGRICULTURE", agro_processing: "AGRO-PROCESSING",
    crop_production: "CROP PRODUCTION", fisheries: "FISHERIES", infrastructure: "INFRASTRUCTURE",
    investment: "INVESTMENT", partnerships: "PARTNERSHIPS", real_estate: "REAL ESTATE", shipping: "SHIPPING & LOGISTICS",
  },
  fr: {
    agribusiness: "AGRO-INDUSTRIE", agriculture: "AGRICULTURE", agro_processing: "TRANSFORMATION AGROALIMENTAIRE",
    crop_production: "PRODUCTION VÉGÉTALE", fisheries: "PÊCHE ET AQUACULTURE", infrastructure: "INFRASTRUCTURES",
    investment: "INVESTISSEMENT", partnerships: "PARTENARIATS", real_estate: "IMMOBILIER", shipping: "TRANSPORT ET LOGISTIQUE",
  },
  ar: {
    agribusiness: "الأعمال الزراعية", agriculture: "الزراعة", agro_processing: "التصنيع الزراعي والغذائي",
    crop_production: "الإنتاج النباتي", fisheries: "مصايد الأسماك والاستزراع المائي", infrastructure: "البنية التحتية",
    investment: "الاستثمار", partnerships: "الشراكات", real_estate: "العقارات", shipping: "الشحن والخدمات اللوجستية",
  },
};


function articleCategoryLabel(category: string | null, locale: Locale) {
  if (!category || locale === "en") return category || "AGRIPROSPÈRE";
  const key = category.toLowerCase().replaceAll("&", "and").replace(/[^a-z]+/g, "_").replace(/^_|_$/g, "");
  const aliases: Record<string, string> = { shipping_logistics: "shipping", shipping_and_logistics: "shipping", agro_processing: "agro_processing", crop_production: "crop_production", real_estate: "real_estate" };
  const normalized = aliases[key] || key;
  return divisionLabels[locale][normalized] || category;
}

export async function PublishedPortfolio({ locale, kind, division, limit, page = 1, basePath }: { locale: Locale; kind: "projects" | "news"; division?: string; limit?: number; page?: number; basePath?: string }) {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) {
    return <div className="published-empty">{locale === "fr" ? "Connectez l’environnement public Supabase pour afficher les contenus approuvés." : locale === "ar" ? "اربط بيئة Supabase العامة لعرض المحتوى المعتمد." : "Connect the public Supabase environment to display approved content."}</div>;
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
    const heading = division ? (divisionLabels[locale][division] || division) : (locale === "fr" ? "Projets de l’entreprise" : locale === "en" ? "Company Projects" : "مشاريع الشركة");
    const projectRoot = basePath || `/${locale}/${locale === "fr" ? "projets" : locale === "ar" ? "المشاريع" : "projects"}`;
    const pageNumbers: (number | "ellipsis-start" | "ellipsis-end")[] = totalPages <= 7
      ? Array.from({ length: totalPages }, (_, i) => i + 1)
      : [1, ...(currentPage > 3 ? ["ellipsis-start" as const] : []), ...Array.from({ length: Math.max(0, Math.min(totalPages - 2, currentPage + 1) - Math.max(2, currentPage - 1) + 1) }, (_, i) => Math.max(2, currentPage - 1) + i), ...(currentPage < totalPages - 2 ? ["ellipsis-end" as const] : []), totalPages];
    return <section className="published-content-section">
      <div className="section-heading"><div><div className="kicker">AGRIPROSPÈRE / {locale === "fr" ? "PORTFOLIO DE L’ENTREPRISE" : locale === "ar" ? "محفظة مشاريع الشركة" : "COMPANY PORTFOLIO"}</div><h2>{heading}</h2><p className="section-intro-copy">{locale === "fr" ? "Chaque fiche présente le contexte, les objectifs et les principaux axes du projet." : locale === "ar" ? "تعرض كل صفحة سياق المشروع وأهدافه ومحاوره الرئيسية." : "Explore each project profile for its context, objectives and key areas of work."}</p></div></div>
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
              <span>{divisionLabels[locale][project.division] || project.division.toUpperCase()}</span>
              {hasVideo ? <span className="published-project-video-label">{locale === "fr" ? "VIDÉO" : locale === "ar" ? "فيديو" : "VIDEO"}</span> : null}
            </div>
            <div className="published-project-copy"><h3>{tr.title}</h3><p>{cardDescription}</p><small>{[project.location, project.country].filter(Boolean).join(" · ")}</small><span className="published-card-cta">{locale === "fr" ? "Lire le projet" : locale === "ar" ? "اقرأ تفاصيل المشروع" : "Read project story"} <span aria-hidden="true">↗</span></span></div>
          </Link>;
        })}</div>
        {!limit && totalPages > 1 ? <nav className="published-pagination" aria-label={locale === "fr" ? "Pagination des projets" : locale === "ar" ? "ترقيم صفحات المشاريع" : "Project pagination"}>
          <div className="published-pagination-summary">
            <strong>{(currentPage - 1) * pageSize + 1}–{Math.min(currentPage * pageSize, count || 0)}</strong>
            <span>{locale === "fr" ? `sur ${count || 0} projets` : locale === "ar" ? `من أصل ${count || 0} مشروع` : `of ${count || 0} projects`}</span>
          </div>
          <div className="published-pagination-controls">
            {currentPage > 1 ? <Link className="published-page-direction" href={currentPage === 2 ? projectRoot : `${projectRoot}?page=${currentPage - 1}`} aria-label={locale === "fr" ? "Page précédente" : locale === "ar" ? "الصفحة السابقة" : "Previous page"}>← <span>{locale === "fr" ? "Précédent" : locale === "ar" ? "السابق" : "Previous"}</span></Link> : <span className="published-page-direction is-disabled">← <span>{locale === "fr" ? "Précédent" : locale === "ar" ? "السابق" : "Previous"}</span></span>}
            <div className="published-pagination-links">{pageNumbers.map((item) => item === "ellipsis-start" || item === "ellipsis-end" ? <span className="published-page-ellipsis" key={item}>…</span> : <Link key={item} href={item === 1 ? projectRoot : `${projectRoot}?page=${item}`} aria-current={item === currentPage ? "page" : undefined} className={item === currentPage ? "is-active" : ""}>{item}</Link>)}</div>
            {currentPage < totalPages ? <Link className="published-page-direction" href={`${projectRoot}?page=${currentPage + 1}`}><span>{locale === "fr" ? "Suivant" : locale === "ar" ? "التالي" : "Next"}</span> →</Link> : <span className="published-page-direction is-disabled"><span>{locale === "fr" ? "Suivant" : locale === "ar" ? "التالي" : "Next"}</span> →</span>}
          </div>
        </nav> : null}
      </> : <div className="published-empty">{locale === "fr" ? "Aucun projet de l’entreprise n’est publié pour le moment." : locale === "en" ? "Company projects will appear here when published from the admin workspace." : "ستظهر مشاريع الشركة هنا عند نشرها من لوحة الإدارة."}</div>}
    </section>;
  }
  const { data, error } = await supabase.from("articles").select("id,slug,category,featured_image_path,published_at,article_translations!inner(title,excerpt,body,locale)").eq("status", "published").eq("article_translations.locale", locale).order("published_at", { ascending: false });
  if (error) throw new Error(error.message);
  return <section className="published-content-section"><div className="section-heading"><div><div className="kicker">AGRIPROSPÈRE / {locale === "fr" ? "ACTUALITÉS" : locale === "ar" ? "غرفة الأخبار" : "NEWSROOM"}</div><h2>{locale === "fr" ? "Actualités publiées" : locale === "en" ? "Latest updates" : "آخر الأخبار"}</h2></div></div>
    {data?.length ? <div className="published-article-grid">{data.map((article) => { const tr = article.article_translations[0]; return <Link className="published-article-card" key={article.id} href={`/${locale}/${locale === "fr" ? "actualites" : locale === "ar" ? "الأخبار" : "news"}/${article.slug}`}>{article.featured_image_path ? <div className="published-article-image" role="img" aria-label={tr.title} style={{ backgroundImage: `url("${article.featured_image_path}")` }} /> : null}<div className="published-article-card-copy"><span className="kicker">{articleCategoryLabel(article.category, locale)}</span><h3>{tr.title}</h3><p>{tr.excerpt || tr.body || ""}</p><small>{article.published_at ? new Date(article.published_at).toLocaleDateString(locale) : ""}</small></div></Link>; })}</div> : <div className="published-empty">{locale === "fr" ? "Aucune actualité approuvée n’est publiée pour le moment." : locale === "en" ? "There are no approved news articles published yet." : "لا توجد أخبار معتمدة منشورة حتى الآن."}</div>}
  </section>;
}
