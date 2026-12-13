import type { Locale } from "@/lib/i18n";

const films = [
  {
    id: "orchard-development-field-operations",
    src: "https://res.cloudinary.com/epfn4kv3/video/upload/v1797117349/agriprospere/homepage-projects/orchard-development-field-operations.mp4",
    category: { fr: "DÉVELOPPEMENT DE VERGERS", en: "ORCHARD DEVELOPMENT", ar: "تطوير البساتين" },
    title: { fr: "Développement de vergers et opérations de terrain", en: "Orchard Development & Field Operations", ar: "تطوير البساتين والعمليات الميدانية" },
    description: {
      fr: "Découvrez une vue aérienne d’un verger cultivé : les rangées de plantation, l’organisation de l’espace et l’aménagement général du terrain sont clairement visibles.",
      en: "See an aerial view of a cultivated orchard, with its planting rows, organised layout and overall field arrangement clearly visible.",
      ar: "شاهدوا منظراً جوياً لبستان مزروع، تظهر فيه صفوف الأشجار وتنظيم المساحات والتخطيط العام للأرض بوضوح."
    }
  },
  {
    id: "successful-orchard-establishment",
    src: "https://res.cloudinary.com/epfn4kv3/video/upload/v1797117354/agriprospere/homepage-projects/successful-orchard-establishment.mp4",
    category: { fr: "CRÉATION DE VERGERS", en: "ORCHARD ESTABLISHMENT", ar: "تأسيس البساتين" },
    title: { fr: "Comment réussir son verger", en: "How to Establish a Successful Orchard", ar: "كيفية إنشاء بستان ناجح" },
    description: {
      fr: "Une vidéo explicative en français consacrée à la création d’un verger. Elle présente le sujet et les principaux points pratiques à prendre en compte pour établir et développer un verger.",
      en: "A French-language educational video about establishing an orchard. It introduces the subject and practical considerations involved in setting up and developing an orchard.",
      ar: "فيديو تعليمي باللغة الفرنسية حول تأسيس البساتين، يعرّف بالموضوع ويعرض اعتبارات عملية مهمة عند إنشاء البستان وتطويره."
    }
  },
  {
    id: "crop-cultivation-field-practices",
    src: "https://res.cloudinary.com/epfn4kv3/video/upload/v1797117359/agriprospere/homepage-projects/crop-cultivation-field-practices.mp4",
    category: { fr: "CULTURES ET PRATIQUES AGRICOLES", en: "CROP CULTIVATION", ar: "زراعة المحاصيل" },
    title: { fr: "Culture des plantes et pratiques agricoles", en: "Crop Cultivation & Field Practices", ar: "زراعة المحاصيل والممارسات الحقلية" },
    description: {
      fr: "Observez de jeunes cultures qui poussent en rangées régulières. Un tuyau d’irrigation est visible entre les plants, illustrant la disposition des cultures et l’installation d’arrosage sur le terrain.",
      en: "Watch young crops growing in neat rows, with an irrigation line visible between the plants. The footage shows the crop layout and the watering setup in the field.",
      ar: "شاهدوا محاصيل فتية تنمو في صفوف منتظمة، مع ظهور أنبوب للري بين النباتات. توضح اللقطات ترتيب المحاصيل وتجهيزات الري في الحقل."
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
            <div className="kicker">AGRIPROSPÈRE / {copy("VIDÉOS DE L’ENTREPRISE", "FEATURED COMPANY VIDEOS", "فيديوهات الشركة")}</div>
            <h2>{copy("Nos activités sur le terrain", "Our work in the field", "أعمالنا في الميدان")}</h2>
            <p className="section-intro-copy">{copy("Découvrez nos trois vidéos agricoles directement sur notre site.", "Watch all three agricultural videos directly on our website.", "شاهدوا مقاطع الفيديو الزراعية الثلاثة مباشرة على موقعنا.")}</p>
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
      </div>
    </section>
  );
}
