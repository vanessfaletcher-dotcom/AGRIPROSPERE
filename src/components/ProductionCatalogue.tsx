import { productionGroups, productionCount } from "@/data/production-catalog";
import type { Locale } from "@/lib/i18n";

const featuredVideos = [
  { src: "https://res.cloudinary.com/epfn4kv3/video/upload/v1797117349/agriprospere/homepage-projects/orchard-development-field-operations.mp4", title: { en: "Orchard Development & Field Operations", fr: "Développement de vergers et opérations de terrain", ar: "تطوير البساتين والعمليات الميدانية" }, description: { en: "An aerial view of cultivated orchard landscapes, showing organised planting patterns and agricultural field operations.", fr: "Une vue aérienne de paysages de vergers cultivés, présentant des plantations organisées et des opérations agricoles sur le terrain.", ar: "مشاهد جوية لبساتين مزروعة تُظهر تنظيم الغرس والعمليات الزراعية الميدانية." }, category: { en: "Orchard development", fr: "Développement de vergers", ar: "تطوير البساتين" } },
  { src: "https://res.cloudinary.com/epfn4kv3/video/upload/v1797117354/agriprospere/homepage-projects/successful-orchard-establishment.mp4", title: { en: "How to Establish a Successful Orchard", fr: "Comment réussir son verger", ar: "كيفية إنشاء بستان ناجح" }, description: { en: "A French-language field resource presenting orchard establishment and practical considerations for developing a productive orchard.", fr: "Une ressource vidéo en français consacrée à la création d’un verger et aux aspects pratiques de son développement.", ar: "مورد ميداني باللغة الفرنسية حول تأسيس البساتين والجوانب العملية لتطويرها." }, category: { en: "Orchard establishment", fr: "Création de vergers", ar: "إنشاء البساتين" } },
  { src: "https://res.cloudinary.com/epfn4kv3/video/upload/v1797117359/agriprospere/homepage-projects/crop-cultivation-field-practices.mp4", title: { en: "Crop Cultivation & Field Practices", fr: "Culture des plantes et pratiques agricoles", ar: "زراعة المحاصيل والممارسات الحقلية" }, description: { en: "Field footage of young crops growing in organised rows, with irrigation infrastructure visible between the plants.", fr: "Images de jeunes cultures disposées en rangées organisées, avec des équipements d’irrigation visibles entre les plants.", ar: "لقطات لمحاصيل فتية تنمو في صفوف منظمة، مع ظهور تجهيزات الري بين النباتات." }, category: { en: "Crop production", fr: "Production végétale", ar: "إنتاج المحاصيل" } }
];

const fieldVideos = [
 {id:"UanIO5AbSOI",title:"AgriHub Congo — industrial processing project",category:"Agro-processing · Republic of the Congo",description:"Seed processing, industrial infrastructure, storage and logistics."},
 {id:"PAXyE6z7Faw",title:"Agricultural machinery shipment to Congo",category:"Agricultural logistics · Togo to Republic of the Congo",description:"Behind-the-scenes coverage of machinery shipment preparation and logistics."},
 {id:"awI5kSu9DhE",title:"African harvests and export crops",category:"Cashew · sesame · cotton · vanilla · Africa",description:"A documentary covering diverse African harvests and commercial crops."},
 {id:"JFaRs8L8QnY",title:"Kihamba agroforestry in Tanzania",category:"Bananas · coffee · mixed farming · Tanzania",description:"FAO film on a traditional multi-layer forest garden and its production system."},
 {id:"jG_-e7y9F34",title:"Nsima and maize traditions in Malawi",category:"Maize · grain processing · Malawi",description:"UNESCO film documenting maize preparation, milling and food traditions."},
 {id:"Re_NbJHOrmk",title:"West African women and traditional palm oil",category:"Oil palm · processing · Benin",description:"A documentary on smallholder palm-fruit harvesting and women-led artisanal processing."},
 {id:"K8JKPVPBQSg",title:"Rice farming documentary",category:"Rice · crop production",description:"A documentary feature on rice production and farming practices."},
 {id:"ZP7pCjHCm1E",title:"Mechanised land preparation and harvest services",category:"Farm mechanisation · field operations",description:"Field footage covering mechanised land preparation and harvesting."},
 {id:"0e5w74fbogU",title:"Cassava flour processing facility",category:"Cassava · agro-processing",description:"Processing-focused footage related to cassava flour production."},
 {id:"6rlckDZSzFw",title:"Fishing community cooperative development",category:"Fisheries · community enterprise",description:"Field coverage of fisheries and cooperative development."},
 {id:"x91aBym8iVw",title:"River corridors and inland waterway transport",category:"Waterways · logistics",description:"Video coverage of inland waterway transport and river logistics."}
];

const constructionVideos = [
 {id:"-y4FVL-1jJU",title:"Building the Pathways — Road Construction in Kenya",category:"Roads · civil engineering · Kenya",description:"A road-construction documentary following engineering work, machinery and site progress."},
 {id:"obuS12HuUSc",title:"DR Congo’s Major Infrastructure Projects",category:"Roads · ports · bridges · public infrastructure · DRC",description:"A documentary overview of major infrastructure programmes, including transport and public works."},
 {id:"kP9VZv0sBrs",title:"Les grands travaux du Congo — 2006–2026",category:"Roads · dams · ports · airports · public buildings · Republic of the Congo",description:"A documentary overview of major construction and infrastructure works in the Republic of the Congo."},
 {id:"gH4rztuvYsg",title:"Building a House in Africa — Structural Work on Site",category:"Housing · concrete · reinforcement · electrical and plumbing",description:"A construction-site episode showing reinforcement steel, slab preparation, electrical conduits and plumbing."}
];

const videoCopy = {
  en: { previous: "Previous", next: "Next", of: "of", videos: "videos", showing: "Showing" },
  fr: { previous: "Précédent", next: "Suivant", of: "sur", videos: "vidéos", showing: "Affichage" },
  ar: { previous: "السابق", next: "التالي", of: "من", videos: "فيديوهات", showing: "عرض" }
};

export function ProductionCatalogue({locale, page = 1}:{locale:Locale; page?:number}) {
 const fr=locale==="fr";
 const copy=videoCopy[locale] ?? videoCopy.en;
 const allVideos = [
   ...featuredVideos.map(video=>({...video, key:video.src, hosted:true as const})),
   ...fieldVideos.map(video=>({...video, key:video.id, hosted:false as const})),
   ...constructionVideos.map(video=>({...video, key:video.id, hosted:false as const}))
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
     <div className="production-video-embed">{video.hosted
       ? <video controls playsInline preload="metadata" src={video.src} aria-label={video.title[locale] ?? video.title.en}>Your browser does not support embedded video.</video>
       : <iframe src={"https://www.youtube-nocookie.com/embed/"+video.id} title={video.title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/>}</div>
     <div className="production-video-copy"><span className="kicker">{video.hosted ? (video.category[locale] ?? video.category.en) : video.category}</span><h3>{video.hosted ? (video.title[locale] ?? video.title.en) : video.title}</h3><p>{video.hosted ? (video.description[locale] ?? video.description.en) : video.description}</p></div>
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
