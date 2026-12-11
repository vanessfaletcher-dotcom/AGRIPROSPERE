import { dictionaries, type Locale } from "@/lib/i18n";
import { ScrollReveal } from "@/components/ScrollReveal";
import { StoryJourney } from "@/components/StoryJourney";
import { CinematicMotion } from "@/components/CinematicMotion";

const divisions = [
  {
    image: "https://images.pexels.com/photos/28185416/pexels-photo-28185416.jpeg?auto=compress&cs=tinysrgb&w=1400",
    title: { fr: "Transport maritime et logistique", en: "Shipping and logistics", ar: "الشحن والخدمات اللوجستية" },
    copy: { fr: "Conteneurs, fret, stockage et circulation des marchandises au service des échanges régionaux et internationaux.", en: "Container freight, cargo handling, storage and the movement of goods across regional and international markets.", ar: "نقل الحاويات والبضائع والتخزين وحركة السلع عبر الأسواق الإقليمية والدولية." },
    href: 6,
  },
  {
    image: "https://images.pexels.com/photos/37201230/pexels-photo-37201230.jpeg?auto=compress&cs=tinysrgb&w=1400",
    title: { fr: "Production agricole", en: "Crop production", ar: "الإنتاج الزراعي" },
    copy: { fr: "Préparation des terres, mise en culture et développement de filières végétales adaptées aux territoires.", en: "Land preparation, planting and the development of crop-growing systems suited to local conditions.", ar: "تهيئة الأراضي والزراعة وتطوير سلاسل المحاصيل الملائمة للبيئة المحلية." },
    href: 2,
  },
  {
    image: "https://images.pexels.com/photos/32935254/pexels-photo-32935254.jpeg?auto=compress&cs=tinysrgb&w=1400",
    title: { fr: "Agriculture et agro-industrie", en: "Agriculture and agribusiness", ar: "الزراعة والصناعات الزراعية" },
    copy: { fr: "Relier les producteurs, les récoltes, les marchés et les opportunités de croissance agricole.", en: "Connecting farmers, harvests, markets and opportunities across the agricultural value chain.", ar: "ربط المزارعين والمحاصيل والأسواق وفرص النمو عبر سلسلة القيمة الزراعية." },
    href: 2,
  },
  {
    image: "https://images.pexels.com/photos/2889193/pexels-photo-2889193.jpeg?auto=compress&cs=tinysrgb&w=1400",
    title: { fr: "Transformation agroalimentaire", en: "Agro-processing", ar: "التصنيع الزراعي والغذائي" },
    copy: { fr: "Valoriser les récoltes par le tri, le conditionnement, la conservation et la transformation des produits agricoles.", en: "Adding value to harvests through sorting, packaging, preservation and food processing.", ar: "إضافة قيمة للمحاصيل عبر الفرز والتعبئة والحفظ والتصنيع الغذائي." },
    href: 2,
  },
  {
    image: "https://images.pexels.com/photos/36622005/pexels-photo-36622005.jpeg?auto=compress&cs=tinysrgb&w=1400",
    title: { fr: "Habitat et immobilier", en: "Housing and real estate", ar: "الإسكان والعقارات" },
    copy: { fr: "Développement résidentiel, habitat de qualité et projets immobiliers pensés pour durer.", en: "Residential development, quality housing and property projects designed for long-term value.", ar: "التطوير السكني والإسكان الجيد والمشاريع العقارية المصممة للاستدامة." },
    href: 3,
  },
  {
    image: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1400&q=88",
    title: { fr: "Investissement", en: "Investment", ar: "الاستثمار" },
    copy: { fr: "Identifier et structurer des opportunités avec une approche disciplinée et une vision de long terme.", en: "Identifying and structuring opportunities with a disciplined approach and a long-term perspective.", ar: "تحديد الفرص وهيكلتها بمنهج منضبط ورؤية طويلة الأمد." },
    href: 5,
  },
  {
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=88",
    title: { fr: "Partenariats stratégiques", en: "Strategic partnerships", ar: "الشراكات الاستراتيجية" },
    copy: { fr: "Construire des collaborations solides avec les acteurs publics, privés et communautaires.", en: "Building strong collaborations with public, private and community stakeholders.", ar: "بناء تعاون متين مع الجهات العامة والخاصة والمجتمعية." },
    href: 6,
  },
];

const concepts = [
  {
    number: "01",
    type: { fr: "CONCEPT LOGISTIQUE", en: "SHIPPING & LOGISTICS CONCEPT", ar: "مفهوم للشحن والخدمات اللوجستية" },
    title: { fr: "Le corridor portuaire", en: "The Port & Trade Gateway", ar: "بوابة الميناء والتجارة" },
    place: { fr: "Concept illustratif · Afrique centrale", en: "Illustrative concept · Central Africa", ar: "مفهوم توضيحي · أفريقيا الوسطى" },
    copy: { fr: "Une plateforme de conteneurs, de stockage et de coordination du fret reliant les producteurs aux marchés.", en: "A container, storage and freight-coordination platform connecting producers with regional and international markets.", ar: "منصة للحاويات والتخزين وتنسيق الشحن تربط المنتجين بالأسواق الإقليمية والدولية." },
    image: "https://images.pexels.com/photos/28185416/pexels-photo-28185416.jpeg?auto=compress&cs=tinysrgb&w=1600",
    size: "wide",
  },
  {
    number: "02",
    type: { fr: "CONCEPT DE PRODUCTION", en: "CROP PRODUCTION CONCEPT", ar: "مفهوم للإنتاج الزراعي" },
    title: { fr: "Les terres productives", en: "The Productive Fields", ar: "الحقول المنتجة" },
    place: { fr: "Concept illustratif · Bassin du Congo", en: "Illustrative concept · Congo Basin", ar: "مفهوم توضيحي · حوض الكونغو" },
    copy: { fr: "Un modèle de culture structuré autour de la préparation des sols, des semences, de la récolte et du stockage.", en: "A crop-production model built around land preparation, planting, harvesting and storage.", ar: "نموذج للإنتاج الزراعي يرتكز على تهيئة التربة والزراعة والحصاد والتخزين." },
    image: "https://images.pexels.com/photos/37201230/pexels-photo-37201230.jpeg?auto=compress&cs=tinysrgb&w=1200",
    size: "tall",
  },
  {
    number: "03",
    type: { fr: "CONCEPT AGRO-INDUSTRIEL", en: "AGRO-PROCESSING CONCEPT", ar: "مفهوم للتصنيع الزراعي" },
    title: { fr: "La maison de transformation", en: "The Processing House", ar: "مركز التحويل" },
    place: { fr: "Concept illustratif · Afrique centrale", en: "Illustrative concept · Central Africa", ar: "مفهوم توضيحي · أفريقيا الوسطى" },
    copy: { fr: "Un centre de tri, de conditionnement et de transformation pour rapprocher les récoltes des consommateurs.", en: "A sorting, packaging and processing center that brings harvests closer to consumers.", ar: "مركز للفرز والتعبئة والتصنيع يقرّب المحاصيل من المستهلكين." },
    image: "https://images.pexels.com/photos/2889193/pexels-photo-2889193.jpeg?auto=compress&cs=tinysrgb&w=1200",
    size: "tall",
  },
  {
    number: "04",
    type: { fr: "CONCEPT RÉSIDENTIEL", en: "HOUSING CONCEPT", ar: "مفهوم سكني" },
    title: { fr: "Les jardins urbains", en: "The Urban Gardens", ar: "الحدائق الحضرية" },
    place: { fr: "Concept illustratif · Brazzaville", en: "Illustrative concept · Brazzaville", ar: "مفهوم توضيحي · برازافيل" },
    copy: { fr: "Un quartier résidentiel associant logements contemporains, espaces verts et services de proximité.", en: "A residential district combining contemporary homes, green spaces and everyday services.", ar: "حي سكني يجمع بين المساكن المعاصرة والمساحات الخضراء والخدمات اليومية." },
    image: "https://images.pexels.com/photos/36622005/pexels-photo-36622005.jpeg?auto=compress&cs=tinysrgb&w=1200",
    size: "tall",
  },
];

export default async function HomePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = dictionaries[locale];
  const isFr = locale === "fr";
  const isAr = locale === "ar";
  const copy = (fr: string, en: string, ar: string) => isFr ? fr : isAr ? ar : en;

  return (
    <main>
      <CinematicMotion />
      <section className="hero">
        <div className="hero-image-note">{copy("Une vision. Plusieurs leviers. Un avenir commun.","One vision. Many levers. A shared future.","رؤية واحدة. روافع متعددة. ومستقبل مشترك.")}</div>
        <div className="container hero-inner">
          <div className="founded-note">{copy("ÉTABLIE EN 2015","ESTABLISHED IN 2015","تأسست عام 2015")} <span>·</span> {copy("UNE AMBITION AFRICAINE","AN AFRICAN AMBITION","طموح أفريقي")}</div><div className="eyebrow">{t.heroEyebrow}</div>
          <h1>{t.heroTitle[0]}<br /><em>{t.heroTitle[1]}</em></h1>
          <p className="hero-copy">{t.heroCopy}</p>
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
            <h2>{copy("Tout commence par une graine.","Every great thing starts with a seed.","كل شيء عظيم يبدأ ببذرة.")}</h2>
            <p>{copy("Cultiver. Transformer. Construire. Investir. Une vision qui relie les ressources, les savoir-faire et les opportunités.","Cultivate. Process. Build. Invest. A vision connecting resources, expertise and opportunity.","نزرع. نُحوّل. نبني. نستثمر. رؤية تربط الموارد والخبرات والفرص.")}</p>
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
            <h2 className="editorial-heading">{copy("Faire grandir les idées. Construire ce qui dure.","Growing ideas. Building what lasts.","ننمي الأفكار. ونبني ما يدوم.")}</h2>
          </ScrollReveal>
          <ScrollReveal delay={120}><div className="intro-copy">
            <p>{copy("Réunir les mondes de l’agriculture, de l’immobilier et de l’investissement pour imaginer des réponses concrètes aux ambitions du continent.","Bringing agriculture, real estate and investment together to shape practical responses to the continent’s ambitions.","نجمع الزراعة والعقارات والاستثمار لصياغة حلول عملية لطموحات القارة.")}</p>
            <a className="text-link" href={`/${locale}/${t.slugs[1]}`}>{t.about} ↗</a>
          </div></ScrollReveal>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <ScrollReveal><div className="section-heading"><div><div className="kicker">{copy("NOS MÉTIERS","WHAT WE DO","مجالات عملنا")}</div><h2>{t.divisionsTitle}</h2></div><span className="section-index">01 — 07</span></div></ScrollReveal>
          <div className="division-grid">
            {divisions.map((item, i) => <ScrollReveal key={item.href} delay={i * 100}>
              <a className="division-card" href={`/${locale}/${t.slugs[item.href]}`}>
                <div className="division-media" style={{ backgroundImage: `url("${item.image}")` }} />
                <div className="division-content"><span className="kicker">0{i + 1} / AGRIPROSPÈRE</span><h3>{item.title[locale]}</h3><p>{item.copy[locale]}</p><span className="text-link division-link">{t.divisionCta} ↗</span></div>
              </a>
            </ScrollReveal>)}
          </div>
        </div>
      </section>

      <section className="section concepts-section">
        <div className="container">
          <ScrollReveal><div className="section-heading"><div><div className="kicker">{copy("CONCEPTS DE DÉVELOPPEMENT","DEVELOPMENT CONCEPTS","مفاهيم تنموية")}</div><h2>{copy("Des ambitions à mettre en œuvre.","Ambitions ready to take shape.","طموحات قابلة للتحقق.")}</h2></div><p className="section-aside">{copy("Des pistes visuelles pour illustrer les secteurs et les types de projets envisageables.","Illustrative directions showing the sectors and types of projects the company may pursue.","تصورات بصرية توضح القطاعات وأنواع المشاريع الممكنة.")}</p></div></ScrollReveal>
          <div className="concept-grid">
            {concepts.map((item, i) => <ScrollReveal key={item.number} delay={i * 90} className={`concept-wrap concept-${item.size}`}>
              <article className="concept-card">
                <div className="concept-photo" style={{ backgroundImage: `url("${item.image}")` }} />
                <div className="concept-shade" />
                <div className="concept-top"><span>{item.number} / 03</span><span className="demo-tag">{copy("CONCEPT ILLUSTRATIF","ILLUSTRATIVE CONCEPT","مفهوم توضيحي")}</span></div>
                <div className="concept-info"><span className="kicker">{item.type[locale]}</span><h3>{item.title[locale]}</h3><p>{item.copy[locale]}</p><small>{item.place[locale]}</small></div>
              </article>
            </ScrollReveal>)}
          </div>
          <p className="demo-disclaimer">{copy("Ces concepts et visuels sont des exemples de présentation. Ils ne représentent pas des projets réalisés ou actuellement confirmés par AGRIPROSPÈRE.","These concepts and photographs are illustrative placeholders, not completed or currently confirmed AGRIPROSPÈRE projects.","هذه المفاهيم والصور أمثلة توضيحية وليست مشاريع منفذة أو مؤكدة حاليًا من AGRIPROSPÈRE.")}</p>
        </div>
      </section>



      <section className="section section-dark">
        <div className="container">
          <ScrollReveal><div className="section-heading"><div><div className="kicker">{copy("NOS ENGAGEMENTS","OUR PRINCIPLES","مبادئنا")}</div><h2>{copy("La confiance se construit.","Trust is built.","الثقة تُبنى.")}</h2></div></div></ScrollReveal>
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

      <section className="cta-band"><div className="kicker">{copy("ET SI NOUS BÂTISSIONS ENSEMBLE ?","WHAT COULD WE BUILD TOGETHER?","ماذا يمكننا أن نبني معاً؟")}</div><h2>{copy("Les grandes transformations commencent par une conversation.","Big transformations begin with a conversation.","التحولات الكبرى تبدأ بحوار.")}</h2><div className="cta-band-actions"><a className="cta" href={`/${locale}/${t.slugs[8]}`}>{copy("Parlons de votre projet","Let’s talk about your project","لنتحدث عن مشروعك")} ↗</a><a className="cta cta-light" href={`/${locale}/${t.slugs[6]}`}>{t.partner} ↗</a></div></section>
    </main>
  );
}
