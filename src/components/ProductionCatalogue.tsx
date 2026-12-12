import Image from "next/image";
import { productionGroups, productionCount } from "@/data/production-catalog";
import type { Locale } from "@/lib/i18n";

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
 ,{id:"bY864fi0Ano",title:"Women cassava growers building resilient value chains",category:"Cassava · agroforestry · Côte d’Ivoire",description:"FAO–UNDP field story following women cassava growers using agroforestry, improving yields and creating value-added products such as attiéké.",source:"FAO"}
 ,{id:"td71UDSwGJk",title:"Beans driving change in Malawi",category:"Pulses · beans · Malawi",description:"A field story on improved bean seed, farmer organisation and market links helping smallholder communities strengthen income, nutrition and resilience.",source:"Pan-Africa Bean Research Alliance"}
 ,{id:"AGr7DiMEFAY",title:"Zimbabwe — Fish farmers are special people",category:"Aquaculture · tilapia · Zimbabwe",description:"A profile of tilapia farmers and the development of a productive, sustainable aquaculture industry in Zimbabwe.",source:"FAO / FISH4ACP"}
 ,{id:"4AKiaL4UoC8",title:"Community vegetable gardens — from nursery to harvest",category:"Vegetables · horticulture · Africa",description:"FAO tutorial following the vegetable production cycle from community nurseries and transplanting through garden management and harvest.",source:"FAO"}
 ,{id:"8t6uDyjgXkg",title:"East African farm skills — cabbage, poultry and bananas",category:"Vegetables · poultry · bananas · Uganda",description:"A practical farm episode covering cabbage production, water harvesting, soil testing, poultry hygiene and banana management.",source:"AKZ TV / FAO"}
 ,{id:"Mxr8VtaIruQ",title:"A livestock market transformed in Senegal",category:"Livestock · pastoral value chains · Senegal",description:"A livestock farmer and trader explains how a modernized market supports safer transactions and stronger pastoral livelihoods.",source:"PRAPS-2 / FAO"}
 ,{id:"hf2b9FLsQcE",title:"Napier grass — a growing fodder business in Kenya",category:"Forage · Napier grass · dairy farming · Kenya",description:"A farm visit showing how a Kenyan producer grows, harvests and supplies high-yield Napier fodder to dairy and livestock farmers.",source:"EcoFrontline Africa"}
 ,{id:"3fRdq40HwRY",title:"Bringing people together over a cup of tea",category:"Tea · smallholder farming · Kenya and beyond",description:"A story about tea-growing communities, smallholder livelihoods and the need for sustainable production and stronger market opportunities.",source:"FAO"}
 ,{id:"CIWXTwtES5I",title:"Behind every cup of coffee",category:"Coffee · agroforestry · global",description:"A FAO film following the people and farming systems behind coffee, from growing and harvesting to the value chain connecting producers with markets.",source:"FAO"}
 ,{id:"dD0-rimvGL4",title:"Banana and plantain growers strengthen soil health",category:"Bananas · plantains · soil management",description:"A producer-focused film on practical soil science training that helps banana and plantain growers improve soil management and productivity.",source:"FAO"}
 ,{id:"YOCTE6hUONQ",title:"Beekeeping, honey making and better markets in Uganda",category:"Honeybees · apiculture · Uganda",description:"A participatory community film showing beekeeping practices, honey production and improved market opportunities for rural households.",source:"FAO"},
 {id:"2X5Y1abXFZ4",title:"Building climate resilience through small-scale irrigation in West and Central Africa",category:"Irrigation · climate resilience · West and Central Africa",description:"FAO, IFAD and national partners show how small-scale irrigation helps family farmers adapt to climate change.",source:"FAO"},
 {id:"17H_U-wwLEc",title:"Efficient rice farming practices and value chains in Sub-Saharan Africa",category:"Rice · production · value chains · Africa",description:"FAO knowledge exchange on practical rice production methods and stronger regional value chains.",source:"FAO / AfricaRice"},
 {id:"OzFSNZfBcFc",title:"Climate-smart agriculture in action across Africa",category:"Climate-smart agriculture · Kenya · Malawi · Zambia",description:"FAO presents practical approaches that help farmers strengthen resilience and protect natural resources.",source:"FAO"},
 {id:"lBwhVgux9i4",title:"Planting a green revolution in African rice production",category:"Rice · seed systems · Gabon · Senegal",description:"A documentary on African rice development, resilient varieties and local capacity building.",source:"Rural Development Administration of Korea"},
 {id:"cAnKc4eoHtU",title:"Powering African farms with solar water pumps",category:"Solar irrigation · renewable energy · Africa",description:"The International Solar Alliance explains solar water-pumping systems and the skills needed to operate and maintain them.",source:"International Solar Alliance"},
 {id:"WSwdtGt1CrM",title:"Solar-powered irrigation transforms farming in Uganda",category:"Irrigation · smallholder farming · Uganda",description:"Farm Africa follows a Ugandan grower using solar irrigation and sustainable practices to improve resilience and income.",source:"Farm Africa"},
 {id:"07L59PkD74o",title:"Fish farming tips — choosing and using quality feeds",category:"Aquaculture · fish feed · Kenya",description:"Practical Farm Africa guidance on feeding pond fish efficiently, reducing waste and improving farm returns.",source:"Farm Africa"},
 {id:"S3d3-wvbVcE",title:"Building earthen fishponds for aquaculture",category:"Aquaculture · pond construction · Kenya",description:"Farm Africa explains site selection, soil and water assessment, and the basics of constructing earthen fishponds.",source:"Farm Africa"},
 {id:"8VMJVrYm-Vc",title:"Regreening the valley in Tigray",category:"Agroforestry · land restoration · Ethiopia",description:"A Farm Africa documentary on restoring degraded land and creating livelihoods through beekeeping, livestock and orchards.",source:"Farm Africa"},
 {id:"W0Ah9thSlaE",title:"Fish farming for conservation and community growth in Zambia",category:"Aquaculture · cooperative development · Zambia",description:"FAO follows a cooperative using fish farming to strengthen livelihoods while supporting wildlife conservation.",source:"FAO"},
 {id:"9v1xlaAJyss",title:"Fish farming expansion in Burkina Faso",category:"Aquaculture · fish feed · Burkina Faso",description:"A report on landlocked Burkina Faso’s efforts to expand fish farming and domestic aquaculture supply.",source:"New Africa Farming"},
];

const constructionVideos = [
 {id:"-y4FVL-1jJU",title:"Building the Pathways — Road Construction in Kenya",category:"Roads · civil engineering · Kenya",description:"A road-construction documentary following Henan Highway Engineering Group work across Kenyan counties, with machinery, site progress and community interviews.",source:"Janeson Films"},
 {id:"obuS12HuUSc",title:"DR Congo’s Major Infrastructure Projects",category:"Roads · ports · bridges · public infrastructure · DRC",description:"A documentary overview of major infrastructure programmes, including transport and public works.",source:"Kimpwanza"},
 {id:"kP9VZv0sBrs",title:"Les grands travaux du Congo — 2006–2026",category:"Roads · dams · ports · airports · public buildings · Republic of the Congo",description:"A documentary overview of major construction and infrastructure works in the Republic of the Congo.",source:"Kimpwanza"},
 {id:"gH4rztuvYsg",title:"Building a House in Africa — Structural Work on Site",category:"Housing · concrete · reinforcement · electrical and plumbing",description:"A construction-site episode showing reinforcement steel, slab preparation, electrical conduits, plumbing and African construction workers at work.",source:"The African Build"},
 {id:"yVhXhtpIRfM",title:"How new road infrastructure is supporting communities in DR Congo",category:"Roads · bridges · drainage · DR Congo",description:"UNOPS and the World Bank document road, bridge and drainage works improving rural connectivity.",source:"UNOPS / World Bank"},
 {id:"elYZ_EcGZlU",title:"Kenya’s community-powered road project",category:"Road construction · local enterprise · Kenya",description:"A World Bank film on labour-based road maintenance, local jobs and rural connectivity in Kenya.",source:"World Bank"},
];

const hostedVideos = [
 {id:"cassava-processing-stock",src:"https://res.cloudinary.com/epfn4kv3/video/upload/q_auto:eco,vc_auto/v1796984860/agriprospere/company-projects/videos/cassava-processing-stock.mp4",title:"Cassava processing",category:"Agro-processing",description:"Video footage focused on cassava processing operations and value addition."},
 {id:"tropical-crop-harvest-stock",src:"https://res.cloudinary.com/epfn4kv3/video/upload/q_auto:eco,vc_auto/v1796984892/agriprospere/company-projects/videos/tropical-crop-harvest-stock.mp4",title:"Tropical crop harvest",category:"Crop production",description:"Harvest footage illustrating crop production activities in tropical farming systems."},
 {id:"cargo-terminal-stock",src:"https://res.cloudinary.com/epfn4kv3/video/upload/q_auto:eco,vc_auto/v1796984885/agriprospere/company-projects/videos/cargo-terminal-stock.mp4",title:"Cargo terminal operations",category:"Shipping & logistics",description:"Footage of cargo handling and freight movement within a terminal environment."},
 {id:"residential-development-stock",src:"https://res.cloudinary.com/epfn4kv3/video/upload/q_auto:eco,vc_auto/v1796984875/agriprospere/company-projects/videos/residential-development-stock.mp4",title:"Residential development",category:"Real estate",description:"Video footage presenting a residential development and property planning environment."},
];

export function ProductionCatalogue({locale}:{locale:Locale}) {
 const fr=locale==="fr";
 return <main>
  <section className="page-hero"><div className="container"><div className="kicker">AGRIPROSPÈRE / {fr?"FILIÈRES":"PRODUCTION"}</div><h1>{fr?"Cultures, élevage & aquaculture":"Crops, livestock & aquaculture"}</h1><p>{fr?"Un aperçu des principales filières agricoles et alimentaires.":"Explore our production sectors, from field crops to livestock and aquaculture."}</p><span>{productionCount} {fr?"filières":"production lines"} · 12 {fr?"familles":"groups"} · {fieldVideos.length + constructionVideos.length} {fr?"vidéos":"videos"}</span></div></section>

  <section className="section hosted-video-section"><div className="container">
   <div className="section-heading"><div><div className="kicker">AGRIPROSPÈRE / VIDÉOS INTÉGRÉES</div><h2>{fr?"Vidéos hébergées directement":"Videos hosted directly on our site"}</h2><p>{fr?"Lancez la lecture directement sur cette page, sans lecteur vidéo externe.":"Play the videos directly on this page, without an external video player."}</p></div><span className="section-index">{hostedVideos.length} {fr?"VIDÉOS":"VIDEOS"}</span></div>
   <div className="production-video-grid production-video-embed-grid">
    {hostedVideos.map(video=><article className="production-video-card" key={video.id}>
     <div className="production-video-embed"><video controls playsInline preload="metadata" src={video.src} aria-label={video.title}/></div>
     <div className="production-video-copy"><span className="kicker">{video.category}</span><h3>{video.title}</h3><p>{video.description}</p></div>
    </article>)}
   </div>
  </div></section>
  <section className="section production-video-section"><div className="container">
   <div className="section-heading"><div><div className="kicker">AGRIPROSPÈRE / FILMS DE TERRAIN</div><h2>{fr?"Voir les filières en action":"See the work in action"}</h2><p>{fr?"Une sélection de films sur les cultures, les élevages, l’aquaculture et les chaînes de valeur africaines.":"A curated selection covering crops, livestock, aquaculture and African value chains."}</p></div><span className="section-index">{fieldVideos.length} {fr?"FILMS AGRICOLES":"AGRICULTURE FILMS"}</span></div>
   <div className="production-video-grid production-video-embed-grid">
    {fieldVideos.map(video=><article className="production-video-card" key={video.id}>
     <div className="production-video-embed"><iframe src={`https://www.youtube-nocookie.com/embed/${video.id}`} title={video.title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/></div>
     <div className="production-video-copy"><span className="kicker">{video.category}</span><h3>{video.title}</h3><p>{video.description}</p><a href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noreferrer">Open original video ↗</a></div>
    </article>)}
   </div>
   <div className="production-source-note"><strong>{fr?"Construction et infrastructures":"Construction and infrastructure"}:</strong> {fr?"La galerie officielle du Parc Agro de Bukanga-Lonzo documente les travaux de silos, de moulins, de serres et les équipes sur site.":"The official Parc Agro Bukanga-Lonzo gallery documents silo, mill and greenhouse construction, including workers on site."} <a href="https://www.parcagro.com/index.php/gallery?id=376" target="_blank" rel="noreferrer">{fr?"Voir la galerie source":"Open source gallery"} ↗</a></div>
  </div></section>
  <section className="section construction-video-section"><div className="container">
   <div className="section-heading"><div><div className="kicker">AGRIPROSPÈRE / CONSTRUCTION & INFRASTRUCTURE</div><h2>{fr?"Construction, ouvrages & infrastructures":"Construction, engineering & infrastructure"}</h2><p>{fr?"Reportages documentaires sur les routes, les ouvrages, les ports et les grands chantiers africains.":"Documentary coverage of roads, civil works, ports and major African construction projects."}</p></div><span className="section-index">{constructionVideos.length} {fr?"FILMS CONSTRUCTION":"CONSTRUCTION FILMS"}</span></div>
   <div className="production-video-grid production-video-embed-grid">
    {constructionVideos.map(video=><article className="production-video-card" key={video.id}>
     <div className="production-video-embed"><iframe src={`https://www.youtube-nocookie.com/embed/${video.id}`} title={video.title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/></div>
     <div className="production-video-copy"><span className="kicker">{video.category}</span><h3>{video.title}</h3><p>{video.description}</p><small>{fr?"Source vidéo":"Video source"}: {video.source}</small><p><a href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noreferrer">{fr?"Voir la vidéo originale":"Watch original video"} ↗</a></p></div>
    </article>)}
   </div>
   <div className="production-source-note">{fr?"Autres ressources documentées : les travaux de routes, ponts et drainage soutenus par UNOPS et la Banque mondiale en République démocratique du Congo.":"Additional documented coverage: road, bridge and drainage works supported by UNOPS and the World Bank in the Democratic Republic of the Congo."} <a href="https://www.unops.org/news-and-stories/videos/how-new-road-infrastructure-is-supporting-communities-in-democratic-republic-of-congo" target="_blank" rel="noreferrer">{fr?"Voir le reportage UNOPS":"View UNOPS report"} ↗</a></div>
  </div></section>
  <section className="section"><div className="container">
   {productionGroups.map((group,i)=><section key={group.title} style={{marginBottom:72}}>
    <div className="section-heading"><div><div className="kicker">0{i+1} / AGRIPROSPÈRE</div><h2>{group.title}</h2></div><span className="section-index">{group.items.length} {fr?"filières":"items"}</span></div>
    <div style={{display:"grid",gridTemplateColumns:"minmax(0, 1fr)",gap:24}}>
     <Image unoptimized width={1400} height={560} className="division-media" style={{width:"100%",height:"clamp(220px, 34vw, 420px)",objectFit:"cover",borderRadius:18}} src={group.image} alt={`${group.title} production and farming`} loading="lazy" />
     <div className="production-items-grid" style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,220px),1fr))",gap:12}}>
      {group.items.map((item,j)=><article className="production-item-card" key={item.name} style={{padding:18,border:"1px solid rgba(36,70,49,.14)",borderRadius:14,background:"var(--surface, #fff)"}}>
       <Image unoptimized width={900} height={650} className="production-item-image" style={{width:"100%",height:150,objectFit:"cover",borderRadius:10,marginBottom:12}} src={item.image} alt={`${item.name} crop and production`} loading="lazy" />
       <span className="kicker">{String(j+1).padStart(2,"0")} / {group.title}</span><h3 style={{marginTop:8,marginBottom:8}}>{item.name}</h3><p style={{margin:0,fontSize:14,lineHeight:1.6,color:"var(--muted, #64746a)"}}>{fr?"Production, collecte, conditionnement et valorisation selon les besoins des marchés locaux et régionaux.":"Production, harvesting, handling and value addition adapted to local and regional markets."}</p>
      </article>)}
     </div>
    </div>
   </section>)}
  </div></section>
 </main>
}