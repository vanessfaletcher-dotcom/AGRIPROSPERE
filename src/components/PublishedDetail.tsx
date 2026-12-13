import Link from "next/link";
import { notFound } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { Locale } from "@/lib/i18n";

type Translation = { title: string; summary?: string | null; description?: string | null; objectives?: string | null; activities?: string | null; excerpt?: string | null; body?: string | null; };
const relatedProjectByArticle: Record<string, { slug: string; title: string }> = {
  "cassava-grower-support-and-commercialisation": { slug: "cassava-commercialisation-and-grower-support-programme", title: "Cassava Commercialisation and Grower Support Programme" },
  "agroforestry-resilient-farm-landscapes": { slug: "agroforestry-and-sustainable-farm-landscape-programme", title: "Agroforestry and Sustainable Farm Landscape Programme" },
  "family-farm-enterprise-network-market-access": { slug: "family-farm-enterprise-network", title: "Family Farm Enterprise Network" },
  "poultry-aquaculture-integrated-protein-supply": { slug: "poultry-aquaculture-congo", title: "Poultry and Aquaculture Development" },
  "cassava-flour-processing-local-value-addition": { slug: "cassava-flour-processing-facility", title: "Cassava Flour Processing Facility" },
  "cassava-starch-industrial-applications": { slug: "cassava-starch-production-unit", title: "Cassava Starch Production Unit" },
  "kindamba-food-crops-production-planning": { slug: "kindamba-food-crops", title: "Kindamba Food Crops Development" },
  "cassava-production-basin-coordinated-farming": { slug: "cassava-production-basin", title: "Cassava Production Basin" },
  "aquaculture-water-quality-farm-advisory": { slug: "aquaculture-water-quality-and-farm-advisory-service", title: "Aquaculture Water Quality and Farm Advisory Service" },
  "artisanal-fisheries-safety-and-post-harvest": { slug: "artisanal-fisheries-equipment-and-safety-programme", title: "Artisanal Fisheries Equipment and Safety Programme" },
  "agricultural-logistics-hub-connecting-markets": { slug: "agricultural-logistics-and-inland-transport-hub", title: "Agricultural Logistics and Inland Transport Hub" },
  "agro-industrial-utility-corridor-enabling-investment": { slug: "agro-industrial-utility-and-service-corridor", title: "Agro-Industrial Utility and Service Corridor" },
  "protected-agricultural-zone-investment-readiness": { slug: "protected-agricultural-zone-investment", title: "Protected Agricultural Zone Investment" },
  "oyo-agro-industrial-zone-investment-framework": { slug: "oyo-agro-industrial-zone", title: "Oyo Agro-Industrial Zone" },
  "smallholder-farmer-partnerships-shared-value": { slug: "smallholder-farmer-partnership-network", title: "Smallholder Farmer Partnership Network" },
  "cassava-research-extension-partnership-innovation": { slug: "cassava-research-and-extension-partnership", title: "Cassava Research and Extension Partnership" },
  "kintele-mixed-use-development-place-making": { slug: "kintele-mixed-use-development", title: "Kintélé Mixed-Use Development" },
  "brazzaville-affordable-housing-liveable-communities": { slug: "brazzaville-affordable-housing-estate", title: "Brazzaville Affordable Housing Estate" },
  "inland-waterways-freight-trade-connectivity": { slug: "central-africa-waterways", title: "River Corridors and Inland Waterway Transport" },
  "pointe-noire-port-terminal-trade-efficiency": { slug: "pointe-noire-container-terminal", title: "Pointe-Noire Container Terminal Expansion" },
};

const divisionLabels: Record<Locale, Record<string, string>> = {
  en: { agribusiness: "AGRIBUSINESS", agriculture: "AGRICULTURE", agro_processing: "AGRO-PROCESSING", crop_production: "CROP PRODUCTION", fisheries: "FISHERIES", infrastructure: "INFRASTRUCTURE", investment: "INVESTMENT", partnerships: "PARTNERSHIPS", real_estate: "REAL ESTATE", shipping: "SHIPPING & LOGISTICS" },
  fr: { agribusiness: "AGRO-INDUSTRIE", agriculture: "AGRICULTURE", agro_processing: "TRANSFORMATION AGROALIMENTAIRE", crop_production: "PRODUCTION VÉGÉTALE", fisheries: "PÊCHE ET AQUACULTURE", infrastructure: "INFRASTRUCTURES", investment: "INVESTISSEMENT", partnerships: "PARTENARIATS", real_estate: "IMMOBILIER", shipping: "TRANSPORT ET LOGISTIQUE" },
  ar: { agribusiness: "الأعمال الزراعية", agriculture: "الزراعة", agro_processing: "التصنيع الزراعي والغذائي", crop_production: "الإنتاج النباتي", fisheries: "مصايد الأسماك والاستزراع المائي", infrastructure: "البنية التحتية", investment: "الاستثمار", partnerships: "الشراكات", real_estate: "العقارات", shipping: "الشحن والخدمات اللوجستية" },
};
function renderStructuredText(raw: string, key: string, forceList = false) {
  const lines = raw.split(String.fromCharCode(10)).map((line) => line.replaceAll(String.fromCharCode(13), "").trim()).filter(Boolean);
  if (forceList && lines.length === 1) {
    const items = lines[0].split(key === "activities" ? ";" : ",").map((item) => item.trim().replace(/[.;,]$/, "")).filter(Boolean);
    if (items.length > 1) return <ul>{items.map((item, index) => <li key={key + "-forced-" + index}>{item}</li>)}</ul>;
  }
  const blocks: Array<{ type: "paragraph" | "list"; value: string[] }> = [];
  for (const line of lines) {
    const numbered = line.length > 2 && line[0] >= "0" && line[0] <= "9" && (line[1] === "." || line[1] === ")");
    const bullet = line.startsWith("- ") || line.startsWith("* ") || line.startsWith("• ") || numbered;
    const value = bullet ? line.slice(numbered ? 3 : 2).trim() : line;
    if (bullet) {
      const last = blocks[blocks.length - 1];
      if (last?.type === "list") last.value.push(value);
      else blocks.push({ type: "list", value: [value] });
    } else blocks.push({ type: "paragraph", value: [value] });
  }
  return blocks.map((block, index) => block.type === "list"
    ? <ul key={key + "-list-" + index}>{block.value.map((item, itemIndex) => <li key={itemIndex}>{item}</li>)}</ul>
    : <p key={key + "-paragraph-" + index}>{block.value[0]}</p>);
}
function videoEmbedUrl(raw: string) {
  try {
    const url = new URL(raw);
    const host = url.hostname.toLowerCase().replace(/^www\./, "");
    const segments = url.pathname.split("/").filter(Boolean);
    if (host === "youtu.be") {
      const id = segments[0];
      return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
    }
    if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
      const id = url.searchParams.get("v") || (["embed", "shorts", "live"].includes(segments[0]) ? segments[1] : null);
      return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
    }
    if (host === "vimeo.com" || host.endsWith(".vimeo.com")) {
      const id = segments[segments.length - 1];
      return id && id.length > 0 && Number.isInteger(Number(id)) ? `https://player.vimeo.com/video/${id}` : null;
    }
  } catch {
    return null;
  }
  return null;
}
function dateLabel(value: string | null, locale: Locale) {
  return value ? new Date(value + "T00:00:00").toLocaleDateString(locale, { year: "numeric", month: "long", day: "numeric" }) : null;
}

export async function PublishedDetail({ locale, slug, kind }: { locale: Locale; slug: string; kind: "projects" | "news" }) {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) notFound();
  const supabase = await createSupabaseServerClient();
  const isProject = kind === "projects";
  const collection = isProject ? (locale === "fr" ? "projets" : locale === "ar" ? "المشاريع" : "projects") : (locale === "fr" ? "actualites" : locale === "ar" ? "الأخبار" : "news");
  const backLabel = isProject ? (locale === "fr" ? "Tous les projets" : locale === "ar" ? "كل المشاريع" : "All company projects") : (locale === "fr" ? "Toutes les actualités" : locale === "ar" ? "كل الأخبار" : "All news");

  if (isProject) {
    const { data, error } = await supabase.from("projects")
      .select("id,slug,division,country,location,featured_image_path,project_video_url,project_video_path,project_start_date,project_completion_date,project_translations!inner(title,summary,description,objectives,activities,locale)")
      .eq("project_type", "company").eq("slug", slug).eq("status", "published")
      .eq("project_translations.locale", locale).maybeSingle();
    if (error || !data) notFound();
    const translation = Array.isArray(data.project_translations) ? data.project_translations[0] : data.project_translations;
    if (!translation) notFound();
    const tr = translation as Translation;
    const videoSource = data.project_video_url || data.project_video_path;
    const startDate = dateLabel(data.project_start_date, locale);
    const completionDate = dateLabel(data.project_completion_date, locale);
    const labels = locale === "fr"
      ? { overview: "Présentation du projet", objectives: "Objectifs du projet", activities: "Principales activités", timeline: "Calendrier du projet", start: "Début / attribution", finish: "Achèvement", location: "Localisation", video: "Vidéo du projet" }
      : locale === "ar"
      ? { overview: "نبذة عن المشروع", objectives: "أهداف المشروع", activities: "الأنشطة الرئيسية", timeline: "الجدول الزمني للمشروع", start: "تاريخ البدء / الإسناد", finish: "تاريخ الإنجاز", location: "الموقع", video: "فيديو المشروع" }
      : { overview: "Project overview", objectives: "Project objectives", activities: "Key activities and scope", timeline: "Project timeline", start: "Start / award date", finish: "Completion date", location: "Project location", video: "Project video" };

    return <main className="published-detail"><div className="container">
      <Link className="text-link" href={`/${locale}/${collection}`}>← {backLabel}</Link>
      <header className="published-detail-heading"><span className="kicker">{divisionLabels[locale][data.division] || data.division.toUpperCase()}{" · "}{data.location || data.country || "AFRICA"}</span><h1>{tr.title}</h1>{tr.summary ? <p>{tr.summary}</p> : null}</header>
      {data.featured_image_path ? <div className="published-detail-image" role="img" aria-label={tr.title} style={{ backgroundImage: `url("${data.featured_image_path}")` }} /> : null}
      {videoSource ? <section className="published-detail-video"><h2>{labels.video}</h2><p className="published-detail-video-intro">{locale === "fr" ? "Découvrez les images et les étapes clés associées à ce projet. Lancez la lecture directement ci-dessous." : locale === "ar" ? "شاهد لقطات ومراحل هذا المشروع. ابدأ التشغيل مباشرة أدناه." : "Explore footage and key moments associated with this project. Press play below to watch it here."}</p>{videoEmbedUrl(videoSource) ? <div className="published-detail-video-frame"><iframe src={videoEmbedUrl(videoSource)!} title={`${tr.title} — ${labels.video}`} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div> : <video controls playsInline preload="metadata" src={videoSource}>{locale === "fr" ? "Votre navigateur ne prend pas en charge la lecture vidéo intégrée." : locale === "ar" ? "متصفحك لا يدعم تشغيل الفيديو المضمن." : "Your browser does not support embedded video."}</video>}</section> : null}
      <article className="published-detail-body">
        {tr.description ? <section><h2>{labels.overview}</h2>{renderStructuredText(tr.description, "description")}</section> : null}
        {tr.objectives ? <section><h2>{labels.objectives}</h2>{renderStructuredText(tr.objectives, "objectives", true)}</section> : null}
        {tr.activities ? <section><h2>{labels.activities}</h2>{renderStructuredText(tr.activities, "activities", true)}</section> : null}
        {(startDate || completionDate || data.location || data.country) ? <section className="published-project-facts"><h2>{labels.timeline}</h2><dl>
          {startDate ? <div><dt>{labels.start}</dt><dd>{startDate}</dd></div> : null}
          {completionDate ? <div><dt>{labels.finish}</dt><dd>{completionDate}</dd></div> : null}
          {data.location || data.country ? <div><dt>{labels.location}</dt><dd>{[data.location, data.country].filter(Boolean).join(", ")}</dd></div> : null}
        </dl></section> : null}
      </article>
    </div></main>;
  }

  const { data, error } = await supabase.from("articles").select("id,slug,category,featured_image_path,published_at,article_translations!inner(title,excerpt,body,locale)").eq("slug", slug).eq("status", "published").eq("article_translations.locale", locale).maybeSingle();
  if (error || !data) notFound();
  const translation = Array.isArray(data.article_translations) ? data.article_translations[0] : data.article_translations;
  if (!translation) notFound();
  const articleBody = ((translation as Translation).body || "").replace(/\\+n/g, "\n");
  const paragraphs = articleBody.split(/\n\s*\n/).map((paragraph) => paragraph.trim()).filter(Boolean);
  const readingMinutes = Math.max(1, Math.ceil(articleBody.trim().split(/\s+/).length / 200));
  const publishedDate = data.published_at ? new Date(data.published_at).toLocaleDateString(locale, { year: "numeric", month: "long", day: "numeric" }) : "";
  return <main className="published-detail"><div className="container"><Link className="text-link" href={`/${locale}/${collection}`}>← {backLabel}</Link><header className="published-detail-heading"><span className="kicker">{(locale === "fr" ? "ACTUALITÉ" : locale === "ar" ? "خبر" : data.category || "AGRIPROSPÈRE")}{data.published_at ? ` · ${new Date(data.published_at).toLocaleDateString(locale)}` : ""}</span><h1>{translation.title}</h1>{translation.excerpt ? <p>{translation.excerpt}</p> : null}<div className="article-reading-meta"><span>{locale === "fr" ? `${readingMinutes} min de lecture` : locale === "ar" ? `${readingMinutes} دقائق للقراءة` : `${readingMinutes} min read`}</span>{publishedDate ? <span>{publishedDate}</span> : null}</div></header>{data.featured_image_path ? <div className="published-detail-image" role="img" aria-label={translation.title} style={{ backgroundImage: `url("${data.featured_image_path}")` }} /> : null}<article className="published-detail-body">{paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</article>{relatedProjectByArticle[slug] ? <aside className="article-related-project"><span className="kicker">{locale === "fr" ? "PROJET ASSOCIÉ" : locale === "ar" ? "المشروع المرتبط" : "RELATED COMPANY PROJECT"}</span><h2>{locale === "fr" ? "Explorer le projet" : locale === "ar" ? "استكشف المشروع" : "Explore the project"}</h2><p>{relatedProjectByArticle[slug].title}</p><Link className="text-link" href={`/${locale}/${collection === "actualites" || collection === "الأخبار" ? (locale === "fr" ? "projets" : locale === "ar" ? "المشاريع" : "projects") : "projects"}/${relatedProjectByArticle[slug].slug}`}>{locale === "fr" ? "Voir le projet" : locale === "ar" ? "عرض المشروع" : "View company project"} →</Link></aside> : null}</div></main>;
}
