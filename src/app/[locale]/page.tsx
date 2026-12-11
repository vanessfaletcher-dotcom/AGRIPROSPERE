import { dictionaries, type Locale } from "@/lib/i18n";

const divisions = [
  {
    number: "01",
    image: "https://images.unsplash.com/photo-1499529112087-3cb3b73eer9d?auto=format&fit=crop&w=1400&q=85",
    title: { en: "Agriculture", fr: "Agriculture", ar: "الزراعة" },
    copy: {
      en: "Cultivating productive land, strengthening agricultural value chains and supporting responsible food systems.",
      fr: "Valoriser les terres agricoles, renforcer les chaînes de valeur et soutenir des systèmes alimentaires responsables.",
      ar: "تطوير الأراضي الزراعية وتعزيز سلاسل القيمة ودعم النظم الغذائية المسؤولة.",
    },
    tag: { en: "Land • Crops • Food systems", fr: "Terres • Cultures • Filières", ar: "الأراضي • المحاصيل • الغذاء" },
  },
  {
    number: "02",
    image: "https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1400&q=85",
    title: { en: "Production & processing", fr: "Production et transformation", ar: "الإنتاج والتصنيع الزراعي" },
    copy: {
      en: "From farm production to post-harvest handling, processing facilities and value-added agricultural products.",
      fr: "De la production agricole à la manutention après récolte, aux unités de transformation et aux produits à valeur ajoutée.",
      ar: "من الإنتاج الزراعي إلى ما بعد الحصاد ومرافق التصنيع والمنتجات الزراعية ذات القيمة المضافة.",
    },
    tag: { en: "Farms • Processing • Supply", fr: "Fermes • Transformation • Approvisionnement", ar: "المزارع • التصنيع • الإمداد" },
  },
  {
    number: "03",
    image: "https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=1400&q=85",
    title: { en: "Shipping & logistics", fr: "Transport maritime et logistique", ar: "الشحن والخدمات اللوجستية" },
    copy: {
      en: "Connecting markets through container shipping, cargo handling, freight coordination and dependable logistics.",
      fr: "Relier les marchés grâce au transport conteneurisé, à la manutention des marchandises et à une logistique fiable.",
      ar: "ربط الأسواق عبر شحن الحاويات ومناولة البضائع وتنسيق النقل والخدمات اللوجستية.",
    },
    tag: { en: "Containers • Cargo • Trade", fr: "Conteneurs • Fret • Commerce", ar: "الحاويات • الشحن • التجارة" },
  },
  {
    number: "04",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
    title: { en: "Housing & real estate", fr: "Habitat et immobilier", ar: "الإسكان والعقارات" },
    copy: {
      en: "Exploring residential, commercial and mixed-use property opportunities with a focus on quality and lasting value.",
      fr: "Développer des opportunités résidentielles, commerciales et mixtes axées sur la qualité et la valeur durable.",
      ar: "استكشاف فرص سكنية وتجارية ومتعددة الاستخدامات مع التركيز على الجودة والقيمة المستدامة.",
    },
    tag: { en: "Residential • Commercial • Development", fr: "Résidentiel • Commercial • Développement", ar: "سكني • تجاري • تطوير" },
  },
  {
    number: "05",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85",
    title: { en: "Investment & partnerships", fr: "Investissement et partenariats", ar: "الاستثمار والشراكات" },
    copy: {
      en: "Building strategic relationships and evaluating opportunities that support long-term enterprise and regional growth.",
      fr: "Construire des relations stratégiques et étudier des opportunités favorisant la croissance à long terme.",
      ar: "بناء علاقات استراتيجية ودراسة فرص تدعم نمو الأعمال والتنمية الإقليمية على المدى الطويل.",
    },
    tag: { en: "Capital • Collaboration • Growth", fr: "Capital • Collaboration • Croissance", ar: "رأس المال • التعاون • النمو" },
  },
] as const;

const concepts = [
  {
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1100&q=85",
    category: { en: "Agriculture concept", fr: "Concept agricole", ar: "تصور زراعي" },
    title: { en: "Integrated crop development", fr: "Développement intégré des cultures", ar: "تطوير متكامل للمحاصيل" },
    copy: { en: "An illustrative direction for a future crop-production programme. Location, scale and delivery details to be confirmed.", fr: "Une orientation illustrative pour un futur programme de production végétale. Le lieu, l’échelle et les modalités restent à confirmer.", ar: "تصور توضيحي لبرنامج مستقبلي لإنتاج المحاصيل. الموقع والحجم وتفاصيل التنفيذ قيد التأكيد." },
  },
  {
    image: "https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1100&q=85",
    category: { en: "Agro-processing concept", fr: "Concept agro-industriel", ar: "تصور للتصنيع الزراعي" },
    title: { en: "Farm-to-market processing", fr: "Transformation de la ferme au marché", ar: "التصنيع من المزرعة إلى السوق" },
    copy: { en: "An illustrative processing and packaging facility concept. No operating facility is being represented.", fr: "Un concept illustratif d’unité de transformation et de conditionnement. Aucune installation opérationnelle n’est revendiquée.", ar: "تصور توضيحي لمنشأة معالجة وتعبئة. لا يُدّعى وجود منشأة تشغيلية حالياً." },
  },
  {
    image: "https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=1100&q=85",
    category: { en: "Logistics concept", fr: "Concept logistique", ar: "تصور لوجستي" },
    title: { en: "Container freight connection", fr: "Connexion de fret conteneurisé", ar: "ربط شحن الحاويات" },
    copy: { en: "An illustrative shipping and cargo coordination concept connecting suppliers and markets.", fr: "Un concept illustratif de transport maritime et de coordination du fret reliant fournisseurs et marchés.", ar: "تصور توضيحي للشحن وتنسيق البضائع بين الموردين والأسواق." },
  },
  {
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1100&q=85",
    category: { en: "Real estate concept", fr: "Concept immobilier", ar: "تصور عقاري" },
    title: { en: "Contemporary residential community", fr: "Communauté résidentielle contemporaine", ar: "مجتمع سكني معاصر" },
    copy: { en: "An illustrative housing development direction. Site, approvals, budget and project status are not yet supplied.", fr: "Une orientation illustrative de développement résidentiel. Le site, les autorisations, le budget et le statut restent à fournir.", ar: "تصور توضيحي لمشروع إسكان. لم يتم تقديم الموقع أو الموافقات أو الميزانية أو حالة المشروع." },
  },
] as const;

export default async function HomePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = dictionaries[locale];
  const isFr = locale === "fr";
  const isAr = locale === "ar";
  const copy = {
    eyebrow: isFr ? "Depuis 2015 • Développement multisectoriel" : isAr ? "منذ 2015 • تنمية متعددة القطاعات" : "Since 2015 • Multi-sector development",
    titleA: isFr ? "Relier les ressources." : isAr ? "نربط الموارد." : "Connecting resources.",
    titleB: isFr ? "Créer de la valeur." : isAr ? "ونصنع القيمة." : "Creating value.",
    hero: isFr
      ? "AGRIPROSPÈRE développe des perspectives dans l’agriculture, la production, le transport maritime, l’immobilier et l’investissement."
      : isAr
        ? "تعمل AGRIPROSPÈRE على تطوير الفرص في الزراعة والإنتاج والشحن البحري والعقارات والاستثمار."
        : "AGRIPROSPÈRE explores opportunities across agriculture, production, shipping, real estate and investment.",
    explore: isFr ? "Explorer nos activités" : isAr ? "استكشف أنشطتنا" : "Explore our sectors",
    contact: isFr ? "Parler avec notre équipe" : isAr ? "تواصل مع فريقنا" : "Talk to our team",
    sectors: isFr ? "Nos secteurs d’activité" : isAr ? "قطاعات أعمالنا" : "Our areas of activity",
    sectorsIntro: isFr ? "Des activités complémentaires, réunies par une même ambition de développement." : isAr ? "أنشطة متكاملة تجمعها رؤية واحدة للتنمية." : "Complementary areas of activity, brought together by a shared ambition for development.",
    portfolio: isFr ? "Aperçu du portefeuille" : isAr ? "لمحة عن محفظة الأعمال" : "Portfolio preview",
    portfolioIntro: isFr ? "Des concepts visuels pour illustrer les types d’initiatives que l’entreprise souhaite présenter. Les projets réels seront ajoutés après validation." : isAr ? "نماذج بصرية توضح أنواع المبادرات التي يمكن عرضها. ستضاف المشاريع الفعلية بعد التحقق منها." : "Visual concepts showing the kinds of initiatives the company may present. Verified real projects can replace these examples later.",
    conceptLabel: isFr ? "Concept illustratif • Non présenté comme projet réalisé" : isAr ? "تصور توضيحي • ليس مشروعاً منفذاً" : "Illustrative concept • Not presented as a completed project",
    since: isFr ? "Années d’expérience depuis la création" : isAr ? "عاماً منذ التأسيس" : "Years since establishment",
    years: isFr ? "Fondée en 2015" : isAr ? "تأسست عام 2015" : "Established in 2015",
    ctaTitle: isFr ? "Construisons des opportunités durables." : isAr ? "لنبنِ فرصاً مستدامة." : "Let’s build lasting opportunities.",
    ctaCopy: isFr ? "Échangeons sur vos besoins, vos projets et les possibilités de partenariat." : isAr ? "لنتحدث عن احتياجاتكم ومشاريعكم وفرص الشراكة." : "Let’s discuss your needs, projects and potential partnerships.",
    view: isFr ? "En savoir plus" : isAr ? "اكتشف المزيد" : "Discover more",
  };

  return (
    <main>
      <section className="hero">
        <div className="container hero-inner">
          <div className="eyebrow">{copy.eyebrow}</div>
          <h1>{copy.titleA}<br /><em>{copy.titleB}</em></h1>
          <p className="hero-copy">{copy.hero}</p>
          <div className="hero-actions">
            <a className="cta" href="#sectors">{copy.explore}</a>
            <a className="cta cta-light" href={`/${locale}/${t.slugs[8]}`}>{copy.contact} ↗</a>
          </div>
        </div>
        <div className="floating-panel">
          <strong>2015</strong>
          <span>{copy.years}</span>
        </div>
      </section>

      <section className="section" id="sectors">
        <div className="container">
          <div className="section-heading">
            <div>
              <div className="kicker">AGRIPROSPÈRE</div>
              <h2>{copy.sectors}</h2>
            </div>
            <p style={{ maxWidth: 430, lineHeight: 1.7 }}>{copy.sectorsIntro}</p>
          </div>
          <div className="division-grid">
            {divisions.map((item) => (
              <article className="division-card" key={item.number} style={{ backgroundImage: `url("${item.image}")` }}>
                <div className="division-media" style={{ backgroundImage: `url("${item.image}")` }} />
                <div className="division-content">
                  <span className="kicker">{item.number} / {item.tag[locale]}</span>
                  <h3>{item.title[locale]}</h3>
                  <p>{item.copy[locale]}</p>
                  <a className="text-link" style={{ color: "white", borderColor: "var(--gold)" }} href={`/${locale}/${t.slugs[item.number === "04" ? 3 : item.number === "05" ? 5 : 2]}`}>{copy.view} →</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-heading">
            <div>
              <div className="kicker">{copy.portfolio}</div>
              <h2>{isFr ? "Des idées aux initiatives." : isAr ? "من الأفكار إلى المبادرات." : "From ideas to initiatives."}</h2>
              <p style={{ maxWidth: 650, lineHeight: 1.7 }}>{copy.portfolioIntro}</p>
            </div>
          </div>
          <div className="project-grid">
            {concepts.map((item) => (
              <article className="project-card" key={item.title.en}>
                <div className="project-image" style={{ backgroundImage: `url("${item.image}")` }} />
                <div className="project-body">
                  <div className="project-meta">{item.category[locale]}</div>
                  <h3>{item.title[locale]}</h3>
                  <p>{item.copy[locale]}</p>
                  <span className="status">{copy.conceptLabel}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container intro-grid">
          <div>
            <div className="kicker">{copy.years}</div>
            <h2 style={{ fontFamily: "Georgia,serif", fontSize: "clamp(42px,5vw,68px)", lineHeight: 1, margin: "14px 0" }}>{isFr ? "Une ambition tournée vers demain." : isAr ? "طموح يتطلع إلى المستقبل." : "An ambition shaped around tomorrow."}</h2>
          </div>
          <div>
            <p style={{ color: "rgba(255,255,255,.78)", lineHeight: 1.8, fontSize: 19 }}>{isFr ? "Depuis 2015, AGRIPROSPÈRE porte une ambition de développement à travers plusieurs secteurs. Cette présentation donne un aperçu de ses domaines d’intérêt ; les références, réalisations et données détaillées seront intégrées au fur et à mesure de leur validation." : isAr ? "منذ عام 2015، تحمل AGRIPROSPÈRE رؤية للتنمية عبر قطاعات متعددة. تقدم هذه الصفحة لمحة عن مجالات اهتمامها، وستضاف المراجع والإنجازات والبيانات التفصيلية بعد التحقق منها." : "Since 2015, AGRIPROSPÈRE has pursued a multi-sector development ambition. This presentation introduces its areas of interest; references, completed work and detailed project information will be added as they are verified."}</p>
            <a className="cta" href={`/${locale}/${t.slugs[1]}`}>{t.about} →</a>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="kicker">{isFr ? "Partenariats" : isAr ? "الشراكات" : "Partnerships"}</div>
        <h2>{copy.ctaTitle}</h2>
        <p style={{ maxWidth: 620, margin: "0 auto 28px", color: "rgba(255,255,255,.75)", lineHeight: 1.7 }}>{copy.ctaCopy}</p>
        <div className="cta-band-actions">
          <a className="cta" href={`/${locale}/${t.slugs[8]}`}>{copy.contact}</a>
          <a className="cta cta-light" href={`/${locale}/${t.slugs[6]}`}>{t.partner}</a>
        </div>
      </section>
    </main>
  );
}
