import Link from "next/link";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function AdminDashboard() {
  const supabase = await createSupabaseServerClient();
  const [projects, articles, inquiries, media] = await Promise.all([
    supabase.from("projects").select("id", { count: "exact", head: true }),
    supabase.from("articles").select("id", { count: "exact", head: true }),
    supabase.from("inquiries").select("id", { count: "exact", head: true }).neq("status", "closed"),
    supabase.from("media_assets").select("id", { count: "exact", head: true }),
  ]);
  const metrics = [
    ["Projects", projects.count ?? 0, "/admin/projects", "Manage portfolio"],
    ["Articles", articles.count ?? 0, "/admin/news", "Publish company updates"],
    ["Open enquiries", inquiries.count ?? 0, "/admin/inquiries", "Respond to incoming messages"],
    ["Media assets", media.count ?? 0, "/admin/media", "Organise approved media"],
  ];
  return <section className="admin-content">
    <div className="admin-page-heading"><div><p className="admin-eyebrow">CONTROL CENTRE</p><h1>Workspace overview</h1><p className="admin-muted">Your company website, content and incoming enquiries—managed from one place.</p></div><Link className="admin-button admin-button-primary" href="/admin/projects/new">＋ Create project</Link></div>
    <div className="admin-metric-grid">{metrics.map(([label, count, href, note]) => <Link className="admin-metric" href={String(href)} key={String(label)}><span>{label}</span><strong>{count}</strong><small>{note} ↗</small></Link>)}</div>
    <div className="admin-panel admin-workflow-panel"><div><p className="admin-eyebrow">PUBLISHING WORKFLOW</p><h2>Make every update count.</h2><p className="admin-muted">Edit a project or article, review the content, then publish it to the live website. Published changes appear on their matching public pages.</p></div><div className="admin-workflow-steps"><span>01 / Draft</span><i>→</i><span>02 / Review</span><i>→</i><span>03 / Approved</span><i>→</i><span>04 / Published</span></div></div>
    <div className="admin-quick-grid"><Link href="/admin/news/new">＋ Write an article <span>Newsroom ↗</span></Link><Link href="/admin/inquiries">Review enquiries <span>Inbox ↗</span></Link><Link href="/admin/settings">Edit website settings <span>Configuration ↗</span></Link></div>
  </section>;
}
