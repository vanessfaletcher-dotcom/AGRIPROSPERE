import { productionGroups, productionCount } from "@/data/production-catalog";
import type { Locale } from "@/lib/i18n";
import type { FeaturedVideo } from "@/lib/featured-videos";

const fallbackFeaturedVideos = [
  { src: "https://res.cloudinary.com/epfn4kv3/video/upload/v1797117349/agriprospere/homepage-projects/orchard-development-field-operations.mp4", title: { en: "Orchard Development & Field Operations", fr: "Développement de vergers et opérations de terrain", ar: "تطوير البساتين والعمليات الميدانية" }, description: { en: "An aerial view of cultivated orchard landscapes, showing organised planting patterns and agricultural field operations.", fr: "Une vue aérienne de paysages de vergers cultivés, présentant des plantations organisées et des opérations agricoles sur le terrain.", ar: "مشاهد جوية لبساتين مزروعة تُظهر تنظيم الغرس والعمليات الزراعية الميدانية." }, category: { en: "Orchard development", fr: "Développement de vergers", ar: "تطوير البساتين" } },
  { src: "https://res.cloudinary.com/epfn4kv3/video/upload/v1797117354/agriprospere/homepage-projects/successful-orchard-establishment.mp4", title: { en: "How to Establish a Successful Orchard", fr: "Comment réussir son verger", ar: "كيفية إنشاء بستان ناجح" }, description: { en: "A French-language field resource presenting orchard establishment and practical considerations for developing a productive orchard.", fr: "Une ressource vidéo en français consacrée à la création d’un verger et aux aspects pratiques de son développement.", ar: "مورد ميداني باللغة الفرنسية حول تأسيس البساتين والجوانب العملية لتطويرها." }, category: { en: "Orchard establishment", fr: "Création de vergers", ar: "إنشاء البساتين" } },
  { src: "https://res.cloudinary.com/epfn4kv3/video/upload/v1797117359/agriprospere/homepage-projects/crop-cultivation-field-practices.mp4", title: { en: "Crop Cultivation & Field Practices", fr: "Culture des plantes et pratiques agricoles", ar: "زراعة المحاصيل والممارسات الحقلية" }, description: { en: "Field footage of young crops growing in organised rows, with irrigation infrastructure visible between the plants.", fr: "Images de jeunes cultures disposées en rangées organisées, avec des équipements d’irrigation visibles entre les plants.", ar: "لقطات لمحاصيل فتية تنمو في صفوف منظمة، مع ظهور تجهيزات الري بين النباتات." }, category: { en: "Crop production", fr: "Production végétale", ar: "إنتاج المحاصيل" } }
];

const uploadedVideos = [
 {src:"https://res.cloudinary.com/epfn4kv3/video/upload/v1797353450/Industrial_Project_Showcase_AgriHub_Congo_Business_Motion_1080p.mp4",title:"AgriHub Congo — Industrial Processing Project",category:"Agro-processing · Republic of the Congo",description:"Industrial processing, storage and logistics project footage."},
 {src:"https://res.cloudinary.com/epfn4kv3/video/upload/v1797353465/VLOG_Une_journ%C3%A9e_d_envoi_de_Machines_Agricoles_de_Lom%C3%A9_vers_Pointe-Noire_au_Congo_Coulisses__480p_4.mp4",title:"Agricultural Machinery Shipment to Congo",category:"Agricultural logistics · Togo to Republic of the Congo",description:"A behind-the-scenes look at agricultural machinery shipment preparation and delivery to Pointe-Noire."},
 {src:"https://res.cloudinary.com/epfn4kv3/video/upload/v1797353452/Kihamba_Chaga_home_gardens_on_the_slopes_of_Mount_Kilimanjaro_480p.mp4",title:"Kihamba Chaga Home Gardens",category:"Agroforestry · Tanzania",description:"A film about traditional Chaga home gardens and their integrated agroforestry system."},
 {src:"https://res.cloudinary.com/epfn4kv3/video/upload/v1797353494/Nsima_culinary_tradition_of_Malawi_480p.mp4",title:"Nsima — Culinary Tradition of Malawi",category:"Maize · food processing · Malawi",description:"A documentary on maize preparation, milling and food traditions around nsima."},
 {src:"https://res.cloudinary.com/epfn4kv3/video/upload/v1797353816/Les_femmes_ouest_africaines_d%C3%A9fendent_l_huile_de_palme_traditionnelle_360p.mp4",title:"Women and Traditional Palm Oil Processing",category:"Oil palm · processing · West Africa",description:"A documentary on smallholder palm-fruit harvesting and women-led traditional processing."},
 {src:"https://res.cloudinary.com/epfn4kv3/video/upload/v1797354220/M%C3%A9canisation_agricole_le_Congo_%C3%A9quipe_ses_paysans_en_tracteurs_480p.mp4",title:"Agricultural Mechanisation in Congo",category:"Farm mechanisation · Republic of the Congo",description:"Footage showing the provision and use of tractors to support agricultural field operations in Congo."},
 {src:"https://res.cloudinary.com/epfn4kv3/video/upload/v1797354693/Processing_cassava_into_gari_and_atti%C3%A9k%C3%A9_in_Congo_360p.mp4",title:"Cassava Processing in Congo",category:"Cassava · agro-processing · Republic of the Congo",description:"Processing cassava into gari and attiéké, highlighting local value addition."},
 {src:"https://res.cloudinary.com/epfn4kv3/video/upload/v1797355789/Congo_Inside_Africa_s_Most_Extreme_River_Transport_240p.mp4",title:"Congo River Transport",category:"Waterways · shipping and logistics · Republic of the Congo",description:"A documentary journey through river transport and inland waterway logistics in the Congo basin."},
 {src:"https://res.cloudinary.com/epfn4kv3/video/upload/v1797358495/LES_GRANDS_TRAVAUX_DU_CONGO_20_ANS_DE_TRANSFORMATION_2006-2026__240p.mp4",title:"Les grands travaux du Congo — 2006–2026",category:"Infrastructure · Republic of the Congo",description:"A documentary overview of major construction and infrastructure works in the Republic of the Congo."},
 {src:"https://res.cloudinary.com/epfn4kv3/video/upload/v1797357383/THE_FIRST_FLOOR_IS_COMING_REBAR_ELECTRIC_PLUMBING_ROAD_TO_THIRD_FLOOR_360p.mp4",title:"Building a House — First-Floor Construction",category:"Housing · construction · structural works",description:"A construction-site episode covering reinforcement, electrical work and plumbing as a building progresses."},
 {src:"https://res.cloudinary.com/epfn4kv3/video/upload/v1797356048/%EF%B8%8FHenan_Highway_Engineering_Group_Co_Ltd_-_Promo_Video_360p.mp4",title:"Henan Highway Engineering Group — Promotional Film",category:"Highway engineering · construction",description:"A promotional film from Henan Highway Engineering Group, focused on its highway engineering and construction work."}
].map(video=>({...video,key:video.src,hosted:true as const}));

const videoCopy = {
  en: { previous: "Previous", next: "Next", of: "of", videos: "videos", showing: "Showing" },
  fr: { previous: "Précédent", next: "Suivant", of: "sur", videos: "vidéos", showing: "Affichage" },
  ar: { previous: "السابق", next: "التالي", of: "من", videos: "فيديوهات", showing: "عرض" }
};

export function ProductionCatalogue({locale, page = 1, featuredVideos}:{locale:Locale; page?:number; featuredVideos?:FeaturedVideo[]}) {
 const fr=locale==="fr";
 const copy=videoCopy[locale] ?? videoCopy.en;
 const allVideos = [
   ...(featuredVideos?.length === 3 ? featuredVideos : fallbackFeaturedVideos).map(video=>({...video, key:video.src, hosted:true as const})),
   ...uploadedVideos
 ];
 const pageSize=6;
 const totalPages=Math.max(1,Math.ceil(allVideos.length/pageSize));
 const currentPage=Math.min(Math.max(1,page),totalPages);
 const visibleVideos=allVideos.slice((currentPage-1)*pageSize,currentPage*pageSize);
 const pageHref=(n:number)=>n===1?"/"+locale+"/productions":"/"+locale+"/productions?page="+n;
 const pageNumbers=totalPages<=7?Array.from({length:totalPages},(_,i)=>i+1):[1,...(currentPage>3?["start" as const]:[]),...Array.from({length:Math.max(0,Math.min(totalPages-2,currentPage+1)-Math.max(2,currentPage-1)+1)},(_,i)=>Math.max(2,currentPage-1)+i),...(currentPage<totalPages-2?["end" as const]:[]),totalPages];
 return <main>
  <section className="page-hero"><div className="container"><div className="kicker">AGRIPROSPÈRE / {fr?"FILIÈRES":"PRODUCTION"}</div><h1>{fr?"Cultures, élevage & aquaculture":"Crops, livestock & aquaculture"}</h1><p>{fr?"Un aperçu des principales filières agricoles et alimentaires.":"Explore our production sectors, from field crops to livestock and aquaculture."}</p><span>{productionCount} {fr?"filières":"production lines"} · 12 {fr?"familles":"groups"}</span></div></section>

  <section className="section production-video-section"><div className="container">
   <div className="section-heading"><div><div className="kicker">AGRIPROSPÈRE / FILMS DE TERRAIN</div><h2>{fr?"Voir les filières en action":"See the work in action"}</h2><p>{fr?"Les trois vidéos de l’entreprise apparaissent en premier, avant les autres vidéos.":"The three featured company videos appear first, before the remaining videos."}</p></div></div>
   <div className="production-video-grid production-video-embed-grid">
    {visibleVideos.map(video=><article className="production-video-card" key={video.key}>
     <div className="production-video-embed"><video controls playsInline preload="metadata" src={video.src} aria-label={typeof video.title === "string" ? video.title : (video.title[locale] ?? video.title.en)}>Your browser does not support embedded video.</video></div>
     <div className="production-video-copy"><span className="kicker">{typeof video.category === "string" ? video.category : (video.category[locale] ?? video.category.en)}</span><h3>{typeof video.title === "string" ? video.title : (video.title[locale] ?? video.title.en)}</h3><p>{typeof video.description === "string" ? video.description : (video.description[locale] ?? video.description.en)}</p></div>
    </article>)}
   </div>
   <nav className="video-pagination" aria-label={locale==="fr"?"Pagination des vidéos":locale==="ar"?"ترقيم صفحات الفيديو":"Video pagination"}>
    <div className="video-pagination-summary">{copy.showing} <strong>{(currentPage-1)*pageSize+1}–{Math.min(currentPage*pageSize,allVideos.length)}</strong> {copy.of} {allVideos.length} {copy.videos}</div>
    <div className="video-pagination-controls">
     {currentPage>1?<a className="video-page-direction" href={pageHref(currentPage-1)}>← <span>{copy.previous}</span></a>:<span className="video-page-direction is-disabled">← <span>{copy.previous}</span></span>}
     <div className="video-pagination-numbers">{pageNumbers.map(item=>item==="start"||item==="end"?<span className="video-page-ellipsis" key={item}>…</span>:<a key={item} href={pageHref(item)} aria-current={item===currentPage?"page":undefined} className={item===currentPage?"is-active":""}>{item}</a>)}</div>
     {currentPage<totalPages?<a className="video-page-direction" href={pageHref(currentPage+1)}><span>{copy.next}</span> →</a>:<span className="video-page-direction is-disabled"><span>{copy.next}</span> →</span>}
    </div>
   </nav>
  </div></section>

  <section className="section production-groups-section"><div className="container">
   {productionGroups.map((group,i)=><section key={group.title} className="production-family">
    <div className="section-heading"><div><div className="kicker">0{i+1} / AGRIPROSPÈRE</div><h2>{group.title}</h2></div><span className="section-index">{group.items.length} {fr?"filières":"items"}</span></div>
    <div className="production-family-card">
     {group.image?<div className="production-family-image" role="img" aria-label={group.title} style={{backgroundImage:'url("'+group.image+'")'}}/>:<div className="production-family-image production-family-image-placeholder" aria-hidden="true"><span>🌱</span></div>}
     <div className="production-family-content"><p>{fr?"Filières de production de cette famille :":"Production lines in this family:"}</p><ul className="production-item-list">{group.items.map((item,j)=><li key={item}><span>{String(j+1).padStart(2,"0")}</span>{item}</li>)}</ul></div>
    </div>
   </section>)}
  </div></section>
 </main>
}
