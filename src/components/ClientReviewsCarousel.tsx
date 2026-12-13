"use client";

import { useMemo } from "react";

type Review = {
  id: string;
  reviewer_name: string;
  reviewer_role: string | null;
  reviewer_organization: string | null;
  reviewer_location: string | null;
  rating: number;
  review_text: string;
  review_text_fr?: string | null;
  review_text_ar?: string | null;
  source_url: string | null;
  source_label: string | null;
  is_verified: boolean;
};

export function ClientReviewsCarousel({ reviews, locale }: { reviews: Review[]; locale: string }) {
  const fr = locale === "fr";
  const ar = locale === "ar";
  const heading = fr ? "Témoignages clients" : ar ? "آراء العملاء" : "Client testimonials";
  const sub = fr
    ? "Une sélection de témoignages publiés."
    : ar
      ? "مجموعة مختارة من الشهادات المنشورة."
      : "A selection of published testimonials.";
  const cards = useMemo(() => [...reviews, ...reviews], [reviews]);
  const reviewText = (review: Review) =>
    (fr ? review.review_text_fr : ar ? review.review_text_ar : review.review_text)?.trim() || review.review_text;
  const localizedRole = (role: string | null) => {
    if (!role) return null;
    if (fr) return ({
      "Agribusiness Consultant": "Consultant en agro-industrie",
      "Programme Officer": "Chargé de programme",
      "Commercial Manager": "Responsable commercial",
      "Production Supervisor": "Superviseur de production",
      "Operations Director": "Directeur des opérations",
      "Procurement Manager": "Responsable des achats",
      "Business Owner": "Chef d’entreprise",
      "Supply Chain Manager": "Responsable de la chaîne d’approvisionnement",
    } as Record<string, string>)[role] || role;
    if (ar) return ({
      "Agribusiness Consultant": "استشاري الأعمال الزراعية",
      "Programme Officer": "مسؤول البرامج",
      "Commercial Manager": "مدير تجاري",
      "Production Supervisor": "مشرف الإنتاج",
      "Operations Director": "مدير العمليات",
      "Procurement Manager": "مدير المشتريات",
      "Business Owner": "صاحب عمل",
      "Supply Chain Manager": "مدير سلسلة الإمداد",
    } as Record<string, string>)[role] || role;
    return role;
  };
  const localizedLocation = (location: string | null) => {
    if (!location) return null;
    const replacements: Record<string, [string, string]> = {
      "Ghana": ["Ghana", "غانا"],
      "Benin": ["Bénin", "بنين"],
      "Kenya": ["Kenya", "كينيا"],
      "Kumasi": ["Kumasi", "كوماسي"],
      "Accra": ["Accra", "أكرا"],
      "Cotonou": ["Cotonou", "كوتونو"],
      "Nairobi": ["Nairobi", "نيروبي"],
    };
    return Object.entries(replacements).reduce((value, [key, labels]) =>
      value.replaceAll(key, ar ? labels[1] : labels[0]), location);
  };
  const emptyCopy = fr
    ? "Les témoignages publiés apparaîtront ici."
    : ar
      ? "ستظهر الشهادات المنشورة هنا."
      : "Published testimonials will appear here.";

  if (!reviews.length) {
    return (
      <section className="section client-reviews-section" dir={ar ? "rtl" : "ltr"}>
        <div className="container">
          <div className="kicker">AGRIPROSPÈRE / {fr ? "TÉMOIGNAGES" : ar ? "آراء العملاء" : "CLIENT VOICES"}</div>
          <h2>{heading}</h2>
          <p>{emptyCopy}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="section client-reviews-section" dir={ar ? "rtl" : "ltr"}>
      <div className="container">
        <div className="section-heading">
          <div>
            <div className="kicker">AGRIPROSPÈRE / {fr ? "TÉMOIGNAGES" : ar ? "آراء العملاء" : "CLIENT VOICES"}</div>
            <h2>{heading}</h2>
            <p>{sub}</p>
          </div>
          <span className="section-index">
            {reviews.length} {fr ? "AVIS PUBLIÉS" : ar ? "شهادة منشورة" : "PUBLISHED REVIEWS"}
          </span>
        </div>
      </div>
      <div className="reviews-marquee" aria-label={heading}>
        <div className="reviews-track">
          {cards.map((review, index) => (
            <article className="review-card" key={review.id + "-" + index}>
              <div className="review-card-top">
                <span className="review-stars" aria-label={`${review.rating} ${fr ? "sur 5" : ar ? "من 5" : "out of 5"}`}>
                  {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
                </span>
                {review.is_verified ? (
                  <span className="review-verified">✓ {fr ? "Source vérifiée" : ar ? "مصدر موثّق" : "Source verified"}</span>
                ) : null}
              </div>
              <p lang={fr ? "fr" : ar ? "ar" : "en"} dir={ar ? "rtl" : "auto"}>“{reviewText(review)}”</p>
              <div className="review-person">
                <span className="review-avatar" aria-hidden="true">{review.reviewer_name.trim().slice(0, 1).toUpperCase()}</span>
                <div>
                  <strong>{review.reviewer_name}</strong>
                  <small>{[localizedRole(review.reviewer_role), review.reviewer_organization, localizedLocation(review.reviewer_location)].filter(Boolean).join(" · ")}</small>
                </div>
              </div>
              {review.source_url ? (
                <a className="review-source" href={review.source_url} target="_blank" rel="noreferrer">
                  {review.source_label || (fr ? "Voir la source" : ar ? "عرض المصدر" : "View source")} ↗
                </a>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
