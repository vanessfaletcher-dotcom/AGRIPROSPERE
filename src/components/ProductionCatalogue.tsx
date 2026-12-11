import { productionGroups, productionCount } from "@/data/production-catalog";
import type { Locale } from "@/lib/i18n";

export function ProductionCatalogue({locale}:{locale:Locale}) {
 const fr=locale==="fr";
 return <main>
  <section className="page-hero"><div className="container"><div className="kicker">AGRIPROSPÈRE / {fr?"FILIÈRES":"PRODUCTION"}</div><h1>{fr?"Cultures, élevage & aquaculture":"Crops, livestock & aquaculture"}</h1><p>{fr?"Un aperçu des principales filières agricoles et alimentaires.":"Explore our production sectors, from field crops to livestock and aquaculture."}</p><span>{productionCount} {fr?"filières":"production lines"} · 12 {fr?"familles":"groups"}</span></div></section>

  <section className="section production-video-section"><div className="container">
   <div className="section-heading"><div><div className="kicker">AGRIPROSPÈRE / FILMS DE TERRAIN</div><h2>{fr?"Voir les filières en action":"See the work in action"}</h2><p>{fr?"Aperçus vidéo de projets agricoles, industriels et logistiques documentés en Afrique.":"Video previews from documented agricultural, industrial and logistics projects in Africa."}</p></div></div>
   <div className="production-video-grid">
    <article className="production-video-card"><a className="production-video-frame" href="https://www.youtube.com/watch?v=UanIO5AbSOI" target="_blank" rel="noreferrer"><img src="https://img.youtube.com/vi/UanIO5AbSOI/hqdefault.jpg" alt="AgriHub Congo industrial project video preview"/><span className="video-play">▶</span></a><div className="production-video-copy"><span className="kicker">LOUDIMA · REPUBLIC OF THE CONGO</span><h3>AgriHub Congo — industrial processing project</h3><p>Project film describing the seed-processing facility, industrial infrastructure, storage and logistics delivered for the AgriHub project.</p><a href="https://www.youtube.com/watch?v=UanIO5AbSOI" target="_blank" rel="noreferrer">Watch source video ↗</a></div></article>
    <article className="production-video-card"><a className="production-video-frame" href="https://www.youtube.com/watch?v=PAXyE6z7Faw" target="_blank" rel="noreferrer"><img src="https://img.youtube.com/vi/PAXyE6z7Faw/hqdefault.jpg" alt="Agricultural machinery shipment video preview"/><span className="video-play">▶</span></a><div className="production-video-copy"><span className="kicker">LOMÉ → POINTE-NOIRE</span><h3>Agricultural machinery shipment to Congo</h3><p>Behind-the-scenes logistics coverage following the preparation and shipment of agricultural machinery from Togo to Pointe-Noire.</p><a href="https://www.youtube.com/watch?v=PAXyE6z7Faw" target="_blank" rel="noreferrer">Watch source video ↗</a></div></article>
   </div>
   <div className="production-source-note"><strong>{fr?"Construction et infrastructures":"Construction and infrastructure"}:</strong> {fr?"La galerie officielle du Parc Agro de Bukanga-Lonzo documente les travaux de silos, de moulins, de serres et les équipes sur site.":"The official Parc Agro Bukanga-Lonzo gallery documents silo, mill and greenhouse construction, including workers on site."} <a href="https://www.parcagro.com/index.php/gallery?id=376" target="_blank" rel="noreferrer">{fr?"Voir la galerie source":"Open source gallery"} ↗</a></div>
  </div></section>
  <section className="section"><div className="container">
   {productionGroups.map((group,i)=><section key={group.title} style={{marginBottom:72}}>
    <div className="section-heading"><div><div className="kicker">0{i+1} / AGRIPROSPÈRE</div><h2>{group.title}</h2></div><span className="section-index">{group.items.length} {fr?"filières":"items"}</span></div>
    <div className="division-grid">
     {group.items.map((item,j)=><article className="division-card" key={item}>
      <div className="division-media" style={{backgroundImage:`url("${group.image}")`,minHeight:190}}/>
      <div className="division-content"><span className="kicker">{String(j+1).padStart(2,"0")} / {group.title}</span><h3>{item}</h3><p>{fr?"Production, collecte, conditionnement et valorisation selon les besoins des marchés locaux et régionaux.":"Production, harvesting, handling and value addition adapted to local and regional markets."}</p></div>
     </article>)}
    </div>
    <div className="content-card" style={{marginTop:24}}>
     <h3>{fr?"Vidéos de terrain":"Field videos"} · {group.title}</h3>
     <p>{fr?"Accéder à des reportages et démonstrations filmées sur cette filière. Vérifier la durée et le contexte de chaque vidéo avant publication.":"Explore real-world field reports and demonstrations for this sector. Check each video's runtime and context before featuring it."}</p>
     <div className="cta-band-actions">
      <a className="text-link" href={`https://www.youtube.com/results?search_query=${encodeURIComponent(group.title+" farming production documentary 3 minutes")}`} target="_blank" rel="noreferrer">{fr?"Rechercher des reportages":"Find field documentaries"} ↗</a>
      <a className="text-link" href={`https://www.youtube.com/results?search_query=${encodeURIComponent(group.title+" farm workers harvest processing")}`} target="_blank" rel="noreferrer">{fr?"Voir les pratiques de terrain":"See field practices"} ↗</a>
     </div>
    </div>
   </section>)}
  </div></section>
 </main>
}