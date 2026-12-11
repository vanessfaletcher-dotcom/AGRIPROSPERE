import Link from "next/link";

export default function AdminPage() {
  return (
    <main style={{ minHeight:"100vh",background:"#0A251B",color:"white",display:"grid",placeItems:"center",padding:20 }}>
      <div style={{ width:"min(560px,100%)",padding:32,border:"1px solid rgba(255,255,255,.12)",borderRadius:24,background:"rgba(255,255,255,.06)" }}>
        <div className="kicker">ADMINISTRATION AGRIPROSPÈRE</div>
        <h1 style={{ fontFamily:"Georgia,serif",fontSize:48 }}>Espace sécurisé</h1>
        <p style={{ color:"rgba(255,255,255,.72)" }}>L’authentification Supabase, les rôles et les modules de gestion doivent être configurés avec les identifiants de production.</p>
        <Link className="cta" href="/en">Retour au site</Link>
      </div>
    </main>
  );
}
