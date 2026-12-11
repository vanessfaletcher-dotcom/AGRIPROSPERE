import Link from "next/link";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function AdminProjectsPage() {
  const supabase = await createSupabaseServerClient();
  const { data: projects, error } = await supabase.from("projects").select("id,slug,division,status,is_featured,updated_at,project_translations(locale,title)").order("updated_at", { ascending: false });
  if (error) throw new Error(error.message);
  return <section className="admin-content">
    <div className="admin-page-heading"><div><p className="admin-eyebrow">PORTFOLIO MANAGEMENT</p><h1>Projects</h1><p className="admin-muted">Create, translate, review and publish project profiles.</p></div><Link className="admin-button admin-button-primary" href="/admin/projects/new">＋ New project</Link></div>
    <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Project</th><th>Division</th><th>Status</th><th>Featured</th><th>Last updated</th><th /></tr></thead><tbody>
      {(projects ?? []).map((project) => { const title = project.project_translations?.find((t) => t.locale === "en")?.title || project.slug; return <tr key={project.id}><td><strong>{title}</strong><small>{project.slug}</small></td><td>{project.division === "real_estate" ? "Real estate" : "Agriculture"}</td><td><span className={`admin-pill status-${project.status}`}>{project.status}</span></td><td>{project.is_featured ? "Yes" : "—"}</td><td>{new Date(project.updated_at).toLocaleDateString("en-GB")}</td><td><Link className="admin-row-link" href={`/admin/projects/${project.id}`}>Edit ↗</Link></td></tr>; })}
      {(!projects || projects.length === 0) ? <tr><td colSpan={6} className="admin-empty">No projects yet. Create the first project profile.</td></tr> : null}
    </tbody></table></div>
  </section>;
}
