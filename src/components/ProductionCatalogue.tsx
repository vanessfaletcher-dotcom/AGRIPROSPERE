import { productionGroups, productionCount } from "@/data/production-catalog";
import type { Locale } from "@/lib/i18n";

export function ProductionCatalogue({locale}:{locale:Locale}) {
 const fr=locale==="fr";
 return <main>
  <section className="page-hero"><div className="container"><div className="kicker">AGRIPROSPÈRE / {fr?"FILIÈRES":"PRODUCTION"}</div><h1>{fr?"Cultures, élevage & aquaculture":"Crops, livestock & aquaculture"}</h1><p>{fr?"Un aperçu des principales filières agricoles et alimentaires.":"Explore our production sectors, from field crops to livestock and aquaculture."}</p><span>{productionCount} {fr?"filières":"production lines"} · 12 {fr?"familles":"groups"}</span></div></section>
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