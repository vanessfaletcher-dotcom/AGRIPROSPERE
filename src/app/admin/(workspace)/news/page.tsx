import Link from "next/link";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function AdminNewsPage() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("articles").select("id,slug,category,status,updated_at,article_translations(locale,title)").order("updated_at", { ascending: false });
  if (error) throw new Error(error.message);
  return <section className="admin-content"><div className="admin-page-heading"><div><p className="admin-eyebrow">NEWSROOM</p><h1>News & articles</h1><p className="admin-muted">Manage company updates and editorial content.</p></div><Link className="admin-button admin-button-primary" href="/admin/news/new">＋ Write article</Link></div><div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Article</th><th>Category</th><th>Status</th><th>Updated</th><th /></tr></thead><tbody>{(data ?? []).map((item) => <tr key={item.id}><td><strong>{item.article_translations?.find((t) => t.locale === "en")?.title || item.slug}</strong><small>{item.slug}</small></td><td>{item.category || "—"}</td><td><span className={`admin-pill status-${item.status}`}>{item.status}</span></td><td>{new Date(item.updated_at).toLocaleDateString("en-GB")}</td><td><Link className="admin-row-link" href={`/admin/news/${item.id}`}>Edit ↗</Link></td></tr>)}{(!data || data.length === 0) ? <tr><td colSpan={5} className="admin-empty">No articles yet. Start your newsroom.</td></tr> : null}</tbody></table></div></section>;
}
