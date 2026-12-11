import { notFound } from "next/navigation";
import Link from "next/link";
import { ScrollReveal } from "@/components/ScrollReveal";
import { InquiryForm } from "@/components/InquiryForm";
import { PublishedPortfolio } from "@/components/PublishedPortfolio";

export const instant = false;
import { dictionaries, isLocale, type Locale } from "@/lib/i18n";

const titles: Record<Locale, Record<string, string>> = {
  fr: {
    "a-propos": "À propos",
    agriculture: "Agriculture",
    immobilier: "Immobilier",
    projets: "Nos projets",
    investissement: "Investissement",
    partenariats: "Partenariats",
    actualites: "Actualités",
    contact: "Contact",
  },
  en: {
    about: "About",
    agriculture: "Agriculture",
    "real-estate": "Real estate",
    projects: "Our projects",
    investment: "Investment",
    partnerships: "Partnerships",
    news: "News",
    contact: "Contact",
  },
  ar: {
    "من-نحن": "من نحن",
    الزراعة: "الزراعة",
    العقارات: "العقارات",
    المشاريع: "مشاريعنا",
    الاستثمار: "الاستثمار",
    الشراكات: "الشراكات",
    الأخبار: "الأخبار",
    "اتصل-بنا": "اتصل بنا",
  },
};

export default async function GenericPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string[] }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const key = slug.join("/");
  const divisionSlugs = ["agribusiness","agriculture","agro_processing","crop_production","fisheries","infrastructure","investment","partnerships","real_estate","shipping"];
  const projectPrefix = locale === "fr" ? "projets" : locale === "ar" ? "المشاريع" : "projects";
  const categoryDivision = slug.length === 2 && slug[0] === projectPrefix && divisionSlugs.includes(slug[1]) ? slug[1] : undefined;
  const isProjectsIndex = ["projets","projects","المشاريع"].includes(key);
  const title = categoryDivision ? (locale === "fr" ? "Projets · " : locale === "ar" ? "المشاريع · " : "Projects · ") + categoryDivision.replaceAll("_"," ") : titles[locale][key];
  if (!title) notFound();
  const t = dictionaries[locale];

  const descriptions: Record<Locale, Record<string, string>> = {
    fr: {
      "a-propos":"Un groupe engagé dans le développement agricole, immobilier et les partenariats stratégiques en Afrique.",
      agriculture:"Des perspectives agricoles responsables, structurées autour de la production, des infrastructures et des chaînes de valeur.",
      immobilier:"Une vision professionnelle du développement immobilier, du résidentiel aux projets mixtes.",
      projets:"Un portefeuille unique présenté avec transparence. Les projets publiés ont fait l’objet d’une vérification préalable.",
      investissement:"Des opportunités à étudier avec rigueur, transparence et accompagnement.",
      partenariats:"Collaborer sur des initiatives agricoles, immobilières, institutionnelles et internationales.",
      actualites:"Informations d’entreprise, analyses et communiqués officiels.",
      contact:"Nous répondre à vos demandes agricoles, immobilières, institutionnelles ou partenariales.",
    },
    en: {
      about:"A company committed to agricultural, real-estate and strategic development across Africa.",
      agriculture:"Responsible agricultural perspectives across production, infrastructure and value chains.",
      "real-estate":"A professional approach to residential, commercial and mixed-use development.",
      projects:"A single portfolio presented transparently. Published projects are verified before release.",
      investment:"Opportunities to assess with rigor, transparency and dedicated support.",
      partnerships:"Collaborate on agricultural, real-estate, institutional and international initiatives.",
      news:"Company updates, analysis and official announcements.",
      contact:"For agricultural, real-estate, institutional or partnership enquiries.",
    },
    ar: {
      "من-نحن":"شركة ملتزمة بالتنمية الزراعية والعقارية والشراكات الاستراتيجية في أفريقيا.",
      الزراعة:"رؤى زراعية مسؤولة تشمل الإنتاج والبنية التحتية وسلاسل القيمة.",
      العقارات:"نهج مهني لتطوير المشاريع السكنية والتجارية والمختلطة.",
      المشاريع:"محفظة موحّدة تُعرض بشفافية، وتخضع المشاريع المنشورة للتحقق قبل النشر.",
      الاستثمار:"فرص تُدرس بالصرامة والشفافية والدعم المتخصص.",
      الشراكات:"التعاون في المبادرات الزراعية والعقارية والمؤسسية والدولية.",
      الأخبار:"مستجدات الشركة والتحليلات والبيانات الرسمية.",
      "اتصل-بنا":"للاستفسارات الزراعية والعقارية والمؤسسية أو المتعلقة بالشراكات.",
    },
  };

  const formCategory = key.includes("parten") || key.includes("الشرا") ? "partnership" : key.includes("invest") || key.includes("الاست") ? "investment" : key.includes("contact") || key.includes("اتصل") ? "general" : "general";
  const showForm = ["contact","اتصل-بنا","partenariats","partnerships","الشراكات","investissement","investment","الاستثمار"].includes(key);

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <div className="kicker">AGRIPROSPÈRE</div>
          <h1>{title}</h1>
        </div>
      </section>
      <section className="section">
        <div className="container">
          {categoryDivision ? (
            <>
              <Link className="text-link" href={`/${locale}/${projectPrefix}`}>← {locale === "fr" ? "Tous les projets" : locale === "ar" ? "كل المشاريع" : "All Company Projects"}</Link>
              <PublishedPortfolio locale={locale} kind="projects" division={categoryDivision} />
            </>
          ) : isProjectsIndex ? (
            <>
              <div className="content-grid">
                <article className="content-card"><h2>{t.vision}</h2><p>{descriptions[locale][key]}</p></article>
              </div>
              <PublishedPortfolio locale={locale} kind="projects" />
            </>
          ) : (
            <>
              <ScrollReveal><div className="content-grid">
                <article className="content-card"><h2>{t.vision}</h2><p>{descriptions[locale][key]}</p></article>
                <article className="content-card">
                  {showForm ? <InquiryForm locale={locale} category={formCategory} /> : (
                    <>
                      <h2>{locale === "fr" ? "Échangeons" : locale === "en" ? "Let’s connect" : "لنتواصل"}</h2>
                      <p>{locale === "fr" ? "Contactez notre équipe pour discuter d’une opportunité, d’un partenariat ou d’une demande d’information." : locale === "en" ? "Contact our team to discuss an opportunity, partnership or information request." : "تواصل مع فريقنا لمناقشة فرصة أو شراكة أو طلب معلومات."}</p>
                      <Link className="text-link" href={`/${locale}/${t.slugs[8]}`}>{t.nav[8]} →</Link>
                    </>
                  )}
                </article>
              </div></ScrollReveal>
              {["actualites","news","الأخبار"].includes(key) ? <PublishedPortfolio locale={locale} kind="news" /> : null}
            </>
          )}
        </div>
      </section>nd } from "next/navigation";
import Link from "next/link";
import { ScrollReveal } from "@/components/ScrollReveal";
import { InquiryForm } from "@/components/InquiryForm";
import { PublishedPortfolio } from "@/components/PublishedPortfolio";

export const instant = false;
import { dictionaries, isLocale, type Locale } from "@/lib/i18n";

const titles: Record<Locale, Record<string, string>> = {
  fr: {
    "a-propos": "À propos",
    agriculture: "Agriculture",
    immobilier: "Immobilier",
    projets: "Nos projets",
    investissement: "Investissement",
    partenariats: "Partenariats",
    actualites: "Actualités",
    contact: "Contact",
  },
  en: {
    about: "About",
    agriculture: "Agriculture",
    "real-estate": "Real estate",
    projects: "Our projects",
    investment: "Investment",
    partnerships: "Partnerships",
    news: "News",
    contact: "Contact",
  },
  ar: {
    "من-نحن": "من نحن",
    الزراعة: "الزراعة",
    العقارات: "العقارات",
    المشاريع: "مشاريعنا",
    الاستثمار: "الاستثمار",
    الشراكات: "الشراكات",
    الأخبار: "الأخبار",
    "اتصل-بنا": "اتصل بنا",
  },
};

export default async function GenericPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string[] }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const key = slug.join("/");
  const divisionSlugs = ["agribusiness","agriculture","agro_processing","crop_production","fisheries","infrastructure","investment","partnerships","real_estate","shipping"];
  const projectPrefix = locale === "fr" ? "projets" : locale === "ar" ? "المشاريع" : "projects";
  const categoryDivision = slug.length === 2 && slug[0] === projectPrefix && divisionSlugs.includes(slug[1]) ? slug[1] : undefined;
  const isProjectsIndex = ["projets","projects","المشاريع"].includes(key);
  const title = categoryDivision ? (locale === "fr" ? "Projets · " : locale === "ar" ? "المشاريع · " : "Projects · ") + categoryDivision.replaceAll("_"," ") : titles[locale][key];
  if (!title) notFound();
  const t = dictionaries[locale];

  const descriptions: Record<Locale, Record<string, string>> = {
    fr: {
      "a-propos":"Un groupe engagé dans le développement agricole, immobilier et les partenariats stratégiques en Afrique.",
      agriculture:"Des perspectives agricoles responsables, structurées autour de la production, des infrastructures et des chaînes de valeur.",
      immobilier:"Une vision professionnelle du développement immobilier, du résidentiel aux projets mixtes.",
      projets:"Un portefeuille unique présenté avec transparence. Les projets publiés ont fait l’objet d’une vérification préalable.",
      investissement:"Des opportunités à étudier avec rigueur, transparence et accompagnement.",
      partenariats:"Collaborer sur des initiatives agricoles, immobilières, institutionnelles et internationales.",
      actualites:"Informations d’entreprise, analyses et communiqués officiels.",
      contact:"Nous répondre à vos demandes agricoles, immobilières, institutionnelles ou partenariales.",
    },
    en: {
      about:"A company committed to agricultural, real-estate and strategic development across Africa.",
      agriculture:"Responsible agricultural perspectives across production, infrastructure and value chains.",
      "real-estate":"A professional approach to residential, commercial and mixed-use development.",
      projects:"A single portfolio presented transparently. Published projects are verified before release.",
      investment:"Opportunities to assess with rigor, transparency and dedicated support.",
      partnerships:"Collaborate on agricultural, real-estate, institutional and international initiatives.",
      news:"Company updates, analysis and official announcements.",
      contact:"For agricultural, real-estate, institutional or partnership enquiries.",
    },
    ar: {
      "من-نحن":"شركة ملتزمة بالتنمية الزراعية والعقارية والشراكات الاستراتيجية في أفريقيا.",
      الزراعة:"رؤى زراعية مسؤولة تشمل الإنتاج والبنية التحتية وسلاسل القيمة.",
      العقارات:"نهج مهني لتطوير المشاريع السكنية والتجارية والمختلطة.",
      المشاريع:"محفظة موحّدة تُعرض بشفافية، وتخضع المشاريع المنشورة للتحقق قبل النشر.",
      الاستثمار:"فرص تُدرس بالصرامة والشفافية والدعم المتخصص.",
      الشراكات:"التعاون في المبادرات الزراعية والعقارية والمؤسسية والدولية.",
      الأخبار:"مستجدات الشركة والتحليلات والبيانات الرسمية.",
      "اتصل-بنا":"للاستفسارات الزراعية والعقارية والمؤسسية أو المتعلقة بالشراكات.",
    },
  };

  const formCategory = key.includes("parten") || key.includes("الشرا") ? "partnership" : key.includes("invest") || key.includes("الاست") ? "investment" : key.includes("contact") || key.includes("اتصل") ? "general" : "general";
  const showForm = ["contact","اتصل-بنا","partenariats","partnerships","الشراكات","investissement","investment","الاستثمار"].includes(key);

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <div className="kicker">AGRIPROSPÈRE</div>
          <h1>{title}</h1>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <ScrollReveal><div className="content-grid">
            <article className="content-card">
              <h2>{t.vision}</h2>
              <p>{descriptions[locale][key]}</p>
              {key === "projets" || key === "projects" || key === "المشاريع" ? (
                <span className="status">{locale === "fr" ? "Aucun projet vérifié publié à ce jour" : locale === "en" ? "No verified projects published yet" : "لا توجد مشاريع موثقة منشورة بعد"}</span>
              ) : null}
            </article>
            <article className="content-card">
              {showForm ? (
                <InquiryForm locale={locale} category={formCategory} />
              ) : (
                <>
                  <h2>{locale === "fr" ? "Contenu vérifié requis" : locale === "en" ? "Verified content required" : "مطلوب محتوى موثق"}</h2>
                  <p>{locale === "fr" ? "Cette section est structurée pour accueillir les informations approuvées par la direction. Aucun chiffre, document ou accomplissement non vérifié n’est présenté publiquement." : locale === "en" ? "This section is structured to publish information approved by management. No unverified figures, documents or achievements are presented publicly." : "هذه الصفحة جاهزة لنشر المعلومات المعتمدة من الإدارة، ولا يعرض أي رقم أو وثيقة أو إنجاز غير موثق."}</p>
                  <Link className="text-link" href={`/${locale}/${t.slugs[8]}`}>{t.nav[8]} →</Link>
                </>
              )}
            </article>
          </div></ScrollReveal>
          {["projets", "projects", "المشاريع"].includes(key) ? <PublishedPortfolio locale={locale} kind="projects" /> : null}
          {["actualites", "news", "الأخبار"].includes(key) ? <PublishedPortfolio locale={locale} kind="news" /> : null}
        </div>
      </section>
    </main>
  );
}
