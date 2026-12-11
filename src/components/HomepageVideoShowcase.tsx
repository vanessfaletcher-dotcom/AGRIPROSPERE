import type { Locale } from "@/lib/i18n";

const films = [
  {
    id: "0e5w74fbogU",
    category: { fr: "TRANSFORMATION AGROALIMENTAIRE", en: "AGRO-PROCESSING", ar: "التصنيع الزراعي والغذائي" },
    title: { fr: "Transformation du manioc en farine", en: "Cassava flour processing", ar: "معالجة الكسافا وإنتاج الدقيق" },
    description: {
      fr: "Un aperçu des opérations de transformation qui ajoutent de la valeur aux récoltes locales et rapprochent la production des marchés.",
      en: "A look at processing operations that add value to local harvests and connect agricultural production with market demand.",
      ar: "نظرة على عمليات التصنيع التي تضيف قيمة للمحاصيل المحلية وتربط الإنتاج الزراعي باحتياجات الأسواق."
    }
  },
  {
    id: "JFaRs8L8QnY",
    category: { fr: "AGROFORESTERIE", en: "AGROFORESTRY", ar: "الحراجة الزراعية" },
    title: { fr: "Agroforesterie Kihamba en Tanzanie", en: "Kihamba agroforestry in Tanzania", ar: "نظام كيحامبا للحراجة الزراعية في تنزانيا" },
    description: {
      fr: "Un film documentaire sur un système agricole diversifié qui associe arbres, cultures et savoir-faire locaux.",
      en: "A documentary on a diverse farming system combining trees, crops and local knowledge in a productive landscape.",
      ar: "فيلم وثائقي عن نظام زراعي متنوع يجمع بين الأشجار والمحاصيل والمعرفة المحلية."
    }
  },
  {
    id: "Y_O1ObZprp8",
    category: { fr: "INFRASTRUCTURES & GÉNIE CIVIL", en: "INFRASTRUCTURE & ENGINEERING", ar: "البنية التحتية والهندسة" },
    title: { fr: "Pont du Niger et voies de raccordement", en: "Second Niger Bridge and connecting roads", ar: "جسر النيجر الثاني والطرق المرتبطة به" },
    description: {
      fr: "Une visite documentaire d’un grand ouvrage routier et de ses connexions, illustrant l’importance des infrastructures pour la mobilité.",
      en: "A documentary field tour of a major bridge and its connecting roads, showing how transport infrastructure supports mobility.",
      ar: "جولة وثائقية في جسر رئيسي والطرق المتصلة به، توضح دور البنية التحتية في دعم التنقل."
    }
  }
];

export function HomepageVideoShowcase({ locale }: { locale: Locale }) {
  const fr = locale === "fr";
  const ar = locale === "ar";
  const copy = (f: string, e: string, a: string) => fr ? f : ar ? a : e;
  return (
    <section className="section homepage-video-showcase" dir={ar ? "rtl" : "ltr"}>
      <div className="container">
        <div className="section-heading">
          <div>
            <div className="kicker">AGRIPROSPÈRE / {copy("FILMS & PROJETS", "FILMS & PROJECTS", "أفلام ومشاريع")}</div>
            <h2>{copy("Les projets prennent vie en images.", "See projects come to life.", "شاهد المشاريع تنبض بالحياة.")}</h2>
            <p className="section-intro-copy">{copy("Découvrez une sélection de vidéos sur l’agriculture, la transformation et les infrastructures.", "Watch selected films covering agriculture, processing and infrastructure.", "شاهد مجموعة مختارة من الأفلام حول الزراعة والتصنيع والبنية التحتية.")}</p>
          </div>
          <a className="text-link" href={`/${locale}/productions`}>{copy("Toutes les vidéos", "Explore all videos", "استكشف جميع الفيديوهات")} ↗</a>
        </div>
        <div className="homepage-video-grid">
          {films.map((film, index) => (
            <article className="homepage-video-card" key={film.id}>
              <div className="homepage-video-frame">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${film.id}`}
                  title={film.title[locale]}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
              <div className="homepage-video-copy">
                <span className="kicker">0{index + 1} / {film.category[locale]}</span>
                <h3>{film.title[locale]}</h3>
                <p>{film.description[locale]}</p>
                <a href={`https://www.youtube.com/watch?v=${film.id}`} target="_blank" rel="noreferrer">{copy("Ouvrir la vidéo originale", "Open original video", "افتح الفيديو الأصلي")} ↗</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
