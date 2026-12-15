import type { Locale } from "@/lib/i18n";

const fallbackVideos = [
  {
    src: "https://res.cloudinary.com/epfn4kv3/video/upload/v1797117349/agriprospere/homepage-projects/orchard-development-field-operations.mp4",
    title: { en: "Orchard Development & Field Operations", fr: "Développement de vergers et opérations de terrain", ar: "تطوير البساتين والعمليات الميدانية" },
    description: {
      en: "An aerial view of cultivated orchard landscapes, showing organised planting patterns and agricultural field operations.",
      fr: "Une vue aérienne de paysages de vergers cultivés, présentant des plantations organisées et des opérations agricoles sur le terrain.",
      ar: "مشاهد جوية لبساتين مزروعة تُظهر تنظيم الغرس والعمليات الزراعية الميدانية."
    },
    poster: ""
  },
  {
    src: "https://res.cloudinary.com/epfn4kv3/video/upload/v1797117354/agriprospere/homepage-projects/successful-orchard-establishment.mp4",
    title: { en: "How to Establish a Successful Orchard", fr: "Comment réussir son verger", ar: "كيفية إنشاء بستان ناجح" },
    description: {
      en: "A French-language field resource presenting orchard establishment and practical considerations for developing a productive orchard.",
      fr: "Une ressource vidéo en français consacrée à la création d’un verger et aux aspects pratiques de son développement.",
      ar: "مورد ميداني باللغة الفرنسية حول تأسيس البساتين والجوانب العملية لتطويرها."
    },
    poster: ""
  },
  {
    src: "https://res.cloudinary.com/epfn4kv3/video/upload/v1797117359/agriprospere/homepage-projects/crop-cultivation-field-practices.mp4",
    title: { en: "Crop Cultivation & Field Practices", fr: "Culture des plantes et pratiques agricoles", ar: "زراعة المحاصيل والممارسات الحقلية" },
    description: {
      en: "Field footage of young crops growing in organised rows, with irrigation infrastructure visible between the plants.",
      fr: "Images de jeunes cultures disposées en rangées organisées, avec des équipements d’irrigation visibles entre les plants.",
      ar: "لقطات لمحاصيل فتية تنمو في صفوف منظمة، مع ظهور تجهيزات الري بين النباتات."
    },
    poster: ""
  }
];

const copy = {
  en: { kicker: "AGRIPROSPÈRE / FEATURED COMPANY VIDEOS", title: "Our work in the field", intro: "Watch field footage and practical agricultural resources, presented directly on this website.", more: "More videos" },
  fr: { kicker: "AGRIPROSPÈRE / VIDÉOS DE L’ENTREPRISE", title: "Nos activités sur le terrain", intro: "Découvrez des images de terrain et des ressources agricoles directement sur notre site.", more: "Voir plus de vidéos" },
  ar: { kicker: "AGRIPROSPÈRE / فيديوهات الشركة", title: "أعمالنا في الميدان", intro: "شاهدوا لقطات ميدانية وموارد زراعية مباشرة على هذا الموقع.", more: "المزيد من الفيديوهات" }
};

export function FeaturedCompanyVideos({ locale, videos = fallbackVideos }: { locale: Locale; videos?: Array<{ src: string; title: Record<Locale, string>; description: Record<Locale, string> }> }) {
  const text = copy[locale] ?? copy.en;
  return (
    <section className="section production-video-section featured-company-videos" aria-labelledby="featured-company-videos-title">
      <div className="container">
        <div className="section-heading">
          <div>
            <div className="kicker">{text.kicker}</div>
            <h2 id="featured-company-videos-title">{text.title}</h2>
            <p className="section-intro-copy">{text.intro}</p>
          </div>
          <span className="section-index">01 — 03</span>
        </div>
        <div className="production-video-grid production-video-embed-grid">
          {videos.map((video, index) => (
            <article className="production-video-card" key={video.src}>
              <div className="production-video-embed">
                <video controls playsInline preload="metadata" src={video.src} aria-label={video.title[locale] ?? video.title.en}>
                  Your browser does not support embedded video.
                </video>
              </div>
              <div className="production-video-copy">
                <span className="kicker">AGRIPROSPÈRE · VIDEO 0{index + 1}</span>
                <h3>{video.title[locale] ?? video.title.en}</h3>
                <p>{video.description[locale] ?? video.description.en}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="cta-band-actions" style={{ marginTop: 32 }}>
          <a className="cta" href={`/${locale}/productions`}>
            {text.more} ↗
          </a>
        </div>
      </div>
    </section>
  );
}
