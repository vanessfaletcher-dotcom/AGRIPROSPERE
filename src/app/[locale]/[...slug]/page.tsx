import { notFound } from "next/navigation";
import Link from "next/link";
import { InquiryForm } from "@/components/InquiryForm";
import { PublishedPortfolio } from "@/components/PublishedPortfolio";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ClientReviewsSection } from "@/components/ClientReviewsSection";
import { dictionaries, isLocale, type Locale } from "@/lib/i18n";

const pageTitles: Record<Locale, Record<string, string>> = {
  fr: { "a-propos":"À propos", agriculture:"Agriculture", immobilier:"Immobilier", projets:"Nos projets", investissement:"Investissement", partenariats:"Partenariats", actualites:"Actualités", contact:"Contact" },
  en: { about:"About", agriculture:"Agriculture", "real-estate":"Real estate", projects:"Company Projects", investment:"Investment", partnerships:"Partnerships", news:"News", contact:"Contact" },
  ar: { "من-نحن":"من نحن", الزراعة:"الزراعة", العقارات:"العقارات", المشاريع:"مشاريع الشركة", الاستثمار:"الاستثمار", الشراكات:"الشراكات", الأخبار:"الأخبار", "اتصل-بنا":"اتصل بنا" },
};

const categorySlugs = ["agribusiness","agriculture","agro_processing","crop_production","fisheries","infrastructure","investment","partnerships","real_estate","shipping"];
const divisionTitles: Record<Locale, Record<string, string>> = {
  en: { agribusiness: "Agribusiness", agriculture: "Agriculture", agro_processing: "Agro-processing", crop_production: "Crop production", fisheries: "Fisheries and aquaculture", infrastructure: "Infrastructure", investment: "Investment", partnerships: "Partnerships", real_estate: "Real estate", shipping: "Shipping and logistics" },
  fr: { agribusiness: "Agro-industrie", agriculture: "Agriculture", agro_processing: "Transformation agroalimentaire", crop_production: "Production végétale", fisheries: "Pêche et aquaculture", infrastructure: "Infrastructures", investment: "Investissement", partnerships: "Partenariats", real_estate: "Immobilier", shipping: "Transport et logistique" },
  ar: { agribusiness: "الأعمال الزراعية", agriculture: "الزراعة", agro_processing: "التصنيع الزراعي والغذائي", crop_production: "الإنتاج النباتي", fisheries: "مصايد الأسماك والاستزراع المائي", infrastructure: "البنية التحتية", investment: "الاستثمار", partnerships: "الشراكات", real_estate: "العقارات", shipping: "الشحن والخدمات اللوجستية" },
};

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
    ? (locale === "fr" ? "Projets · " : locale === "ar" ? "مشاريع · " : "Projects · ") + divisionTitles[locale][categoryDivision]
    : pageTitles[locale][key];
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
              <div className="about-opening-visual" aria-label={locale === "fr" ? "Paysage agricole au lever du soleil" : locale === "ar" ? "منظر زراعي عند شروق الشمس" : "Agricultural landscape at sunrise"}>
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
              <div className="about-belief-image"><div className="about-belief-stamp">{locale === "fr" ? <>CULTIVER<br/>AVEC<br/>SENS</> : locale === "ar" ? <>نزرع<br/>بهدف<br/>واضح</> : <>GROW<br/>WITH<br/>PURPOSE</>}</div></div>
              <div className="about-belief-copy"><ScrollReveal><span className="about-overline">{locale === "fr" ? "CE QUI NOUS GUIDE" : locale === "ar" ? "ما يوجهنا" : "WHAT GUIDES US"}</span>
                <h2>{locale === "fr" ? "Le progrès se construit avec intention." : locale === "ar" ? "التقدم يُبنى برؤية وهدف." : "Progress is built with intention."}</h2>
                <div className="about-value-row"><b>01</b><div><strong>{locale === "fr" ? "Vision à long terme" : locale === "ar" ? "رؤية طويلة الأمد" : "Long-term thinking"}</strong><p>{locale === "fr" ? "Privilégier les fondations solides et la valeur durable." : locale === "ar" ? "إعطاء الأولوية للأسس المتينة والقيمة المستدامة." : "Prioritising strong foundations and lasting value."}</p></div></div>
                <div className="about-value-row"><b>02</b><div><strong>{locale === "fr" ? "Partenariats utiles" : locale === "ar" ? "شراكات فعالة" : "Purposeful partnerships"}</strong><p>{locale === "fr" ? "Relier les bonnes expertises autour d’objectifs communs." : locale === "ar" ? "ربط الخبرات المناسبة حول أهداف مشتركة." : "Bringing the right expertise together around shared goals."}</p></div></div>
                <div className="about-value-row"><b>03</b><div><strong>{locale === "fr" ? "Développement responsable" : locale === "ar" ? "تنمية مسؤولة" : "Responsible development"}</strong><p>{locale === "fr" ? "Considérer les réalités locales et les perspectives futures." : locale === "ar" ? "مراعاة الواقع المحلي وآفاق المستقبل." : "Respecting local realities and future opportunities."}</p></div></div>
              </ScrollReveal></div>
            </section>
            <section className="about-film-section">
              <div className="about-section-heading"><ScrollReveal><span className="about-overline">{locale === "fr" ? "LE TERRAIN EN IMAGES" : locale === "ar" ? "مشاهد من الميدان" : "FIELD STORIES IN MOTION"}</span><h2>{locale === "fr" ? "Des idées qui prennent vie." : locale === "ar" ? "أفكار تتحول إلى واقع." : "Ideas brought to life."}</h2><p>{locale === "fr" ? "Une sélection de documentaires et de ressources vidéo sur les filières agricoles, la transformation et les infrastructures en Afrique." : locale === "ar" ? "مجموعة مختارة من الأفلام والموارد المرئية حول الزراعة والتصنيع والبنية التحتية في أفريقيا." : "A curated selection of documentaries and video resources on African agriculture, processing and infrastructure."}</p></ScrollReveal></div>
              <div className="about-film-grid">
                {[
                  {id:"JFaRs8L8QnY",category:{en:"AGROFORESTRY · TANZANIA",fr:"AGROFORESTERIE · TANZANIE",ar:"الحراجة الزراعية · تنزانيا"},title:{en:"Kihamba agroforestry and resilient farming",fr:"Agroforesterie kihamba et agriculture résiliente",ar:"نظام كيها مب الزراعي والغابات والزراعة المرنة"},description:{en:"A documentary look at a traditional multi-layer farming system.",fr:"Un documentaire consacré à un système agricole traditionnel à plusieurs strates.",ar:"فيلم وثائقي عن نظام زراعي تقليدي متعدد الطبقات."}},
                  {id:"yVhXhtpIRfM",category:{en:"RURAL INFRASTRUCTURE · DR CONGO",fr:"INFRASTRUCTURES RURALES · RD CONGO",ar:"البنية التحتية الريفية · جمهورية الكونغو الديمقراطية"},title:{en:"Roads and bridges strengthening rural connections",fr:"Des routes et des ponts pour renforcer les liaisons rurales",ar:"طرق وجسور لتعزيز الترابط في المناطق الريفية"},description:{en:"A documentary on road, bridge and drainage improvements supporting rural connectivity.",fr:"Un reportage sur l’amélioration des routes, des ponts et du drainage au service de la connectivité rurale.",ar:"فيلم وثائقي عن تحسين الطرق والجسور وتصريف المياه لدعم الترابط في المناطق الريفية."}},
                  {id:"Re_NbJHOrmk",category:{en:"AGRO-PROCESSING · BENIN",fr:"TRANSFORMATION AGROALIMENTAIRE · BÉNIN",ar:"التصنيع الزراعي والغذائي · بنين"},title:{en:"Palm oil production and local enterprise",fr:"Production d’huile de palme et entreprises locales",ar:"إنتاج زيت النخيل والمشروعات المحلية"},description:{en:"A documentary on smallholder harvesting and artisanal processing.",fr:"Un documentaire sur la récolte des petits producteurs et la transformation artisanale.",ar:"فيلم وثائقي عن حصاد صغار المنتجين والتصنيع الحرفي."}}
                ].map((film,i)=><ScrollReveal key={film.id} delay={i*90}><article className="about-film-card"><div className="about-film-frame"><iframe src={`https://www.youtube-nocookie.com/embed/${film.id}`} title={film.title[locale]} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/></div><div className="about-film-copy"><span>{film.category[locale]}</span><h3>{film.title[locale]}</h3><p>{film.description[locale]}</p></div></article></ScrollReveal>)}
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
                <a href="tel:+15867010681">+1 (586) 701-0681</a>
                <a href="https://wa.me/15867010681" target="_blank" rel="noreferrer">{locale === "fr" ? "Écrivez-nous sur WhatsApp" : locale === "ar" ? "راسلنا عبر واتساب" : "Message us on WhatsApp"} ↗</a>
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
