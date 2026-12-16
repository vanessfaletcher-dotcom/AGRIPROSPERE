import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { InquiryForm } from "@/components/InquiryForm";
import { PublishedPortfolio } from "@/components/PublishedPortfolio";
import { FeaturedCompanyVideos } from "@/components/FeaturedCompanyVideos";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ClientReviewsSection } from "@/components/ClientReviewsSection";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { dictionaries, isLocale, type Locale } from "@/lib/i18n";

const pageTitles: Record<Locale, Record<string, string>> = {
  fr: { "a-propos":"À propos", agriculture:"Agriculture", immobilier:"Immobilier", projets:"Nos projets", investissement:"Investissement", partenariats:"Partenariats", actualites:"Actualités", contact:"Contact" },
  en: { about:"About", agriculture:"Agriculture", "real-estate":"Real estate", projects:"Company Projects", investment:"Investment", partnerships:"Partnerships", news:"News", contact:"Contact" },
  ar: { "من-نحن":"من نحن", الزراعة:"الزراعة", العقارات:"العقارات", المشاريع:"مشاريع الشركة", الاستثمار:"الاستثمار", الشراكات:"الشراكات", الأخبار:"الأخبار", "اتصل-بنا":"اتصل بنا" },
};

const categorySlugs = ["agribusiness","agriculture","agro_processing","crop_production","fisheries","infrastructure","investment","partnerships","real_estate","shipping"];

const sectorPageDivisions: Record<string, string[]> = {
  agriculture: ["agriculture", "crop_production", "agribusiness", "agro_processing"],
  "real-estate": ["real_estate"],
  investment: ["investment"],
  partnerships: ["partnerships"],
};

const descriptions: Record<Locale, Record<string, string>> = {
  fr: {
    "a-propos":"Découvrez AGRIPROSPÈRE, entreprise multisectorielle établie en 2015 et basée à Kintélé, Brazzaville, en République du Congo. Ses domaines comprennent l’agriculture, la production, la logistique, l’immobilier, l’investissement et les partenariats.",
    agriculture:"Production agricole, pratiques durables et développement des chaînes de valeur.",
    immobilier:"Développement résidentiel, commercial et projets immobiliers mixtes.",
    projets:"Découvrez le portefeuille de projets de l’entreprise, organisé par secteur d’activité.",
    investissement:"Identifier et structurer des opportunités avec une approche rigoureuse et durable.",
    partenariats:"Collaborer sur des initiatives agricoles, immobilières, institutionnelles et internationales.",
    actualites:"Informations d’entreprise, analyses et communiqués.",
    contact:"Contactez notre équipe pour vos demandes agricoles, immobilières et partenariales.",
  },
  en: {
    about:"Discover AGRIPROSPÈRE, a multi-sector company established in 2015 and based in Kintélé, Brazzaville, Republic of the Congo. Its areas include agriculture, production, logistics, real estate, investment and partnerships.",
    agriculture:"Crop production, sustainable farming practices and stronger agricultural value chains.",
    "real-estate":"Residential, commercial and mixed-use property development.",
    projects:"Explore the Company Projects portfolio, organised by business category.",
    investment:"Identifying and structuring opportunities with a rigorous, long-term approach.",
    partnerships:"Collaborate on agricultural, real-estate, institutional and international initiatives.",
    news:"Company updates, analysis and announcements.",
    contact:"Contact our team for agricultural, real-estate and partnership enquiries.",
  },
  ar: {
    "من-نحن":"اكتشفوا AGRIPROSPÈRE، شركة متعددة القطاعات تأسست عام 2015 ويقع مقرها في كينتيلي، برازافيل، جمهورية الكونغو. تشمل مجالاتها الزراعة والإنتاج والخدمات اللوجستية والعقارات والاستثمار والشراكات.",
    الزراعة:"الإنتاج الزراعي والممارسات المستدامة وتعزيز سلاسل القيمة.",
    العقارات:"تطوير العقارات السكنية والتجارية ومتعددة الاستخدامات.",
    المشاريع:"استكشف محفظة مشاريع الشركة المصنفة حسب مجال العمل.",
    الاستثمار:"تحديد الفرص وهيكلتها بمنهج دقيق وطويل الأجل.",
    الشراكات:"التعاون في المبادرات الزراعية والعقارية والمؤسسية والدولية.",
    الأخبار:"مستجدات الشركة والتحليلات والإعلانات.",
    "اتصل-بنا":"تواصل مع فريقنا للاستفسارات الزراعية والعقارية والشراكات.",
  },
};


const projectCollections: Record<Locale, string> = {
  fr: "projets",
  en: "projects",
  ar: "المشاريع",
};

const categorySeo: Record<string, Record<Locale, { title: string; description: string }>> = {
  agribusiness: {
    fr: { title: "Agrobusiness", description: "Projets d’agrobusiness, services agricoles, équipements et développement des entreprises de la filière en République du Congo." },
    en: { title: "Agribusiness", description: "AGRIPROSPÈRE agribusiness projects, agricultural services, equipment and enterprise development in the Republic of the Congo." },
    ar: { title: "الأعمال الزراعية", description: "مشاريع الأعمال الزراعية والخدمات والمعدات وتطوير المؤسسات الزراعية لدى AGRIPROSPÈRE." },
  },
  agriculture: {
    fr: { title: "Agriculture", description: "Projets agricoles, développement des cultures et chaînes de valeur durables d’AGRIPROSPÈRE." },
    en: { title: "Agriculture", description: "AGRIPROSPÈRE agriculture projects, crop development and sustainable agricultural value chains." },
    ar: { title: "الزراعة", description: "مشاريع AGRIPROSPÈRE الزراعية وتطوير المحاصيل وسلاسل القيمة الزراعية المستدامة." },
  },
  agro_processing: {
    fr: { title: "Transformation agroalimentaire", description: "Projets de transformation agroalimentaire, conservation, conditionnement et valorisation des récoltes." },
    en: { title: "Agro-processing", description: "AGRIPROSPÈRE agro-processing projects, food preservation, packaging and adding value to agricultural harvests." },
    ar: { title: "التصنيع الزراعي والغذائي", description: "مشاريع التصنيع الغذائي والحفظ والتعبئة وإضافة القيمة للمحاصيل الزراعية." },
  },
  crop_production: {
    fr: { title: "Production végétale", description: "Projets de production végétale, cultures vivrières et développement des filières agricoles." },
    en: { title: "Crop production", description: "AGRIPROSPÈRE crop production projects, food crops and agricultural value-chain development." },
    ar: { title: "الإنتاج النباتي", description: "مشاريع إنتاج المحاصيل الغذائية وتطوير سلاسل القيمة الزراعية." },
  },
  fisheries: {
    fr: { title: "Pêche et aquaculture", description: "Projets de pêche, pisciculture, aquaculture et développement des filières de produits aquatiques." },
    en: { title: "Fisheries and aquaculture", description: "AGRIPROSPÈRE fisheries, fish-farming and aquaculture projects and aquatic-food value chains." },
    ar: { title: "مصايد الأسماك والاستزراع المائي", description: "مشاريع صيد الأسماك وتربية الأحياء المائية وتطوير سلاسل المنتجات المائية." },
  },
  infrastructure: {
    fr: { title: "Infrastructures", description: "Projets d’infrastructures rurales, accès, eau, énergie et équipements collectifs." },
    en: { title: "Infrastructure", description: "AGRIPROSPÈRE infrastructure projects covering rural access, water, energy and shared facilities." },
    ar: { title: "البنية التحتية", description: "مشاريع البنية التحتية والطرق الريفية والمياه والطاقة والمرافق المشتركة." },
  },
  investment: {
    fr: { title: "Investissement", description: "Projets et opportunités d’investissement structurés autour de la création de valeur à long terme." },
    en: { title: "Investment", description: "AGRIPROSPÈRE investment projects and opportunities focused on disciplined, long-term value creation." },
    ar: { title: "الاستثمار", description: "مشاريع وفرص استثمارية تركز على خلق قيمة مستدامة وطويلة الأجل." },
  },
  partnerships: {
    fr: { title: "Partenariats stratégiques", description: "Initiatives et projets de partenariat avec des acteurs publics, privés et institutionnels." },
    en: { title: "Strategic partnerships", description: "AGRIPROSPÈRE partnership initiatives with public, private and institutional organisations." },
    ar: { title: "الشراكات الاستراتيجية", description: "مبادرات ومشاريع شراكة مع الجهات العامة والخاصة والمؤسسات." },
  },
  real_estate: {
    fr: { title: "Immobilier", description: "Projets immobiliers résidentiels, commerciaux et d’infrastructures connexes." },
    en: { title: "Real estate", description: "AGRIPROSPÈRE residential, commercial and mixed-use real-estate projects." },
    ar: { title: "العقارات", description: "مشاريع AGRIPROSPÈRE العقارية السكنية والتجارية ومتعددة الاستخدامات." },
  },
  shipping: {
    fr: { title: "Transport maritime et logistique", description: "Projets de transport, fret, stockage et logistique reliant les marchés régionaux et internationaux." },
    en: { title: "Shipping and logistics", description: "AGRIPROSPÈRE shipping, freight, storage and logistics projects serving regional and international markets." },
    ar: { title: "الشحن والخدمات اللوجستية", description: "مشاريع الشحن والنقل والتخزين والخدمات اللوجستية للأسواق الإقليمية والدولية." },
  },
};

function getGenericAlternates(locale: Locale, slug: string[], page: number) {
  const languages: Record<string, string> = {};
  const makeUrl = (language: Locale, route: string[]) => {
    const suffix = route.map((part) => encodeURIComponent(part)).join("/");
    return `/${language}/${suffix}${page > 1 ? `?page=${page}` : ""}`;
  };
  if (slug.length === 1 && slug[0] === "productions") {
    for (const language of ["fr", "en", "ar"] as const) languages[language] = makeUrl(language, ["productions"]);
  } else if (slug.length === 1) {
    const currentSlugs = dictionaries[locale].slugs as readonly string[];
    const index = currentSlugs.indexOf(slug[0]);
    if (index >= 0) {
      for (const language of ["fr", "en", "ar"] as const) {
        languages[language] = dictionaries[language].slugs[index]
          ? makeUrl(language, [dictionaries[language].slugs[index]])
          : `/${language}/`;
      }
    }
  } else if (slug.length === 2 && slug[0] === projectCollections[locale]) {
    for (const language of ["fr", "en", "ar"] as const) {
      languages[language] = makeUrl(language, [projectCollections[language], slug[1]]);
    }
  }
  if (languages.en) languages["x-default"] = languages.en;
  return Object.keys(languages).length ? languages : undefined;
}

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; slug: string[] }>;
  searchParams?: Promise<{ page?: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) return { title: "AGRIPROSPÈRE" };
  const locale = rawLocale;
  const query = searchParams ? await searchParams : {};
  const requestedPage = Number.parseInt(query.page || "1", 10);
  const page = Number.isFinite(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const key = slug.join("/");
  const projectDetail = slug.length === 2 && slug[0] === projectCollections[locale];
  const newsCollectionForLocale = locale === "fr" ? "actualites" : locale === "ar" ? "الأخبار" : "news";
  const articleDetail = slug.length === 2 && slug[0] === newsCollectionForLocale;
  if (projectDetail || articleDetail) {
    const supabase = await createSupabaseServerClient();
    if (projectDetail) {
      const { data } = await supabase.from("projects")
        .select("slug,division,country,location,featured_image_path,project_video_url,project_video_path,project_translations!inner(title,summary,description,locale)")
        .eq("project_type", "company").eq("status", "published")
        .eq("slug", slug[1]).eq("project_translations.locale", locale).maybeSingle();
      const tr = data?.project_translations?.[0];
      if (tr) {
        const languages = Object.fromEntries((["fr","en","ar"] as const).map((language) => [language, `/${language}/${projectCollections[language]}/${encodeURIComponent(slug[1])}`]));
        const canonical = `/${locale}/${slug.map(encodeURIComponent).join("/")}`;
        return { title: tr.title, description: (tr.summary || tr.description || "").slice(0,160), alternates: { canonical, languages: { ...languages, "x-default": languages.en } }, openGraph: { type: "article", siteName: "AGRIPROSPÈRE", title: tr.title, description: (tr.summary || tr.description || "").slice(0,160), url: canonical, images: data.featured_image_path ? [data.featured_image_path] : undefined }, twitter: { card: "summary_large_image", title: tr.title, description: (tr.summary || tr.description || "").slice(0,160) } };
      }
    }
    if (articleDetail) {
      const { data } = await supabase.from("articles")
        .select("slug,category,featured_image_path,published_at,article_translations!inner(title,excerpt,body,locale)")
        .eq("status", "published").eq("slug", slug[1])
        .eq("article_translations.locale", locale).maybeSingle();
      const tr = data?.article_translations?.[0];
      if (tr) {
        const sections: Record<Locale,string> = { fr:"actualites", en:"news", ar:"الأخبار" };
        const languages = Object.fromEntries((["fr","en","ar"] as const).map((language) => [language, `/${language}/${sections[language]}/${encodeURIComponent(slug[1])}`]));
        const canonical = `/${locale}/${slug.map(encodeURIComponent).join("/")}`;
        return { title: tr.title, description: (tr.excerpt || tr.body || "").slice(0,160), alternates: { canonical, languages: { ...languages, "x-default": languages.en } }, openGraph: { type: "article", siteName: "AGRIPROSPÈRE", title: tr.title, description: (tr.excerpt || tr.body || "").slice(0,160), url: canonical, images: data.featured_image_path ? [data.featured_image_path] : undefined, publishedTime: data.published_at || undefined }, twitter: { card: "summary_large_image", title: tr.title, description: (tr.excerpt || tr.body || "").slice(0,160) } };
      }
    }
    return { title: "Content not found | AGRIPROSPÈRE", robots: { index: false, follow: true } };
  }
  const category = slug.length === 2 && slug[0] === projectCollections[locale]
    ? categorySeo[slug[1]]?.[locale]
    : undefined;
  const title = category?.title || pageTitles[locale][key];
  const description = category?.description || descriptions[locale][key];
  if (!title || !description) return { title: "AGRIPROSPÈRE" };
  const route = slug.map((part) => encodeURIComponent(part)).join("/");
  const canonical = `/${locale}/${route}${page > 1 ? `?page=${page}` : ""}`;
  const languages = getGenericAlternates(locale, slug, page);
  return {
    title,
    description: description.slice(0, 160),
    alternates: {
      canonical,
      ...(languages ? { languages } : {}),
    },
    openGraph: {
      type: "website",
      siteName: "AGRIPROSPÈRE",
      title: `${title} | AGRIPROSPÈRE`,
      description: description.slice(0, 160),
      url: canonical,
    },
    twitter: {
      card: "summary",
      title: `${title} | AGRIPROSPÈRE`,
      description: description.slice(0, 160),
    },
  };
}

export default async function GenericPage({ params, searchParams }: { params: Promise<{ locale: string; slug: string[] }>; searchParams?: Promise<{ page?: string }> }) {
  const { locale: rawLocale, slug } = await params;
  const query = searchParams ? await searchParams : {};
  const requestedPage = Number.parseInt(query.page || "1", 10);
  const page = Number.isFinite(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale;
  const key = slug.join("/");
  const projectPrefix = locale === "fr" ? "projets" : locale === "ar" ? "المشاريع" : "projects";
  const newsPrefix = locale === "fr" ? "actualites" : locale === "ar" ? "الأخبار" : "news";
  if (slug.length === 2 && (slug[0] === projectPrefix || slug[0] === newsPrefix)) {
    const supabase = await createSupabaseServerClient();
    if (slug[0] === projectPrefix) {
      const { data, error } = await supabase.from("projects")
        .select("slug,division,country,location,featured_image_path,project_video_url,project_video_path,project_translations!inner(title,summary,description,locale)")
        .eq("project_type", "company").eq("status", "published").eq("slug", slug[1])
        .eq("project_translations.locale", locale).maybeSingle();
      if (error || !data) notFound();
      const tr = data.project_translations?.[0];
      if (!tr) notFound();
      const video = data.project_video_path || data.project_video_url;
      return <main><section className="page-hero"><div className="container"><div className="kicker">AGRIPROSPÈRE / COMPANY PROJECT</div><h1>{tr.title}</h1><p>{[data.location,data.country].filter(Boolean).join(" · ")}</p></div></section><section className="section"><div className="container"><article className="content-card">{data.featured_image_path ? <img src={data.featured_image_path} alt={tr.title} style={{width:"100%",height:"auto",maxHeight:560,objectFit:"cover",borderRadius:16}}/> : null}<div className="project-detail-copy"><p>{tr.summary || ""}</p><div style={{whiteSpace:"pre-wrap"}}>{tr.description || ""}</div></div>{video ? <div className="project-detail-video"><video controls playsInline preload="metadata" src={video} style={{width:"100%",maxHeight:620,borderRadius:16}}>{locale === "fr" ? "Votre navigateur ne prend pas en charge la vidéo." : locale === "ar" ? "متصفحك لا يدعم تشغيل الفيديو." : "Your browser does not support video playback."}</video></div> : null}<Link className="text-link" href={`/${locale}/${projectPrefix}`}>← {locale === "fr" ? "Tous les projets" : locale === "ar" ? "كل المشاريع" : "All Company Projects"}</Link></article></div></section></main>;
    }
    const { data, error } = await supabase.from("articles")
      .select("slug,category,featured_image_path,published_at,article_translations!inner(title,excerpt,body,locale)")
      .eq("status", "published").eq("slug", slug[1])
      .eq("article_translations.locale", locale).maybeSingle();
    if (error || !data) notFound();
    const tr = data.article_translations?.[0];
    if (!tr) notFound();
    return <main><section className="page-hero"><div className="container"><div className="kicker">AGRIPROSPÈRE / NEWSROOM</div><h1>{tr.title}</h1>{data.published_at ? <p>{new Date(data.published_at).toLocaleDateString(locale)}</p> : null}</div></section><section className="section"><div className="container"><article className="content-card">{data.featured_image_path ? <img src={data.featured_image_path} alt={tr.title} style={{width:"100%",height:"auto",maxHeight:560,objectFit:"cover",borderRadius:16}}/> : null}{tr.excerpt ? <p>{tr.excerpt}</p> : null}<div style={{whiteSpace:"pre-wrap"}}>{tr.body || ""}</div><Link className="text-link" href={`/${locale}/${newsPrefix}`}>← {locale === "fr" ? "Toutes les actualités" : locale === "ar" ? "كل الأخبار" : "All news"}</Link></article></div></section></main>;
  }
  const categoryDivision = slug.length === 2 && slug[0] === projectPrefix && categorySlugs.includes(slug[1]) ? slug[1] : undefined;
  const sectorDivisions = sectorPageDivisions[key];
  const projectsIndex = [ "projets", "projects", "المشاريع" ].includes(key);
  const title = categorySeo[categoryDivision || ""]?.[locale]?.title || pageTitles[locale][key];
  if (!title) notFound();
  const t = dictionaries[locale];
  const isNews = ["actualites", "news", "الأخبار"].includes(key);
  const showForm = ["contact", "اتصل-بنا", "partenariats", "partnerships", "الشراكات", "investissement", "investment", "الاستثمار"].includes(key);
  const formCategory = key.includes("parten") || key.includes("الشرا") ? "partnership" : key.includes("invest") || key.includes("الاست") ? "investment" : "general";
  const isContactPage = ["contact", "اتصل-بنا"].includes(key);
  const isAbout = ["a-propos", "about", "من-نحن"].includes(key);

  return (
    <main>
      <section className="page-hero"><div className="container"><div className="kicker">AGRIPROSPÈRE</div><h1>{title}</h1></div></section>
      {projectsIndex || categoryDivision ? <FeaturedCompanyVideos locale={locale} /> : null}
      <section className="section"><div className="container">
        {isAbout ? (
          <div className="about-experience">
            <section className="about-opening">
              <div className="about-opening-copy">
                <ScrollReveal><span className="about-overline">{locale === "fr" ? "NOTRE HISTOIRE · DEPUIS 2015" : locale === "ar" ? "قصتنا · منذ 2015" : "OUR STORY · BUILDING SINCE 2015"}</span>
                  <h2>{locale === "fr" ? <>Faire grandir les idées.<br/><em>Bâtir l’avenir.</em></> : locale === "ar" ? <>ننمي الأفكار.<br/><em>ونبني المستقبل.</em></> : <>Growing ideas.<br/><em>Building the future.</em></>}</h2>
                  <p>{locale === "fr" ? "AGRIPROSPÈRE est une entreprise multisectorielle tournée vers les opportunités qui font avancer les marchés africains. Nous relions agriculture, production, logistique, immobilier, investissement et partenariats dans une même ambition : transformer le potentiel en valeur durable." : locale === "ar" ? "AGRIPROSPÈRE شركة متعددة القطاعات تركز على الفرص التي تدفع الأسواق الأفريقية إلى الأمام. نربط الزراعة والإنتاج والخدمات اللوجستية والعقارات والاستثمار والشراكات ضمن طموح واحد: تحويل الإمكانات إلى قيمة مستدامة." : "AGRIPROSPÈRE is a multi-sector company focused on opportunities that move African markets forward. We connect agriculture, production, logistics, real estate, investment and partnerships through one ambition: turning potential into lasting value."}</p>
                  <div className="about-opening-actions"><Link className="cta" href={`/${locale}/${t.slugs[8]}`}>{locale === "fr" ? "Parlons de votre projet" : locale === "ar" ? "لنتحدث عن مشروعك" : "Let’s build together"} ↗</Link><a className="about-text-link" href="#about-pillars">{locale === "fr" ? "Explorer notre vision" : locale === "ar" ? "اكتشف رؤيتنا" : "Explore our vision"} ↓</a></div>
                </ScrollReveal>
              </div>
              <div className="about-opening-visual" aria-label="Agricultural landscape at sunrise">
                <div className="about-orbit about-orbit-one"/><div className="about-orbit about-orbit-two"/>
                <div className="about-visual-caption"><span>AGRIPROSPÈRE</span><strong>2015 <i>—</i> ∞</strong><small>{locale === "fr" ? "UNE VISION EN MOUVEMENT" : locale === "ar" ? "رؤية متجددة" : "A VISION IN MOTION"}</small></div>
                <span className="about-visual-index">01 / 03</span>
              </div>
            </section>
            <section className="about-manifesto" id="about-pillars">
              <ScrollReveal><span className="about-overline">{locale === "fr" ? "NOTRE RAISON D’ÊTRE" : locale === "ar" ? "غايتنا" : "OUR PURPOSE"}</span>
                <h2>{locale === "fr" ? <>Le potentiel est partout.<br/><em>Les possibilités aussi.</em></> : locale === "ar" ? <>الإمكانات في كل مكان.<br/><em>والفرص كذلك.</em></> : <>Potential is everywhere.<br/><em>So are possibilities.</em></>}</h2>
              </ScrollReveal>
              <div className="about-manifesto-bottom"><p>{locale === "fr" ? "Nous croyons que le progrès se construit lorsque les ressources, les compétences et les capitaux se rencontrent. Notre rôle est d’identifier les occasions, de créer des connexions utiles et de soutenir des initiatives capables de générer une valeur concrète." : locale === "ar" ? "نؤمن بأن التقدم يتحقق عندما تلتقي الموارد والخبرات ورؤوس الأموال. ويتمثل دورنا في تحديد الفرص وبناء روابط فعالة ودعم المبادرات القادرة على خلق قيمة حقيقية." : "We believe progress happens when resources, expertise and capital meet. Our role is to identify opportunities, create meaningful connections and support initiatives with the potential to generate tangible value."}</p><span className="about-manifesto-mark">A<span> / </span>P</span></div>
            </section>
            <section className="about-pillars-section">
              <div className="about-section-heading"><ScrollReveal><span className="about-overline">{locale === "fr" ? "UN ÉCOSYSTÈME DE POSSIBILITÉS" : locale === "ar" ? "منظومة من الفرص" : "AN ECOSYSTEM OF OPPORTUNITY"}</span><h2>{locale === "fr" ? "Plusieurs secteurs. Une vision connectée." : locale === "ar" ? "قطاعات متعددة. رؤية مترابطة." : "Many sectors. One connected vision."}</h2></ScrollReveal></div>
              <div className="about-pillar-grid">
                {[
                  {n:"01",en:"Agriculture & crop production",fr:"Agriculture et production végétale",ar:"الزراعة والإنتاج النباتي",dEn:"Cultivation, farm development and stronger agricultural value chains.",dFr:"Culture, développement agricole et renforcement des chaînes de valeur.",dAr:"الزراعة وتطوير المزارع وتعزيز سلاسل القيمة الزراعية.",ic:"✳"},
                  {n:"02",en:"Agribusiness & processing",fr:"Agrobusiness et transformation",ar:"الأعمال الزراعية والتصنيع",dEn:"Services, equipment, handling and value addition from harvest to market.",dFr:"Services, équipements, manutention et valorisation des récoltes jusqu’au marché.",dAr:"الخدمات والمعدات والتداول وإضافة القيمة من الحصاد إلى السوق.",ic:"◈"},
                  {n:"03",en:"Shipping & logistics",fr:"Transport maritime et logistique",ar:"الشحن والخدمات اللوجستية",dEn:"Cargo movement, storage and connections between regional and global markets.",dFr:"Transport de marchandises, stockage et connexions entre marchés régionaux et mondiaux.",dAr:"نقل البضائع والتخزين والربط بين الأسواق الإقليمية والعالمية.",ic:"↗"},
                  {n:"04",en:"Real estate & infrastructure",fr:"Immobilier et infrastructures",ar:"العقارات والبنية التحتية",dEn:"Residential, commercial and enabling infrastructure opportunities.",dFr:"Opportunités résidentielles, commerciales et infrastructures structurantes.",dAr:"فرص سكنية وتجارية ومشاريع بنية تحتية داعمة.",ic:"⌂"},
                  {n:"05",en:"Investment",fr:"Investissement",ar:"الاستثمار",dEn:"Opportunity identification and disciplined, long-term value creation.",dFr:"Identification d’opportunités et création de valeur durable et rigoureuse.",dAr:"تحديد الفرص وخلق قيمة طويلة الأجل بمنهج منضبط.",ic:"◎"},
                  {n:"06",en:"Fisheries & aquaculture",fr:"Pêche et aquaculture",ar:"مصايد الأسماك والاستزراع المائي",dEn:"Aquatic food production, aquaculture development and market access.",dFr:"Production aquatique, développement de l’aquaculture et accès aux marchés.",dAr:"إنتاج الأغذية المائية وتطوير الاستزراع المائي والوصول إلى الأسواق.",ic:"≈"},
                  {n:"07",en:"Strategic partnerships",fr:"Partenariats stratégiques",ar:"الشراكات الاستراتيجية",dEn:"Working with public, private, institutional and community stakeholders.",dFr:"Coopération avec les acteurs publics, privés, institutionnels et communautaires.",dAr:"التعاون مع الجهات العامة والخاصة والمؤسسية والمجتمعية.",ic:"⌘"},
                  {n:"08",en:"Production & enterprise",fr:"Production et entreprises",ar:"الإنتاج والمؤسسات",dEn:"Building practical pathways from local capability to commercial opportunity.",dFr:"Créer des passerelles concrètes entre capacités locales et opportunités commerciales.",dAr:"بناء مسارات عملية تربط القدرات المحلية بالفرص التجارية.",ic:"✧"}
                ].map((item,i)=><ScrollReveal key={item.n} delay={i*65}><article className="about-pillar-card"><div className="about-pillar-top"><span>{item.n} / 08</span><b>{item.ic}</b></div><h3>{locale === "fr" ? item.fr : locale === "ar" ? item.ar : item.en}</h3><p>{locale === "fr" ? item.dFr : locale === "ar" ? item.dAr : item.dEn}</p><span className="about-pillar-line"/></article></ScrollReveal>)}
              </div>
            </section>
            <section className="about-belief-section">
              <div className="about-belief-image"><div className="about-belief-stamp">GROW<br/>WITH<br/>PURPOSE</div></div>
              <div className="about-belief-copy"><ScrollReveal><span className="about-overline">{locale === "fr" ? "CE QUI NOUS GUIDE" : locale === "ar" ? "ما يوجهنا" : "WHAT GUIDES US"}</span>
                <h2>{locale === "fr" ? "Le progrès se construit avec intention." : locale === "ar" ? "التقدم يُبنى برؤية وهدف." : "Progress is built with intention."}</h2>
                <div className="about-value-row"><b>01</b><div><strong>{locale === "fr" ? "Vision à long terme" : locale === "ar" ? "رؤية طويلة الأمد" : "Long-term thinking"}</strong><p>{locale === "fr" ? "Privilégier les fondations solides et la valeur durable." : locale === "ar" ? "إعطاء الأولوية للأسس المتينة والقيمة المستدامة." : "Prioritising strong foundations and lasting value."}</p></div></div>
                <div className="about-value-row"><b>02</b><div><strong>{locale === "fr" ? "Partenariats utiles" : locale === "ar" ? "شراكات فعالة" : "Purposeful partnerships"}</strong><p>{locale === "fr" ? "Relier les bonnes expertises autour d’objectifs communs." : locale === "ar" ? "ربط الخبرات المناسبة حول أهداف مشتركة." : "Bringing the right expertise together around shared goals."}</p></div></div>
                <div className="about-value-row"><b>03</b><div><strong>{locale === "fr" ? "Développement responsable" : locale === "ar" ? "تنمية مسؤولة" : "Responsible development"}</strong><p>{locale === "fr" ? "Considérer les réalités locales et les perspectives futures." : locale === "ar" ? "مراعاة الواقع المحلي وآفاق المستقبل." : "Respecting local realities and future opportunities."}</p></div></div>
              </ScrollReveal></div>
            </section>
            <section className="about-film-section">
              <div className="about-section-heading"><ScrollReveal><span className="about-overline">{locale === "fr" ? "LE TERRAIN EN IMAGES" : locale === "ar" ? "مشاهد من الميدان" : "FIELD STORIES IN MOTION"}</span><h2>{locale === "fr" ? "Des idées qui prennent vie." : locale === "ar" ? "أفكار تتحول إلى واقع." : "Ideas brought to life."}</h2><p>{locale === "fr" ? "Des vidéos hébergées directement sur notre site, consacrées à l’agriculture, à la transformation et aux infrastructures." : locale === "ar" ? "مقاطع فيديو مستضافة مباشرة على موقعنا حول الزراعة والتصنيع والبنية التحتية." : "Videos hosted directly on our site, covering agriculture, processing and infrastructure."}</p></ScrollReveal></div>
              <div className="about-film-grid">
                {[
                  {src:"https://res.cloudinary.com/epfn4kv3/video/upload/v1797353452/Kihamba_Chaga_home_gardens_on_the_slopes_of_Mount_Kilimanjaro_480p.mp4",category:"AGROFORESTRY · TANZANIA",title:"Kihamba agroforestry and resilient farming",description:"A documentary look at a traditional multi-layer farming system."},
                  {src:"https://res.cloudinary.com/epfn4kv3/video/upload/v1797353816/Les_femmes_ouest_africaines_d%C3%A9fendent_l_huile_de_palme_traditionnelle_360p.mp4",category:"AGRO-PROCESSING · WEST AFRICA",title:"Palm oil production and local enterprise",description:"A documentary on smallholder harvesting and artisanal processing."}
                ].map((film,i)=><ScrollReveal key={film.src} delay={i*90}><article className="about-film-card"><div className="about-film-frame"><video src={film.src} controls playsInline preload="metadata" aria-label={film.title}>Your browser does not support embedded video.</video></div><div className="about-film-copy"><span>{film.category}</span><h3>{film.title}</h3><p>{film.description}</p></div></article></ScrollReveal>)}
              </div>
            </section>
            <div className="about-reviews-wrap"><ClientReviewsSection locale={locale}/></div>
            <section className="about-final-cta"><ScrollReveal><span className="about-overline">{locale === "fr" ? "L’AVENIR SE CONSTRUIT ENSEMBLE" : locale === "ar" ? "نبني المستقبل معاً" : "THE FUTURE IS BUILT TOGETHER"}</span><h2>{locale === "fr" ? "Une idée. Une ambition. Construisons la suite." : locale === "ar" ? "فكرة. طموح. لنصنع الخطوة القادمة." : "An idea. An ambition. Let’s shape what comes next."}</h2><Link className="cta" href={`/${locale}/${t.slugs[8]}`}>{locale === "fr" ? "Entrer en contact" : locale === "ar" ? "تواصل معنا" : "Start a conversation"} ↗</Link></ScrollReveal></section>
          </div>
        ) : categoryDivision ? (
          <>
            <Link className="text-link" href={`/${locale}/${projectPrefix}`}>← {locale === "fr" ? "Tous les projets" : locale === "ar" ? "كل المشاريع" : "All Company Projects"}</Link>
            <PublishedPortfolio locale={locale} kind="projects" division={categoryDivision} page={page} basePath={`/${locale}/${projectPrefix}/${categoryDivision}`} />
          </>
        ) : projectsIndex ? (
          <>
            <div className="content-grid"><article className="content-card"><h2>{t.vision}</h2><p>{descriptions[locale][key]}</p></article></div>
            <PublishedPortfolio locale={locale} kind="projects" page={page} basePath={`/${locale}/${projectPrefix}`} />
          </>
        ) : sectorDivisions ? (
          <>
            <div className="content-grid sector-intro-grid"><article className="content-card"><h2>{t.vision}</h2><p>{descriptions[locale][key]}</p></article></div>
            {sectorDivisions.map((division) => <PublishedPortfolio key={division} locale={locale} kind="projects" division={division} />)}
            {showForm ? <div className="content-grid sector-inquiry-grid"><article className="content-card"><InquiryForm locale={locale} category={formCategory} /></article></div> : null}
          </>
        ) : isNews ? (
          <PublishedPortfolio locale={locale} kind="news" />
        ) : (
          <div className="content-grid">
            <article className="content-card"><h2>{t.vision}</h2><p>{descriptions[locale][key]}</p></article>
            <article className="content-card">
              {isContactPage ? <div className="contact-direct-details">
                <h2>{locale === "fr" ? "Contact direct" : locale === "ar" ? "تواصل مباشر" : "Direct contact"}</h2>
                <a href="mailto:agriprosperecongoo023@gmail.com">agriprosperecongoo023@gmail.com</a>
              </div> : null}
              {showForm ? <InquiryForm locale={locale} category={formCategory} /> : (
                <>
                  <h2>{locale === "fr" ? "Échangeons" : locale === "ar" ? "لنتواصل" : "Let’s connect"}</h2>
                  <p>{locale === "fr" ? "Contactez notre équipe pour discuter d’une opportunité, d’un partenariat ou d’une demande d’information." : locale === "ar" ? "تواصل مع فريقنا لمناقشة فرصة أو شراكة أو طلب معلومات." : "Contact our team to discuss an opportunity, partnership or information request."}</p>
                  <Link className="text-link" href={`/${locale}/${t.slugs[8]}`}>{t.nav[8]} →</Link>
                </>
              )}
            </article>
          </div>
        )}
      </div></section>
    </main>
  );
}
