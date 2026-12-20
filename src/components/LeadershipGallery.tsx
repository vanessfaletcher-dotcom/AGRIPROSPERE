"use client";

import { useState } from "react";

type Locale = "en" | "fr" | "ar";

const images = [
  { src: "https://res.cloudinary.com/epfn4kv3/image/upload/v1797791519/ceo-zaria-ngnongo-portrait.jpg", key: "portraitOne" },
  { src: "https://res.cloudinary.com/epfn4kv3/image/upload/v1797791524/finance-management-portrait.jpg", key: "portraitTwo" },
  { src: "https://res.cloudinary.com/epfn4kv3/image/upload/v1797791509/board-of-directors-group-01.jpg", key: "boardOne" },
  { src: "https://res.cloudinary.com/epfn4kv3/image/upload/v1797791528/board-of-directors-group-02.jpg", key: "institutionalEngagement" },
  { src: "https://res.cloudinary.com/epfn4kv3/image/upload/v1797791514/institutional-meeting-01.jpg", key: "meetingOne" },
  { src: "https://res.cloudinary.com/epfn4kv3/image/upload/v1797791532/ceo-boardroom-engagement.jpg", key: "leadershipAddress" },
  { src: "https://res.cloudinary.com/epfn4kv3/image/upload/v1797791536/institutional-delegation-01.jpg", key: "delegation" },
] as const;

const copy = {
  en: { eyebrow: "LEADERSHIP & INSTITUTIONAL LIFE", title: "The people and moments behind our work", intro: "A visual record of leadership, board gatherings and institutional engagements.", portraitOne: "Leadership portrait", portraitTwo: "Finance leadership portrait", boardOne: "Board of Directors", institutionalEngagement: "Official institutional engagement", leadershipAddress: "Leadership address", meetingOne: "Institutional meeting", meetingTwo: "Leadership engagement", delegation: "Institutional delegation", close: "Close image", previous: "Previous image", next: "Next image" },
  fr: { eyebrow: "DIRECTION & VIE INSTITUTIONNELLE", title: "Les personnes et les moments qui portent notre action", intro: "Un aperçu visuel de la direction, des réunions du conseil et des engagements institutionnels.", portraitOne: "Portrait de la direction", portraitTwo: "Portrait de la direction financière", boardOne: "Conseil d’administration", institutionalEngagement: "Engagement institutionnel officiel", leadershipAddress: "Intervention de la direction", meetingOne: "Réunion institutionnelle", meetingTwo: "Engagement de la direction", delegation: "Délégation institutionnelle", close: "Fermer l’image", previous: "Image précédente", next: "Image suivante" },
  ar: { eyebrow: "القيادة والحياة المؤسسية", title: "الأشخاص واللحظات التي تقف وراء عملنا", intro: "سجل بصري للقيادة واجتماعات مجلس الإدارة والمشاركات المؤسسية.", portraitOne: "صورة قيادية", portraitTwo: "صورة الإدارة المالية", boardOne: "مجلس الإدارة", institutionalEngagement: "مشاركة مؤسسية رسمية", leadershipAddress: "كلمة قيادية", meetingOne: "اجتماع مؤسسي", meetingTwo: "مشاركة قيادية", delegation: "وفد مؤسسي", close: "إغلاق الصورة", previous: "الصورة السابقة", next: "الصورة التالية" },
};

export function LeadershipGallery({ locale }: { locale: Locale }) {
  const [active, setActive] = useState<number | null>(null);
  const t = copy[locale];
  const close = () => setActive(null);
  const move = (direction: number) => setActive((current) => current === null ? null : (current + direction + images.length) % images.length);

  return (
    <section className="leadership-gallery-section" aria-label={t.eyebrow}>
      <div className="leadership-gallery-heading">
        <span className="about-overline">{t.eyebrow}</span>
        <h2>{t.title}</h2>
        <p>{t.intro}</p>
      </div>
      <div className="leadership-gallery-grid">
        {images.map((image, index) => (
          <button className={`leadership-gallery-card leadership-gallery-card-${index + 1}`} key={image.key} type="button" onClick={() => setActive(index)} aria-label={t[image.key]}>
            <img src={image.src} alt={t[image.key]} loading="lazy" />
            <span className="leadership-gallery-caption"><span>{t[image.key]}</span><b aria-hidden="true">↗</b></span>
          </button>
        ))}
      </div>
      {active !== null && (
        <div className="leadership-lightbox" role="dialog" aria-modal="true" aria-label={t[images[active].key]} onClick={close}>
          <button className="leadership-lightbox-close" type="button" onClick={close} aria-label={t.close}>×</button>
          <button className="leadership-lightbox-nav leadership-lightbox-prev" type="button" onClick={(event) => { event.stopPropagation(); move(-1); }} aria-label={t.previous}>‹</button>
          <figure onClick={(event) => event.stopPropagation()}>
            <img src={images[active].src} alt={t[images[active].key]} />
            <figcaption>{t[images[active].key]}</figcaption>
          </figure>
          <button className="leadership-lightbox-nav leadership-lightbox-next" type="button" onClick={(event) => { event.stopPropagation(); move(1); }} aria-label={t.next}>›</button>
        </div>
      )}
    </section>
  );
}
