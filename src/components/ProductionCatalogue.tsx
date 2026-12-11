import { productionGroups, productionCount } from "@/data/production-catalog";
import type { Locale } from "@/lib/i18n";

const fieldVideos = [
 {id:"UanIO5AbSOI",title:"AgriHub Congo — industrial processing project",category:"Agro-processing · Republic of the Congo",description:"Seed processing, industrial infrastructure, storage and logistics."},
 {id:"PAXyE6z7Faw",title:"Agricultural machinery shipment to Congo",category:"Agricultural logistics · Togo to Republic of the Congo",description:"Behind-the-scenes coverage of machinery shipment preparation and logistics."},
 {id:"rMogCz5N_-8",title:"Nigeria’s large-scale farming and food production",category:"Crops · livestock · food processing · Nigeria",description:"A broad documentary following several agricultural value chains."},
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
 ,{id:"gMg73Ypwb0g",title:"Catfish is good business in Nigeria",category:"Aquaculture · catfish · Nigeria",description:"FAO documentary on Nigerian fish farmers strengthening commercial catfish production, feed systems, processing and market access.",source:"FAO"}
 ,{id:"td71UDSwGJk",title:"Beans driving change in Malawi",category:"Pulses · beans · Malawi",description:"A field story on improved bean seed, farmer organisation and market links helping smallholder communities strengthen income, nutrition and resilience.",source:"Pan-Africa Bean Research Alliance"}
 ,{id:"AGr7DiMEFAY",title:"Zimbabwe — Fish farmers are special people",category:"Aquaculture · tilapia · Zimbabwe",description:"A profile of tilapia farmers and the development of a productive, sustainable aquaculture industry in Zimbabwe.",source:"FAO / FISH4ACP"}
 ,{id:"4AKiaL4UoC8",title:"Community vegetable gardens — from nursery to harvest",category:"Vegetables · horticulture · Africa",description:"FAO tutorial following the vegetable production cycle from community nurseries and transplanting through garden management and harvest.",source:"FAO"}
 ,{id:"8t6uDyjgXkg",title:"East African farm skills — cabbage, poultry and bananas",category:"Vegetables · poultry · bananas · Uganda",description:"A practical farm episode covering cabbage production, water harvesting, soil testing, poultry hygiene and banana management.",source:"AKZ TV / FAO"}
 ,{id:"Mxr8VtaIruQ",title:"A livestock market transformed in Senegal",category:"Livestock · pastoral value chains · Senegal",description:"A livestock farmer and trader explains how a modernized market supports safer transactions and stronger pastoral livelihoods.",source:"PRAPS-2 / FAO"}
 ,{id:"hf2b9FLsQcE",title:"Napier grass — a growing fodder business in Kenya",category:"Forage · Napier grass · dairy farming · Kenya",description:"A farm visit showing how a Kenyan producer grows, harvests and supplies high-yield Napier fodder to dairy and livestock farmers.",source:"EcoFrontline Africa"}
 ,{id:"3fRdq40HwRY",title:"Bringing people together over a cup of tea",category:"Tea · smallholder farming · Kenya and beyond",description:"A story about tea-growing communities, smallholder livelihoods and the need for sustainable production and stronger market opportunities.",source:"FAO"}
 ,{id:"CIWXTwtES5I",title:"Behind every cup of coffee",category:"Coffee · agroforestry · global",description:"A FAO film following the people and farming systems behind coffee, from growing and harvesting to the value chain connecting producers with markets.",source:"FAO"}
 ,{id:"dD0-rimvGL4",title:"Banana and plantain growers strengthen soil health",category:"Bananas · plantains · soil management",description:"A producer-focused film on practical soil science training that helps banana and plantain growers improve soil management and productivity.",source:"FAO"}
 ,{id:"YOCTE6hUONQ",title:"Beekeeping, honey making and better markets in Uganda",category:"Honeybees · apiculture · Uganda",description:"A participatory community film showing beekeeping practices, honey production and improved market opportunities for rural households.",source:"FAO"}
 ,{id:"guLYbHUxtAo",title:"Communal farming strengthens food production in northeast Nigeria",category:"Cereals · mixed cropping · Nigeria",description:"An FAO field story on communal farming in Borno, Adamawa and Yobe, highlighting improved seeds, mechanised land preparation and community food production.",source:"FAO"}

];

const constructionVideos = [
 {id:"-y4FVL-1jJU",title:"Building the Pathways — Road Construction in Kenya",category:"Roads · civil engineering · Kenya",description:"A road-construction documentary following Henan Highway Engineering Group work across Kenyan counties, with machinery, site progress and community interviews.",source:"Janeson Films"},
 {id:"obuS12HuUSc",title:"DR Congo’s Major Infrastructure Projects",category:"Roads · ports · bridges · public infrastructure · DRC",description:"A documentary overview of major infrastructure programmes, including transport and public works.",source:"Kimpwanza"},
 {id:"kP9VZv0sBrs",title:"Les grands travaux du Congo — 2006–2026",category:"Roads · dams · ports · airports · public buildings · Republic of the Congo",description:"A documentary overview of major construction and infrastructure works in the Republic of the Congo.",source:"Kimpwanza"},
 {id:"Y_O1ObZprp8",title:"Second Niger Bridge and Highway — Full Tour",category:"Bridge construction · highway · Nigeria",description:"A field tour of the Second Niger Bridge, its connecting roads and the Obosi interchange.",source:"Jonas Chigozie"},
 {id:"gH4rztuvYsg",title:"Building a House in Africa — Structural Work on Site",category:"Housing · concrete · reinforcement · electrical and plumbing",description:"A construction-site episode showing reinforcement steel, slab preparation, electrical conduits, plumbing and African construction workers at work.",source:"The African Build"}
];

export function ProductionCatalogue({locale}:{locale:Locale}) {
 const fr=locale==="fr";
 return <main>
  <section className="page-hero"><div className="container"><div className="kicker">AGRIPROSPÈRE / {fr?"FILIÈRES":"PRODUCTION"}</div><h1>{fr?"Cultures, élevage & aquaculture":"Crops, livestock & aquaculture"}</h1><p>{fr?"Un aperçu des principales filières agricoles et alimentaires.":"Explore our production sectors, from field crops to livestock and aquaculture."}</p><span>{productionCount} {fr?"filières":"production lines"} · 12 {fr?"familles":"groups"} · {fieldVideos.length + constructionVideos.length} {fr?"vidéos":"videos"}</span></div></section>

  <section className="section production-video-section"><div className="container">
   <div className="section-heading"><div><div className="kicker">AGRIPROSPÈRE / FILMS DE TERRAIN</div><h2>{fr?"Voir les filières en action":"See the work in action"}</h2><p>{fr?"Une sélection de films sur les cultures, les élevages, l’aquaculture et les chaînes de valeur africaines.":"A curated selection covering crops, livestock, aquaculture and African value chains."}</p></div><span className="section-index">25 {fr?"FILMS AGRICOLES":"AGRICULTURE FILMS"}</span></div>
   <div className="production-video-grid production-video-embed-grid">
    {fieldVideos.map(video=><article className="production-video-card" key={video.id}>
     <div className="production-video-embed"><iframe src={`https://www.youtube-nocookie.com/embed/${video.id}`} title={video.title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/></div>
     <div className="production-video-copy"><span className="kicker">{video.category}</span><h3>{video.title}</h3><p>{video.description}</p><a href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noreferrer">Open original video ↗</a></div>
    </article>)}
   </div>
   <div className="production-source-note"><strong>{fr?"Construction et infrastructures":"Construction and infrastructure"}:</strong> {fr?"La galerie officielle du Parc Agro de Bukanga-Lonzo documente les travaux de silos, de moulins, de serres et les équipes sur site.":"The official Parc Agro Bukanga-Lonzo gallery documents silo, mill and greenhouse construction, including workers on site."} <a href="https://www.parcagro.com/index.php/gallery?id=376" target="_blank" rel="noreferrer">{fr?"Voir la galerie source":"Open source gallery"} ↗</a></div>
  </div></section>
  <section className="section construction-video-section"><div className="container">
   <div className="section-heading"><div><div className="kicker">AGRIPROSPÈRE / CONSTRUCTION & INFRASTRUCTURE</div><h2>{fr?"Construction, ouvrages & infrastructures":"Construction, engineering & infrastructure"}</h2><p>{fr?"Reportages documentaires sur les routes, les ouvrages, les ports et les grands chantiers africains.":"Documentary coverage of roads, civil works, ports and major African construction projects."}</p></div><span className="section-index">05 {fr?"FILMS CONSTRUCTION":"CONSTRUCTION FILMS"}</span></div>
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
    <div className="division-grid">
     {group.items.map((item,j)=><article className="division-card" key={item}>
      <img className="division-media" src={`https://loremflickr.com/900/650/${item.imageQuery}`} alt={`${item.name} farming and production`} loading="lazy" decoding="async" />
      <div className="division-content"><span className="kicker">{String(j+1).padStart(2,"0")} / {group.title}</span><h3>{item.name}</h3><p>{fr?"Production, collecte, conditionnement et valorisation selon les besoins des marchés locaux et régionaux.":"Production, harvesting, handling and value addition adapted to local and regional markets."}</p></div>
     </article>)}
    </div>
   </section>)}
  </div></section>
 </main>
}