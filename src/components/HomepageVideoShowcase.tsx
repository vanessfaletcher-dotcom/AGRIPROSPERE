import type { Locale } from "@/lib/i18n";

const films = [
  {
    id: "bY864fi0Ano",
    category: { fr: "MANIOC & AGROFORESTERIE", en: "CASSAVA & AGROFORESTRY", ar: "الكسافا والحراجة الزراعية" },
    title: { fr: "Les productrices de manioc en Côte d’Ivoire", en: "Women cassava growers in Côte d’Ivoire", ar: "مزارعات الكسافا في ساحل العاج" },
    description: {
      fr: "Un reportage sur les productrices de manioc qui renforcent la résilience agricole grâce à l’agroforesterie et à la valorisation des récoltes.",
      en: "A field story about women cassava growers strengthening farm resilience through agroforestry and value-added products.",
      ar: "تقرير ميداني عن مزارعات الكسافا اللواتي يعززن مرونة الزراعة من خلال الحراجة الزراعية والمنتجات ذات القيمة المضافة."
    }
  },
  {
    id: "CIWXTwtES5I",
    category: { fr: "CAFÉ & CHAÎNES DE VALEUR", en: "COFFEE & VALUE CHAINS", ar: "القهوة وسلاسل القيمة" },
    title: { fr: "Derrière chaque tasse de café", en: "Behind every cup of coffee", ar: "وراء كل فنجان قهوة" },
    description: {
      fr: "Un film sur les personnes et les systèmes agricoles derrière le café, de la culture à la récolte et aux marchés.",
      en: "A film about the people and farming systems behind coffee, from cultivation and harvesting to the wider value chain.",
      ar: "فيلم عن الأشخاص والأنظمة الزراعية وراء القهوة، من الزراعة والحصاد إلى سلسلة القيمة."
    }
  },
  {
    id: "gMg73Ypwb0g",
    category: { fr: "AQUACULTURE & PÊCHE", en: "AQUACULTURE & FISHERIES", ar: "الاستزراع المائي ومصايد الأسماك" },
    title: { fr: "Le poisson-chat, une activité porteuse au Nigeria", en: "Catfish is good business in Nigeria", ar: "تربية سمك السلور مشروع واعد في نيجيريا" },
    description: {
      fr: "Un reportage sur les pisciculteurs nigérians qui développent la production commerciale du poisson-chat, les systèmes d’alimentation et l’accès aux marchés.",
      en: "An FAO documentary on Nigerian fish farmers growing commercial catfish production, improving feed systems and reaching markets.",
      ar: "فيلم وثائقي عن مزارعي الأسماك في نيجيريا الذين يطورون إنتاج سمك السلور التجاري وأنظمة الأعلاف والوصول إلى الأسواق."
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
