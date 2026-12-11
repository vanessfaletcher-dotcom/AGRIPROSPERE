import Link from "next/link";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const supabase = await createSupabaseServerClient();
  const [projects, publishedProjects, articles, publishedArticles, inquiries, media, reviews] = await Promise.all([
    supabase.from("projects").select("id", { count: "exact", head: true }),
    supabase.from("projects").select("id", { count: "exact", head: true }).eq("status", "published"),
    supabase.from("articles").select("id", { count: "exact", head: true }),
    supabase.from("articles").select("id", { count: "exact", head: true }).eq("status", "published"),
    supabase.from("inquiries").select("id", { count: "exact", head: true }).neq("status", "closed"),
    supabase.from("media_assets").select("id", { count: "exact", head: true }),
    supabase.from("client_reviews").select("id", { count: "exact", head: true }).eq("status", "approved"),
  ]);
  const failed = [projects, publishedProjects, articles, publishedArticles, inquiries, media, reviews].find((result) => result.error);
  if (failed?.error) throw new Error(`Unable to load the admin overview: ${failed.error.message}`);

  const metrics = [
    ["Company projects", projects.count ?? 0, "/admin/projects", `${publishedProjects.count ?? 0} published · manage portfolio`],
    ["News & articles", articles.count ?? 0, "/admin/news", `${publishedArticles.count ?? 0} published · manage newsroom`],
    ["Open enquiries", inquiries.count ?? 0, "/admin/inquiries", "Messages awaiting attention"],
    ["Approved reviews", reviews.count ?? 0, "/admin/reviews", `${media.count ?? 0} media assets in library`],
  ];

  return (
    <section className="admin-content">
      <div className="admin-page-heading">
        <div>
          <p className="admin-eyebrow">CONTROL CENTRE · LIVE DATABASE</p>
          <h1>Workspace overview</h1>
          <p className="admin-muted">Your company projects, publications, media and incoming enquiries—managed from one place.</p>
        </div>
        <div className="admin-dashboard-actions">
          <span className="admin-connection-chip"><i /> Supabase connected</span>
          <Link className="admin-button admin-button-primary" href="/admin/projects/new">＋ Create project</Link>
        </div>
      </div>

      <div className="admin-metric-grid">
        {metrics.map(([label, count, href, note]) => (
          <Link className="admin-metric" href={String(href)} key={String(label)}>
            <span>{label}</span><strong>{count}</strong><small>{note} ↗</small>
          </Link>
        ))}
      </div>

      <div className="admin-panel admin-workflow-panel">
        <div>
          <p className="admin-eyebrow">PUBLISHING WORKFLOW</p>
          <h2>Make every update count.</h2>
          <p className="admin-muted">Edit a project or article, review its content in English, French and Arabic, then publish it to the matching website destination.</p>
        </div>
        <div className="admin-workflow-steps"><span>01 / Draft</span><i>→</i><span>02 / Review</span><i>→</i><span>03 / Approved</span><i>→</i><span>04 / Published</span></div>
      </div>

      <div className="admin-quick-grid">
        <Link href="/admin/news/new">＋ Write an article <span>Newsroom · create a multilingual update ↗</span></Link>
        <Link href="/admin/inquiries">Review enquiries <span>Inbox · manage incoming messages ↗</span></Link>
        <Link href="/admin/settings">Edit website settings <span>Configuration · update connected site content ↗</span></Link>
      </div>
    </section>
  );
}
