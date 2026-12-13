import type { Locale } from "@/lib/i18n";

const films = [
  {
    id: "cassava-processing",
    src: "https://res.cloudinary.com/epfn4kv3/video/upload/f_mp4,vc_h264,ac_aac,q_auto:good/v1796984860/agriprospere/company-projects/videos/cassava-processing.mp4",
    category: { fr: "TRANSFORMATION DU MANIOC", en: "CASSAVA PROCESSING", ar: "معالجة الكسافا" },
    title: { fr: "Transformation du manioc", en: "Cassava processing", ar: "معالجة الكسافا" },
    description: {
      fr: "Une séquence vidéo consacrée aux opérations de transformation et à la valorisation du manioc.",
      en: "Video footage focused on cassava processing operations and value addition.",
      ar: "لقطات فيديو تركز على عمليات معالجة الكسافا وإضافة القيمة."
    }
  },
  {
    id: "tropical-crop-harvest",
    src: "https://res.cloudinary.com/epfn4kv3/video/upload/f_mp4,vc_h264,ac_aac,q_auto:good/v1796984892/agriprospere/company-projects/videos/tropical-crop-harvest.mp4",
    category: { fr: "PRODUCTION VÉGÉTALE", en: "CROP PRODUCTION", ar: "الإنتاج النباتي" },
    title: { fr: "Récolte de cultures tropicales", en: "Tropical crop harvest", ar: "حصاد المحاصيل الاستوائية" },
    description: {
      fr: "Des images de récolte illustrant les activités de production végétale en milieu tropical.",
      en: "A harvest film documenting tropical crop production activities.",
      ar: "لقطات حصاد توضح أنشطة إنتاج المحاصيل في النظم الزراعية الاستوائية."
    }
  },
  {
    id: "cargo-terminal",
    src: "https://res.cloudinary.com/epfn4kv3/video/upload/f_mp4,vc_h264,ac_aac,q_auto:good/v1796984885/agriprospere/company-projects/videos/cargo-terminal.mp4",
    category: { fr: "LOGISTIQUE PORTUAIRE", en: "PORT LOGISTICS", ar: "الخدمات اللوجستية للموانئ" },
    title: { fr: "Opérations de terminal de marchandises", en: "Cargo terminal operations", ar: "عمليات محطة الشحن" },
    description: {
      fr: "Une séquence sur les opérations de manutention et la circulation des marchandises dans un terminal.",
      en: "Footage of cargo handling and freight movement within a terminal environment.",
      ar: "لقطات لمناولة البضائع وحركة الشحن داخل المحطة."
    }
  },
  {
    id: "residential-development",
    src: "https://res.cloudinary.com/epfn4kv3/video/upload/f_mp4,vc_h264,ac_aac,q_auto:good/v1796984875/agriprospere/company-projects/videos/residential-development.mp4",
    category: { fr: "DÉVELOPPEMENT IMMOBILIER", en: "REAL ESTATE DEVELOPMENT", ar: "التطوير العقاري" },
    title: { fr: "Développement résidentiel", en: "Residential development", ar: "التطوير السكني" },
    description: {
      fr: "Une séquence vidéo présentant un environnement de développement résidentiel et d’aménagement immobilier.",
      en: "Video footage presenting a residential development and property planning environment.",
      ar: "لقطات فيديو تعرض بيئة تطوير سكني وتخطيط عقاري."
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
            <div className="kicker">AGRIPROSPÈRE / {copy("VIDÉOS PAR SECTEUR", "SECTOR VIDEOS", "فيديوهات حسب القطاع")}</div>
            <h2>{copy("Explorez nos secteurs en images.", "Explore our sectors on video.", "استكشف قطاعاتنا من خلال الفيديو.")}</h2>
            <p className="section-intro-copy">{copy("Regardez nos vidéos sur la transformation agricole, les cultures, la logistique et le développement immobilier.", "Watch our videos on agricultural processing, crop production, logistics and real estate development.", "شاهد مقاطع الفيديو حول التصنيع الزراعي وإنتاج المحاصيل والخدمات اللوجستية والتطوير العقاري.")}</p>
          </div>
          <a className="text-link" href={`/${locale}/productions`}>{copy("Toutes les vidéos", "Explore all videos", "استكشف جميع الفيديوهات")} ↗</a>
        </div>
        <div className="homepage-video-grid">
          {films.map((film, index) => (
            <article className="homepage-video-card" key={film.id}>
              <div className="homepage-video-frame">
                <video controls playsInline preload="auto" crossOrigin="anonymous" aria-label={film.title[locale]}><source src={film.src} type="video/mp4"/>Your browser does not support HTML5 video.</video>
              </div>
              <div className="homepage-video-copy">
                <span className="kicker">0{index + 1} / {film.category[locale]}</span>
                <h3>{film.title[locale]}</h3>
                <p>{film.description[locale]}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
