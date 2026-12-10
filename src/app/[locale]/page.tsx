import { dictionaries, type Locale } from "@/lib/i18n";

const divisions = [
  {
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1200&q=82",
    title: { fr: "Agriculture et agro-industrie", en: "Agriculture and agribusiness", ar: "الزراعة والصناعات الزراعية" },
    copy: { fr: "Développement de solutions agricoles responsables et de chaînes de valeur durables.", en: "Responsible agricultural solutions and sustainable value-chain development.", ar: "تطوير حلول زراعية مسؤولة وسلاسل قيمة مستدامة." },
  },
  {
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=82",
    title: { fr: "Immobilier et développement", en: "Real estate and development", ar: "العقارات والتطوير" },
    copy: { fr: "Conception de projets immobiliers orientés vers les usages, la qualité et la durée.", en: "Property projects designed around use, quality and long-term value.", ar: "مشاريع عقارية مصممة للاستخدام والجودة والقيمة طويلة الأمد." },
  },
  {
    image: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=82",
    title: { fr: "Investissement et partenariats", en: "Investment and partnerships", ar: "الاستثمار والشراكات" },
    copy: { fr: "Structuration de collaborations stratégiques sur les marchés africains.", en: "Structuring strategic collaborations across African markets.", ar: "بناء تعاونات استراتيجية عبر الأسواق الأفريقية." },
  },
];

export default async function HomePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = dictionaries[locale];
  return (
    <main>
      <section className="hero">
        <div className="container hero-inner">
          <div className="eyebrow">{t.heroEyebrow}</div>
          <h1>{t.heroTitle[0]}<br /><em>{t.heroTitle[1]}</em></h1>
          <p className="hero-copy">{t.heroCopy}</p>
          <div className="hero-actions">
            <a className="cta" href={`/${locale}/${t.slugs[4]}`}>{t.projects}</a>
            <a className="cta cta-light" href={`/${locale}/${t.slugs[6]}`}>{t.partner} ↗</a>
          </div>
        </div>
        <div className="floating-panel">
          <strong>4</strong>
          <span>{locale === "fr" ? "Domaines d’ambition reliés" : locale === "en" ? "Connected areas of ambition" : "مجالات طموح مترابطة"}</span>
        </div>
      </section>

      <section className="section">
        <div className="container intro-grid">
          <div>
            <div className="kicker">{locale === "fr" ? "AGRIPROSPÈRE" : "AGRIPROSPÈRE"}</div>
            <h2 style={{ fontFamily:"Georgia,serif",fontSize:"clamp(42px,5vw,64px)",lineHeight:1,margin:"14px 0" }}>{t.vision}</h2>
          </div>
          <div>
            <p>{locale === "fr" ? "Réunir des expertises agricoles, immobilières et financières pour bâtir des opportunités cohérentes, responsables et adaptées aux réalités africaines." : locale === "en" ? "Bringing together agricultural, real-estate and financial expertise to build coherent, responsible opportunities adapted to African realities." : "جمع الخبرات الزراعية والعقارية والمالية لبناء فرص متماسكة ومسؤولة ومناسبة للواقع الأفريقي."}</p>
            <a className="text-link" href={`/${locale}/${t.slugs[1]}`}>{t.about} →</a>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-heading">
            <h2>{t.divisionsTitle}</h2>
          </div>
          <div className="division-grid">
            {divisions.map((item, i) => (
              <a key={i} className="division-card" href={`/${locale}/${i === 0 ? t.slugs[2] : i === 1 ? t.slugs[3] : t.slugs[5]}`}>
                <div className="division-media" style={{ backgroundImage:`url("${item.image}")` }} />
                <div className="division-content">
                  <span className="kicker">0{i + 1}</span>
                  <h3>{item.title[locale]}</h3>
                  <p>{item.copy[locale]}</p>
                  <span className="text-link" style={{ color:"white",borderColor:"var(--gold)" }}>{t.divisionCta} →</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <div className="kicker">{locale === "fr" ? "Portefeuille" : locale === "en" ? "Portfolio" : "محفظة الأعمال"}</div>
              <h2>{locale === "fr" ? "Nos projets" : locale === "en" ? "Our projects" : "مشاريعنا"}</h2>
            </div>
            <a className="text-link" href={`/${locale}/${t.slugs[4]}`}>{locale === "fr" ? "Voir tous les projets" : locale === "en" ? "View all projects" : "عرض جميع المشاريع"} →</a>
          </div>
          <div className="project-grid">
            {[1,2,3].map((item) => (
              <article className="project-card" key={item}>
                <div className="project-image" style={{ backgroundImage:`linear-gradient(135deg,rgba(18,59,42,.1),rgba(10,37,27,.2)),url("https://images.unsplash.com/photo-${item === 1 ? "1500382017468-9049fed747ef" : item === 2 ? "1486406146926-c627a92ad1ab" : "1500530855697-b586d89ba3ee"}?auto=format&fit=crop&w=900&q=80)"` }} />
                <div className="project-body">
                  <div className="project-meta">{locale === "fr" ? "Informations à venir" : locale === "en" ? "Information to follow" : "المعلومات قادمة"}</div>
                  <h3>{locale === "fr" ? "Portefeuille à documenter" : locale === "en" ? "Portfolio to be documented" : "محفظة تنتظر التوثيق"} {item}</h3>
                  <p>{locale === "fr" ? "Les projets publiés seront vérifiés avant toute diffusion." : locale === "en" ? "Published projects will be verified before publication." : "سيتم التحقق من المشاريع المنشورة قبل عرضها."}</p>
                  <span className="status">{locale === "fr" ? "Données requises" : locale === "en" ? "Data required" : "بيانات مطلوبة"}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div className="section-heading">
            <h2>{locale === "fr" ? "Pourquoi AGRIPROSPÈRE ?" : locale === "en" ? "Why AGRIPROSPÈRE?" : "لماذا AGRIPROSPÈRE؟"}</h2>
          </div>
          <div className="principle-grid">
            {[
              [locale === "fr"?"Développement responsable":"Responsible development","01"],
              [locale === "fr"?"Création de valeur":"Long-term value","02"],
              [locale === "fr"?"Partenariats stratégiques":"Strategic partnerships","03"],
              [locale === "fr"?"Ambition africaine":"African ambition","04"],
            ].map(([title,number], i) => (
              <article className="principle" key={i}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{locale === "fr" ? "Une approche structurée autour des besoins réels, de la transparence et de la durée." : locale === "en" ? "A structured approach based on real needs, transparency and long-term commitment." : "نهج منظم يقوم على الاحتياجات الحقيقية والشفافية والأثر طويل الأمد."}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="kicker">{locale === "fr" ? "Ensemble" : locale === "en" ? "Together" : "معاً"}</div>
        <h2>{locale === "fr" ? "Construisons ensemble les opportunités de demain." : locale === "en" ? "Let us build tomorrow’s opportunities together." : "لنبنِ معاً فرص الغد."}</h2>
        <div className="cta-band-actions">
          <a className="cta" href={`/${locale}/${t.slugs[8]}`}>{locale === "fr" ? "Nous contacter" : locale === "en" ? "Contact us" : "اتصل بنا"}</a>
          <a className="cta cta-light" href={`/${locale}/${t.slugs[6]}`}>{locale === "fr" ? "Proposer un partenariat" : locale === "en" ? "Propose a partnership" : "اقترح شراكة"}</a>
        </div>
      </section>
    </main>
  );
}
