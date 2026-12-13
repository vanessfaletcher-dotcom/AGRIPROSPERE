import type { Locale } from "@/lib/i18n";

const films = [
  {
    id: "orchard-development-field-operations",
    src: "https://res.cloudinary.com/epfn4kv3/video/upload/v1797117349/agriprospere/homepage-projects/orchard-development-field-operations.mp4",
    category: { fr: "DÉVELOPPEMENT AGRICOLE", en: "AGRICULTURAL DEVELOPMENT", ar: "التنمية الزراعية" },
    title: { fr: "Développement de vergers et aménagement agricole", en: "Orchard Development & Agricultural Land Planning", ar: "تطوير البساتين وتخطيط الأراضي الزراعية" },
    description: {
      fr: "Chez AGRIPROSPÈRE, nous accordons une place importante à une agriculture organisée et durable. Cette vidéo présente un verger cultivé vu du ciel, mettant en évidence la disposition des plantations et l’organisation de l’espace agricole — des éléments essentiels dans la planification et le développement des activités de production.",
      en: "At AGRIPROSPÈRE, we place importance on organised, sustainable agricultural development. This aerial view of a cultivated orchard highlights planting layouts and the use of agricultural land—important considerations when planning and developing production activities.",
      ar: "في AGRIPROSPÈRE، نولي أهمية للتنمية الزراعية المنظمة والمستدامة. يعرض هذا الفيديو الجوي بستاناً مزروعاً، موضحاً توزيع الغرس واستغلال الأراضي الزراعية، وهي عناصر مهمة عند تخطيط أنشطة الإنتاج وتطويرها."
    }
  },
  {
    id: "successful-orchard-establishment",
    src: "https://res.cloudinary.com/epfn4kv3/video/upload/v1797117354/agriprospere/homepage-projects/successful-orchard-establishment.mp4",
    category: { fr: "PRODUCTION VÉGÉTALE", en: "CROP & ORCHARD PRODUCTION", ar: "الإنتاج النباتي" },
    title: { fr: "Bien préparer et développer un verger", en: "Planning and Developing a Productive Orchard", ar: "التخطيط لإنشاء بستان منتج وتطويره" },
    description: {
      fr: "La production végétale fait partie des domaines agricoles présentés par AGRIPROSPÈRE. Cette vidéo en français aborde la création d’un verger et les considérations pratiques qui accompagnent sa mise en place. Elle s’inscrit dans notre volonté de partager des connaissances utiles au développement des activités agricoles.",
      en: "Crop and orchard production are part of the agricultural fields presented by AGRIPROSPÈRE. This French-language video explores orchard establishment and practical considerations involved in setting one up. It reflects our commitment to sharing useful knowledge that supports agricultural development.",
      ar: "يُعد الإنتاج النباتي والبساتين من المجالات الزراعية التي تقدمها AGRIPROSPÈRE. يتناول هذا الفيديو باللغة الفرنسية إنشاء البساتين والجوانب العملية المرتبطة بذلك، بما ينسجم مع حرصنا على مشاركة المعرفة المفيدة لدعم التنمية الزراعية."
    }
  },
  {
    id: "crop-cultivation-field-practices",
    src: "https://res.cloudinary.com/epfn4kv3/video/upload/v1797117359/agriprospere/homepage-projects/crop-cultivation-field-practices.mp4",
    category: { fr: "CULTURES AGRICOLES", en: "AGRICULTURAL CROP CULTIVATION", ar: "زراعة المحاصيل الزراعية" },
    title: { fr: "Culture des plantes et gestion de l’irrigation", en: "Crop Cultivation & Field Irrigation", ar: "زراعة المحاصيل وإدارة الري الحقلي" },
    description: {
      fr: "AGRIPROSPÈRE s’intéresse au développement de la production agricole et aux pratiques qui contribuent à une meilleure conduite des cultures. Cette séquence montre de jeunes plants disposés en rangées, avec une conduite d’irrigation visible dans le champ. Elle illustre concrètement l’importance de l’organisation des parcelles et de l’accès à l’eau dans les activités de culture.",
      en: "AGRIPROSPÈRE is focused on agricultural production and the practical methods that support effective crop management. This footage shows young plants arranged in rows, with an irrigation line running through the field. It illustrates why field organisation and water access matter in crop cultivation.",
      ar: "تهتم AGRIPROSPÈRE بتطوير الإنتاج الزراعي والممارسات العملية التي تساعد على إدارة المحاصيل بفعالية. تُظهر هذه اللقطات نباتات فتية مرتبة في صفوف، مع خط ري ظاهر في الحقل، وتوضح أهمية تنظيم المساحات الزراعية وتوفير المياه لأنشطة الزراعة."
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
            <div className="kicker">AGRIPROSPÈRE / {copy("VIDÉOS DE L’ENTREPRISE", "COMPANY VIDEOS", "فيديوهات الشركة")}</div>
            <h2>{copy("L’agriculture au cœur de nos activités", "Agriculture at the heart of our work", "الزراعة في صميم أعمالنا")}</h2>
            <p className="section-intro-copy">{copy("Découvrez des contenus qui reflètent les domaines agricoles au cœur de l’engagement d’AGRIPROSPÈRE.", "Explore videos connected to the agricultural fields at the heart of AGRIPROSPÈRE’s work.", "اكتشفوا مقاطع مرتبطة بالمجالات الزراعية التي تشكل محور عمل AGRIPROSPÈRE.")}</p>
          </div>
          <span className="section-index">01 — 03</span>
        </div>
        <div className="homepage-video-grid">
          {films.map((film, index) => (
            <article className="homepage-video-card" key={film.id}>
              <div className="homepage-video-frame">
                <video controls playsInline preload="metadata" aria-label={film.title[locale]}>
                  <source src={film.src} type="video/mp4" />
                  Your browser does not support HTML5 video.
                </video>
              </div>
              <div className="homepage-video-copy">
                <span className="kicker">0{index + 1} / {film.category[locale]}</span>
                <h3>{film.title[locale]}</h3>
                <p>{film.description[locale]}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="cta-band-actions" style={{ marginTop: 32 }}>
          <a className="cta" href={`/${locale}/productions`}>
            {copy("Voir toutes les vidéos", "See more videos", "مشاهدة المزيد من الفيديوهات")} ↗
          </a>
        </div>
      </div>
    </section>
  );
}
