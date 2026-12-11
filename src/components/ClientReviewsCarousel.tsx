"use client";
import { useMemo } from "react";

type Review = {id:string; reviewer_name:string; reviewer_role:string|null; reviewer_organization:string|null; reviewer_location:string|null; rating:number; review_text:string; source_url:string|null; source_label:string|null; is_verified:boolean};
export function ClientReviewsCarousel({reviews,locale}:{reviews:Review[];locale:string}) {
 const fr=locale==="fr";
 const ar=locale==="ar";
 const heading=fr?"Retours d’expérience":"Client experiences";
 const sub=fr?"Des retours publiés et attribués à leurs sources.": "Feedback published with source attribution.";
 if(!reviews.length) return <section className="section client-reviews-section"><div className="container"><div className="kicker">AGRIPROSPÈRE / {fr?"TÉMOIGNAGES":"CLIENT VOICES"}</div><h2>{heading}</h2><p>{fr?"Les avis clients vérifiés apparaîtront ici après validation par notre équipe.":"Verified client feedback will appear here after editorial review."}</p></div></section>;
 const cards=useMemo(()=>[...reviews,...reviews], [reviews]);
 return <section className="section client-reviews-section" dir={ar?"rtl":"ltr"}><div className="container"><div className="section-heading"><div><div className="kicker">AGRIPROSPÈRE / {fr?"TÉMOIGNAGES":"CLIENT VOICES"}</div><h2>{heading}</h2><p>{sub}</p></div><span className="section-index">{reviews.length} {fr?"AVIS PUBLIÉS":"PUBLISHED REVIEWS"}</span></div></div>
 <div className="reviews-marquee" aria-label={heading}><div className="reviews-track">{cards.map((r,i)=><article className="review-card" key={r.id+"-"+i}><div className="review-card-top"><span className="review-stars" aria-label={r.rating+" out of 5"}>{"★".repeat(r.rating)}{"☆".repeat(5-r.rating)}</span>{r.is_verified?<span className="review-verified">✓ {fr?"Source vérifiée":"Source verified"}</span>:null}</div><p>“{r.review_text}”</p><div className="review-person"><span className="review-avatar">{r.reviewer_name.trim().slice(0,1).toUpperCase()}</span><div><strong>{r.reviewer_name}</strong><small>{[r.reviewer_role,r.reviewer_organization,r.reviewer_location].filter(Boolean).join(" · ")}</small></div></div>{r.source_url?<a className="review-source" href={r.source_url} target="_blank" rel="noreferrer">{r.source_label|| (fr?"Voir la source":"View source")} ↗</a>:null}</article>)}</div></div>
 </section>;
}
