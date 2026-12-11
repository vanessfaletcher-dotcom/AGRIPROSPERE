import { dictionaries, type Locale } from "@/lib/i18n";
import { ScrollReveal } from "@/components/ScrollReveal";
import { StoryJourney } from "@/components/StoryJourney";
import { CinematicMotion } from "@/components/CinematicMotion";

const divisions = [
  {
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1400&q=88",
    title: { fr: "Agriculture et agro-industrie", en: "Agriculture and agribusiness", ar: "الزراعة والصناعات الزراعية" },
    copy: { fr: "Des champs aux chaînes de transformation : imaginer une agriculture productive et durable.", en: "From field to processing line: imagining productive, resilient agriculture.", ar: "من الحقول إلى خطوط التحويل: تصور زراعة منتجة ومستدامة." },
    href: 2,
  },
  {
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=88",
    title: { fr: "Immobilier et développement", en: "Real estate and development", ar: "العقارات والتطوير" },
    copy: { fr: "Des lieux conçus pour connecter les personnes, les entreprises et les territoires.", en: "Places designed to connect people, businesses and communities.", ar: "مساحات مصممة لربط الناس والشركات والمجتمعات." },
    href: 3,
  },
  {
    image: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1400&q=88",
    title: { fr: "Investissement et partenariats", en: "Investment and partnerships", ar: "الاستثمار والشراكات" },
    copy: { fr: "Des alliances structurées autour d’une ambition commune et d’une vision de long terme.", en: "Partnerships built around shared ambition and a long-term view.", ar: "شراكات تقوم على طموح مشترك ورؤية طويلة الأمد." },
    href: 5,
  },
];

const concepts = [
  {
    number: "01",
    type: { fr: "CONCEPT AGRICOLE", en: "AGRICULTURE CONCEPT", ar: "مفهوم زراعي" },
    title: { fr: "Le corridor des récoltes", en: "The Harvest Corridor", ar: "ممر الحصاد" },
    place: { fr: "Vision conceptuelle · Bassin du Congo", en: "Concept vision · Congo Basin", ar: "رؤية تصورية · حوض الكونغو" },
    copy: { fr: "Un modèle intégré reliant production, stockage, logistique et transformation agroalimentaire.", en: "An integrated model connecting cultivation, storage, logistics and food processing.", ar: "نموذج متكامل يربط الإنتاج والتخزين والخدمات اللوجستية والتصنيع الغذائي." },
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1500&q=88",
    size: "wide",
  },
  {
    number: "02",
    type: { fr: "CONCEPT IMMOBILIER", en: "REAL ESTATE CONCEPT", ar: "مفهوم عقاري" },
    title: { fr: "Les jardins urbains", en: "The Urban Gardens", ar: "الحدائق الحضرية" },
    place: { fr: "Vision conceptuelle · Brazzaville", en: "Concept vision · Brazzaville", ar: "رؤية تصورية · برازافيل" },
    copy: { fr: "Un quartier mixte associant habitat contemporain, espaces verts et services de proximité.", en: "A mixed-use district bringing together contemporary homes, green spaces and everyday services.", ar: "حي متعدد الاستخدامات يجمع بين السكن المعاصر والمساحات الخضراء والخدمات." },
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=88",
    size: "tall",
  },
  {
    number: "03",
    type: { fr: "CONCEPT AGRO-INDUSTRIEL", en: "AGRO-INDUSTRIAL CONCEPT", ar: "مفهوم للصناعات الزراعية" },
    title: { fr: "La maison de transformation", en: "The Processing House", ar: "مركز التحويل" },
    place: { fr: "Vision conceptuelle · Afrique centrale", en: "Concept vision · Central Africa", ar: "رؤية تصورية · أفريقيا الوسطى" },
    copy: { fr: "Une plateforme de transformation pensée pour rapprocher les producteurs des marchés.", en: "A processing hub designed to bring producers closer to markets.", ar: "مركز تحويل يهدف إلى تقريب المنتجين من الأسواق." },
    image: "https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1200&q=88",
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
          <div className="eyebrow">{t.heroEyebrow}</div>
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
          <ScrollReveal><div className="section-heading"><div><div className="kicker">{copy("NOS MÉTIERS","WHAT WE DO","مجالات عملنا")}</div><h2>{t.divisionsTitle}</h2></div><span className="section-index">01 — 03</span></div></ScrollReveal>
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
          <ScrollReveal><div className="section-heading"><div><div className="kicker">{copy("PROJETS & POSSIBLES","PROJECTS & POSSIBILITIES","المشاريع والاحتمالات")}</div><h2>{copy("Des idées qui prennent forme.","Ideas taking shape.","أفكار تتشكل.")}</h2></div><p className="section-aside">{copy("Sélection de concepts visuels — exemples de présentation, non contractuels.","A selection of visual concepts — illustrative examples, not confirmed company projects.","مجموعة مفاهيم بصرية — أمثلة توضيحية وليست مشاريع مؤكدة للشركة.")}</p></div></ScrollReveal>
          <div className="concept-grid">
            {concepts.map((item, i) => <ScrollReveal key={item.number} delay={i * 90} className={`concept-wrap concept-${item.size}`}>
              <article className="concept-card">
                <div className="concept-photo" style={{ backgroundImage: `url("${item.image}")` }} />
                <div className="concept-shade" />
                <div className="concept-top"><span>{item.number} / 03</span><span className="demo-tag">{copy("PROPOSITION VISUELLE","VISUAL CONCEPT","مفهوم بصري")}</span></div>
                <div className="concept-info"><span className="kicker">{item.type[locale]}</span><h3>{item.title[locale]}</h3><p>{item.copy[locale]}</p><small>{item.place[locale]}</small></div>
              </article>
            </ScrollReveal>)}
          </div>
          <p className="demo-disclaimer">{copy("Images et intitulés provisoires destinés à la visualisation du site. Ils seront remplacés par les projets réels et validés d’AGRIPROSPÈRE.","Temporary images and concept names for website visualization. These will be replaced with AGRIPROSPÈRE’s real, approved projects.","صور وأسماء مؤقتة لعرض تصميم الموقع. سيتم استبدالها بمشاريع AGRIPROSPÈRE الحقيقية والمعتمدة.")}</p>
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
