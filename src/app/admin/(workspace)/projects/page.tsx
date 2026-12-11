import Link from "next/link";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const categories = [
  ["agribusiness", "Agribusiness"],
  ["agro_processing", "Agro-processing"],
  ["crop_production", "Crop production"],
  ["fisheries", "Fisheries"],
  ["infrastructure", "Infrastructure"],
  ["investment", "Investment"],
  ["partnerships", "Partnerships"],
  ["real_estate", "Real estate"],
  ["shipping", "Shipping & logistics"],
  ["agriculture", "Agriculture (legacy)"],
] as const;

export default async function AdminProjectsPage() {
  const supabase = await createSupabaseServerClient();
  const { data: projects, error } = await supabase
    .from("projects")
    .select("id,slug,division,project_type,status,is_featured,updated_at,project_start_date,project_completion_date,project_video_url,project_video_path,project_translations(locale,title)")
    .order("updated_at", { ascending: false });
  if (error) throw new Error(error.message);

  const companyProjects = (projects ?? []).filter((project) => project.project_type === "company");
  const activeCompanyProjects = companyProjects.filter((project) => project.status !== "archived");
  const counts = new Map<string, number>();
  for (const project of activeCompanyProjects) {
    counts.set(project.division, (counts.get(project.division) ?? 0) + 1);
  }

  return (
    <section className="admin-content">
      <div className="admin-page-heading">
        <div>
          <p className="admin-eyebrow">COMPANY PORTFOLIO</p>
          <h1>Company Projects</h1>
          <p className="admin-muted">Manage project profiles, media, dates, descriptions and publication status.</p>
        </div>
        <Link className="admin-button admin-button-primary" href="/admin/projects/new">＋ New company project</Link>
      </div>

      <div className="admin-panel">
        <p className="admin-eyebrow">CATEGORY COVERAGE</p>
        <h2>20 company projects per category</h2>
        <p className="admin-muted">Counts include draft, review, approved and published company projects; archived records are excluded. Drafts remain unpublished.</p>
        <div className="admin-metric-grid">
          {categories.map(([value, label]) => {
            const count = counts.get(value) ?? 0;
            return (
              <div className="admin-metric" key={value}>
                <span>{label}</span>
                <strong>{count} / 20</strong>
                <small>{count >= 20 ? "Target reached" : `${20 - count} more to reach target`}</small>
              </div>
            );
          })}
        </div>
      </div>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr><th>Company project</th><th>Category</th><th>Project dates</th><th>Media</th><th>Status</th><th>Last updated</th><th /></tr>
          </thead>
          <tbody>
            {companyProjects.map((project) => {
              const title = project.project_translations?.find((translation) => translation.locale === "en")?.title || project.slug;
              const category = categories.find(([value]) => value === project.division)?.[1] ?? project.division;
              return (
                <tr key={project.id}>
                  <td><strong>{title}</strong><small>{project.slug}</small></td>
                  <td>{category}</td>
                  <td>{project.project_start_date || "—"}{project.project_completion_date ? " → " + project.project_completion_date : ""}</td>
                  <td>{project.project_video_url || project.project_video_path ? "Video added" : "—"}</td>
                  <td><span className={`admin-pill status-${project.status}`}>{project.status}</span></td>
                  <td>{new Date(project.updated_at).toLocaleDateString("en-GB")}</td>
                  <td><Link className="admin-row-link" href={`/admin/projects/${project.id}`}>Edit ↗</Link></td>
                </tr>
              );
            })}
            {companyProjects.length === 0 ? (
              <tr><td colSpan={7} className="admin-empty">No company projects yet. Create the first project profile.</td></tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </section>
  );
}
