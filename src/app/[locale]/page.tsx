import type { Metadata } from "next";
import { dictionaries, isLocale, type Locale } from "@/lib/i18n";
import { ScrollReveal } from "@/components/ScrollReveal";
import { StoryJourney } from "@/components/StoryJourney";
import { CinematicMotion } from "@/components/CinematicMotion";
import { PublishedPortfolio } from "@/components/PublishedPortfolio";
import { FeaturedCompanyVideos } from "@/components/FeaturedCompanyVideos";
import { ClientReviewsSection } from "@/components/ClientReviewsSection";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const SITE_URL = "https://www.agriprospere.com";

const homepageSeo: Record<Locale, { title: string; description: string; ogLocale: string }> = {
  fr: {
    title: "Site officiel — Agriculture et projets",
    description: "Site officiel d’AGRIPROSPÈRE, entreprise multisectorielle basée à Kintélé, Brazzaville, en République du Congo. Découvrez ses activités agricoles, productions, projets, services logistiques, immobiliers et investissements.",
    ogLocale: "fr_FR",
  },
  en: {
    title: "Official Website — Agriculture and Company Projects",
    description: "Official website of AGRIPROSPÈRE, a multisector company based in Kintélé, Brazzaville, Republic of the Congo. Explore agriculture, crop production, logistics, real estate, investment and company projects.",
    ogLocale: "en_US",
  },
  ar: {
    title: "الموقع الرسمي — الزراعة ومشاريع الشركة",
    description: "الموقع الرسمي لشركة AGRIPROSPÈRE متعددة القطاعات ومقرها كينتيلي، برازافيل، جمهورية الكونغو. اكتشفوا أنشطتها الزراعية والإنتاجية واللوجستية والعقارية والاستثمارية ومشاريعها.",
    ogLocale: "ar",
  },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return { title: "AGRIPROSPÈRE" };
  const seo = homepageSeo[rawLocale];
  const canonical = `/${rawLocale}`;
  const brandTitle = rawLocale === "fr" ? "AGRIPROSPÈRE | Site officiel"
    : rawLocale === "en" ? "AGRIPROSPÈRE | Official Website"
    : "AGRIPROSPÈRE | الموقع الرسمي";
  return {
    title: { absolute: brandTitle },
    description: seo.description,
    alternates: {
      canonical,
      languages: { fr: "/fr", en: "/en", ar: "/ar", "x-default": "/fr" },
    },
    openGraph: {
      type: "website",
      siteName: "AGRIPROSPÈRE",
      title: brandTitle,
      description: seo.description,
      url: canonical,
      locale: seo.ogLocale,
    },
    twitter: {
      card: "summary_large_image",
      title: brandTitle,
      description: seo.description,
    },
  };
}

const divisions = [
  { category: "shipping", image: "https://images.pexels.com/photos/28185416/pexels-photo-28185416.jpeg?auto=compress&cs=tinysrgb&w=1400", title: { fr: "Transport maritime et logistique", en: "Shipping and logistics", ar: "الشحن والخدمات اللوجستية" }, copy: { fr: "Conteneurs, fret, stockage et circulation des marchandises au service des échanges régionaux et internationaux.", en: "Container freight, cargo handling, storage and the movement of goods across regional and international markets.", ar: "نقل الحاويات والبضائع والتخزين وحركة السلع عبر الأسواق الإقليمية والدولية." } },
  { category: "crop_production", image: "https://images.pexels.com/photos/7728082/pexels-photo-7728082.jpeg?auto=compress&cs=tinysrgb&w=1400", title: { fr: "Production agricole", en: "Crop production", ar: "الإنتاج الزراعي" }, copy: { fr: "Préparation des terres, mise en culture et développement de filières végétales adaptées aux territoires.", en: "Land preparation, planting and the development of crop-growing systems suited to local conditions.", ar: "تهيئة الأراضي والزراعة وتطوير سلاسل المحاصيل الملائمة للبيئة المحلية." } },
  { category: "agriculture", image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=88", title: { fr: "Agriculture", en: "Agriculture", ar: "الزراعة" }, copy: { fr: "Production végétale, pratiques agricoles durables et développement des chaînes de valeur.", en: "Crop production, sustainable farming practices and stronger agricultural value chains.", ar: "الإنتاج النباتي والممارسات الزراعية المستدامة وتعزيز سلاسل القيمة." } },
  { category: "agribusiness", image: "https://images.pexels.com/photos/2165688/pexels-photo-2165688.jpeg?auto=compress&cs=tinysrgb&w=1400", title: { fr: "Agrobusiness", en: "Agribusiness", ar: "الأعمال الزراعية" }, copy: { fr: "Services, équipements, financement et accompagnement des entreprises agricoles.", en: "Services, equipment, finance and support for agricultural enterprises.", ar: "الخدمات والمعدات والتمويل ودعم المؤسسات الزراعية." } },
  { category: "agro_processing", image: "https://images.pexels.com/photos/2889193/pexels-photo-2889193.jpeg?auto=compress&cs=tinysrgb&w=1400", title: { fr: "Transformation agroalimentaire", en: "Agro-processing", ar: "التصنيع الزراعي والغذائي" }, copy: { fr: "Valoriser les récoltes par le tri, le conditionnement, la conservation et la transformation.", en: "Adding value to harvests through sorting, packaging, preservation and processing.", ar: "إضافة قيمة للمحاصيل عبر الفرز والتعبئة والحفظ والتصنيع." } },
  { category: "fisheries", image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1400&q=88", title: { fr: "Pêche et aquaculture", en: "Fisheries and aquaculture", ar: "مصايد الأسماك والاستزراع المائي" }, copy: { fr: "Pêche artisanale, aquaculture, transformation et accès aux marchés.", en: "Artisanal fishing, aquaculture, processing and access to markets.", ar: "الصيد الحرفي والاستزراع المائي والتصنيع والوصول إلى الأسواق." } },
  { category: "infrastructure", image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1400&q=88", title: { fr: "Infrastructures", en: "Infrastructure", ar: "البنية التحتية" }, copy: { fr: "Infrastructures rurales, accès, eau, énergie et équipements collectifs.", en: "Rural infrastructure, access, water, energy and community facilities.", ar: "البنية التحتية الريفية والطرق والمياه والطاقة والمرافق المجتمعية." } },
  { category: "investment", image: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1400&q=88", title: { fr: "Investissement", en: "Investment", ar: "الاستثمار" }, copy: { fr: "Identifier et structurer des opportunités avec une approche disciplinée et durable.", en: "Identifying and structuring opportunities with a disciplined, long-term approach.", ar: "تحديد الفرص وهيكلتها بمنهج منضبط وطويل الأجل." } },
  { category: "partnerships", image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=88", title: { fr: "Partenariats stratégiques", en: "Strategic partnerships", ar: "الشراكات الاستراتيجية" }, copy: { fr: "Collaborations avec les acteurs publics, privés, institutionnels et communautaires.", en: "Collaboration with public, private, institutional and community stakeholders.", ar: "التعاون مع الجهات العامة والخاصة والمؤسسية والمجتمعية." } },
  { category: "real_estate", image: "https://images.pexels.com/photos/36622005/pexels-photo-36622005.jpeg?auto=compress&cs=tinysrgb&w=1400", title: { fr: "Immobilier", en: "Real estate", ar: "العقارات" }, copy: { fr: "Développement résidentiel, commercial et projets immobiliers mixtes.", en: "Residential, commercial and mixed-use property development.", ar: "تطوير العقارات السكنية والتجارية ومتعددة الاستخدامات." } },
];

export default async function HomePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = dictionaries[locale];
  const seo = homepageSeo[locale];
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": SITE_URL + "/#website",
        name: "AGRIPROSPÈRE",
        alternateName: ["AGRIPROSPERE", "AGRIPROSPÈRE Congo", "Agriprospere Congo"],
        url: SITE_URL + "/",
        publisher: { "@id": SITE_URL + "/#organization" },
      },
      {
        "@type": "Organization",
        "@id": SITE_URL + "/#organization",
        name: "AGRIPROSPÈRE",
        alternateName: "AGRIPROSPERE",
        url: SITE_URL + "/",
        logo: SITE_URL + "/brand/agriprospere-logo.svg",
        email: "agriprosperecongoo023@gmail.com",
        foundingDate: "2015",
        description: seo.description,
        areaServed: {
          "@type": "Country",
          name: "Republic of the Congo",
        },
        knowsAbout: [
          "Agriculture",
          "Crop production",
          "Agribusiness",
          "Agro-processing",
          "Fisheries and aquaculture",
          "Shipping and logistics",
          "Infrastructure",
          "Real estate",
          "Investment",
          "Strategic partnerships",
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Kintélé",
          addressRegion: "Brazzaville",
          addressCountry: "CG",
        },
        contactPoint: {
          "@type": "ContactPoint",
          email: "agriprosperecongoo023@gmail.com",
          contactType: "business enquiries",
          availableLanguage: ["English", "French", "Arabic"],
        },
      },
    ],
  };
  const isFr = locale === "fr";
  const isAr = locale === "ar";
  const copy = (fr: string, en: string, ar: string) => isFr ? fr : isAr ? ar : en;
  const supabase = await createSupabaseServerClient();
  const { data: homepageSetting } = await supabase.from("site_settings").select("value").eq("key", "homepage.content").eq("is_public", true).maybeSingle();
  type EditableHomepageContent = { categories?: Record<string, { title?: string; image?: string; copy?: string }>; [key: string]: unknown };
  const homepageContent = (homepageSetting?.value ?? {}) as Partial<Record<Locale, EditableHomepageContent>>;
  const editable: EditableHomepageContent = homepageContent[locale] ?? {};
  const homeText = (key: string, fallback: string) => typeof editable[key] === "string" ? String(editable[key]).trim() || fallback : fallback;

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <CinematicMotion />
      <section className="hero">
        <div className="hero-image-note">{copy("Une vision. Plusieurs leviers. Un avenir commun.","One vision. Many levers. A shared future.","رؤية واحدة. روافع متعددة. ومستقبل مشترك.")}</div>
        <div className="container hero-inner">
          <div className="homepage-founding-mark"><span className="homepage-founding-year">2015</span><span className="homepage-founding-copy">{copy("DEPUIS 2015","BUILDING SINCE 2015","نبني منذ عام 2015")}</span></div><div className="eyebrow">{homeText("hero_eyebrow", t.heroEyebrow)}</div>
          <h1>{homeText("hero_title_line_1", t.heroTitle[0])}<br /><em>{homeText("hero_title_line_2", t.heroTitle[1])}</em></h1>
          <p className="hero-copy">{homeText("hero_copy", t.heroCopy)}</p>
          <div className="hero-actions">
            <a className="cta" href={`/${locale}/${t.slugs[4]}`}>{t.projects} ↗</a>
            <a className="cta cta-light" href={`/${locale}/${t.slugs[6]}`}>{t.partner} ↗</a>
          </div>
        </div>
        <div className="floating-panel"><strong>01 / 03</strong><span>{copy("Une ambition multisectorielle","A multi-sector ambition","طموح متعدد القطاعات")}</span></div>
        <div className="hero-scroll">{copy("DÉFILER POUR EXPLORER","SCROLL TO EXPLORE","مرر للاستكشاف")} <span /></div>
      </section>

      <section className="story-section">
        <div className="story-backdrop" />
        <div className="container story-content">
          <ScrollReveal><div className="kicker">{copy("DE LA TERRE À LA VALEUR","FROM SOIL TO VALUE","من الأرض إلى القيمة")}</div>
            <h2>{homeText("story_title", copy("Tout commence par une graine.","Every great thing starts with a seed.","كل شيء عظيم يبدأ ببذرة."))}</h2>
            <p>{homeText("story_copy", copy("Cultiver. Transformer. Construire. Investir. Une vision qui relie les ressources, les savoir-faire et les opportunités.","Cultivate. Process. Build. Invest. A vision connecting resources, expertise and opportunity.","نزرع. نُحوّل. نبني. نستثمر. رؤية تربط الموارد والخبرات والفرص."))}</p>
          </ScrollReveal>
          <StoryJourney steps={[
            { title: copy("LA GRAINE","THE SEED","البذرة"), description: copy("Le début d’une ambition","The beginning of an ambition","بداية الطموح") },
            { title: copy("LES RACINES","THE ROOTS","الجذور"), description: copy("Ancrer les idées dans le territoire","Ground ideas in the land","ترسيخ الأفكار في الأرض") },
            { title: copy("LA POUSSE","THE SHOOT","النبتة"), description: copy("Faire grandir le potentiel","Nurture potential","تنمية الإمكانات") },
            { title: copy("LA RÉCOLTE","THE HARVEST","الحصاد"), description: copy("Créer une ressource durable","Create lasting resources","خلق موارد مستدامة") },
            { title: copy("LA TRANSFORMATION","PROCESSING","التحويل"), description: copy("Ajouter de la valeur localement","Add value locally","إضافة القيمة محلياً") },
            { title: copy("L’INDUSTRIE","INDUSTRY","الصناعة"), description: copy("Relier production et marchés","Connect production and markets","ربط الإنتاج بالأسواق") },
            { title: copy("L’AVENIR BÂTI","A FUTURE BUILT","مستقبل نبنيه"), description: copy("Investir dans ce qui dure","Invest in what lasts","الاستثمار فيما يدوم") },
          ]} />
        </div>
      </section>

      <section className="section intro-section">
        <div className="container intro-grid">
          <ScrollReveal><div className="kicker">AGRIPROSPÈRE / {copy("NOTRE VISION","OUR VISION","رؤيتنا")}</div>
            <h2 className="editorial-heading">{homeText("vision_title", copy("Faire grandir les idées. Construire ce qui dure.","Growing ideas. Building what lasts.","ننمي الأفكار. ونبني ما يدوم."))}</h2>
          </ScrollReveal>
          <ScrollReveal delay={120}><div className="intro-copy">
            <p>{homeText("vision_copy", copy("Réunir les mondes de l’agriculture, de l’immobilier et de l’investissement pour imaginer des réponses concrètes aux ambitions du continent.","Bringing agriculture, real estate and investment together to shape practical responses to the continent’s ambitions.","نجمع الزراعة والعقارات والاستثمار لصياغة حلول عملية لطموحات القارة."))}</p>
            <a className="text-link" href={`/${locale}/${t.slugs[1]}`}>{t.about} ↗</a>
          </div></ScrollReveal>
        </div>
      </section>

      <section className="section section-soft company-categories-section">
        <div className="container">
          <ScrollReveal><div className="section-heading company-categories-heading"><div><div className="kicker">{copy("NOS DOMAINES ET PROJETS","OUR COMPANY PROJECTS","مجالاتنا ومشاريع الشركة")}</div><h2>{homeText("categories_title", copy("Explorez nos projets par catégorie","Explore Company Projects by Category","استكشف مشاريع الشركة حسب الفئة"))}</h2><p className="section-intro-copy">{copy("Parcourez les réalisations et initiatives de l’entreprise, organisées par domaine d’activité.","Explore the company’s projects and initiatives, organised by business category.","استكشف مشاريع الشركة ومبادراتها المصنفة حسب مجال العمل.")}</p></div><span className="section-index">01 — 10</span></div></ScrollReveal>
          <div className="division-grid">
            {divisions.map((item, i) => { const categoryEdit = editable.categories?.[item.category] ?? {}; return <ScrollReveal key={item.category} delay={i * 60}>
              <a className="division-card" aria-label={`${categoryEdit.title || item.title[locale]} — ${copy("Voir les projets","Explore projects","استكشف المشاريع")}`} href={`/${locale}/${locale === "fr" ? "projets" : locale === "ar" ? "المشاريع" : "projects"}/${item.category}`}>
                <div className="division-media" style={{ backgroundImage: `url("${categoryEdit.image || item.image}")` }} />
                <div className="division-content"><span className="kicker">0{i + 1} / AGRIPROSPÈRE</span><h3>{categoryEdit.title || item.title[locale]}</h3><p>{categoryEdit.copy || item.copy[locale]}</p><span className="text-link division-link">{copy("Voir les projets","See projects","عرض المشاريع")} <span aria-hidden="true">↗</span></span></div>
              </a>
            </ScrollReveal>; })}
          </div>
          <div className="cta-band-actions" style={{marginTop:32}}><a className="cta" href={`/${locale}/productions`}>{copy("Découvrir les 140 filières","Explore all 140 production lines","اكتشف 140 مجالاً إنتاجياً")} ↗</a></div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <PublishedPortfolio locale={locale} kind="projects" limit={10} />
          <div className="cta-band-actions"><a className="cta" href={`/${locale}/${t.slugs[4]}`}>{copy("Voir tous les projets","See all Company Projects","عرض جميع مشاريع الشركة")} ↗</a></div>
        </div>
      </section>



      <FeaturedCompanyVideos locale={locale} />
      <ClientReviewsSection locale={locale} />

      <section className="section section-dark">
        <div className="container">
          <ScrollReveal><div className="section-heading"><div><div className="kicker">{copy("NOS ENGAGEMENTS","OUR PRINCIPLES","مبادئنا")}</div><h2>{homeText("principles_title", copy("La confiance se construit.","Trust is built.","الثقة تُبنى."))}</h2></div></div></ScrollReveal>
          <div className="principle-grid">
            {[
              [copy("Développement responsable","Responsible development","تنمية مسؤولة"),"01"],
              [copy("Création de valeur","Long-term value","خلق القيمة"),"02"],
              [copy("Partenariats stratégiques","Strategic partnerships","شراكات استراتيجية"),"03"],
              [copy("Ambition africaine","African ambition","طموح أفريقي"),"04"],
            ].map(([title,number],i)=><ScrollReveal key={number} delay={i*70}><article className="principle"><span>{number}</span><h3>{title}</h3><p>{copy("Une approche structurée autour des besoins réels, de la transparence et de la durée.","A structured approach based on real needs, transparency and long-term commitment.","نهج منظم يقوم على الاحتياجات الحقيقية والشفافية والأثر طويل الأمد.")}</p></article></ScrollReveal>)}
          </div>
        </div>
      </section>

      <section className="cta-band"><div className="kicker">{copy("ET SI NOUS BÂTISSIONS ENSEMBLE ?","WHAT COULD WE BUILD TOGETHER?","ماذا يمكننا أن نبني معاً؟")}</div><h2>{homeText("cta_title", copy("Les grandes transformations commencent par une conversation.","Big transformations begin with a conversation.","التحولات الكبرى تبدأ بحوار."))}</h2><div className="cta-band-actions"><a className="cta" href={`/${locale}/${t.slugs[8]}`}>{copy("Parlons de votre projet","Let’s talk about your project","لنتحدث عن مشروعك")} ↗</a><a className="cta cta-light" href={`/${locale}/${t.slugs[6]}`}>{t.partner} ↗</a></div></section>
    </main>
  );
}
