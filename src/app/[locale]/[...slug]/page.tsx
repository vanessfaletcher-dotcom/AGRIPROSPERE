import { notFound } from "next/navigation";
import Link from "next/link";
import { InquiryForm } from "@/components/InquiryForm";
import { PublishedPortfolio } from "@/components/PublishedPortfolio";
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
    "a-propos":"Un groupe engagé dans le développement agricole, immobilier et les partenariats stratégiques en Afrique.",
    agriculture:"Production agricole, pratiques durables et développement des chaînes de valeur.",
    immobilier:"Développement résidentiel, commercial et projets immobiliers mixtes.",
    projets:"Découvrez le portefeuille de projets de l’entreprise, organisé par secteur d’activité.",
    investissement:"Identifier et structurer des opportunités avec une approche rigoureuse et durable.",
    partenariats:"Collaborer sur des initiatives agricoles, immobilières, institutionnelles et internationales.",
    actualites:"Informations d’entreprise, analyses et communiqués.",
    contact:"Contactez notre équipe pour vos demandes agricoles, immobilières et partenariales.",
  },
  en: {
    about:"A company committed to agricultural, real-estate and strategic development across Africa.",
    agriculture:"Crop production, sustainable farming practices and stronger agricultural value chains.",
    "real-estate":"Residential, commercial and mixed-use property development.",
    projects:"Explore the Company Projects portfolio, organised by business category.",
    investment:"Identifying and structuring opportunities with a rigorous, long-term approach.",
    partnerships:"Collaborate on agricultural, real-estate, institutional and international initiatives.",
    news:"Company updates, analysis and announcements.",
    contact:"Contact our team for agricultural, real-estate and partnership enquiries.",
  },
  ar: {
    "من-نحن":"شركة ملتزمة بالتنمية الزراعية والعقارية والشراكات الاستراتيجية في أفريقيا.",
    الزراعة:"الإنتاج الزراعي والممارسات المستدامة وتعزيز سلاسل القيمة.",
    العقارات:"تطوير العقارات السكنية والتجارية ومتعددة الاستخدامات.",
    المشاريع:"استكشف محفظة مشاريع الشركة المصنفة حسب مجال العمل.",
    الاستثمار:"تحديد الفرص وهيكلتها بمنهج دقيق وطويل الأجل.",
    الشراكات:"التعاون في المبادرات الزراعية والعقارية والمؤسسية والدولية.",
    الأخبار:"مستجدات الشركة والتحليلات والإعلانات.",
    "اتصل-بنا":"تواصل مع فريقنا للاستفسارات الزراعية والعقارية والشراكات.",
  },
};

export default async function GenericPage({ params, searchParams }: { params: Promise<{ locale: string; slug: string[] }>; searchParams?: Promise<{ page?: string }> }) {
  const { locale: rawLocale, slug } = await params;
  const query = searchParams ? await searchParams : {};
  const requestedPage = Number.parseInt(query.page || "1", 10);
  const page = Number.isFinite(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale;
  const key = slug.join("/");
  const projectPrefix = locale === "fr" ? "projets" : locale === "ar" ? "المشاريع" : "projects";
  const categoryDivision = slug.length === 2 && slug[0] === projectPrefix && categorySlugs.includes(slug[1]) ? slug[1] : undefined;
  const sectorDivisions = sectorPageDivisions[key];
  const projectsIndex = [ "projets", "projects", "المشاريع" ].includes(key);
  const title = categoryDivision
    ? (locale === "fr" ? "Projets · " : locale === "ar" ? "المشاريع · " : "Projects · ") + categoryDivision.replaceAll("_", " ")
    : pageTitles[locale][key];
  if (!title) notFound();
  const t = dictionaries[locale];
  const isNews = ["actualites", "news", "الأخبار"].includes(key);
  const showForm = ["contact", "اتصل-بنا", "partenariats", "partnerships", "الشراكات", "investissement", "investment", "الاستثمار"].includes(key);
  const formCategory = key.includes("parten") || key.includes("الشرا") ? "partnership" : key.includes("invest") || key.includes("الاست") ? "investment" : "general";
  const isContactPage = ["contact", "اتصل-بنا"].includes(key);

  return (
    <main>
      <section className="page-hero"><div className="container"><div className="kicker">AGRIPROSPÈRE</div><h1>{title}</h1></div></section>
      <section className="section"><div className="container">
        {categoryDivision ? (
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
                <a href="tel:+15867010681">+1 (586) 701-0681</a>
                <a href="https://wa.me/15867010681" target="_blank" rel="noreferrer">WhatsApp ↗</a>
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
