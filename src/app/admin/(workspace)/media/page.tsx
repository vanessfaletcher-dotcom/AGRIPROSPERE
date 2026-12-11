import { MediaUploader } from "@/components/admin/MediaUploader";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function AdminMediaPage() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("media_assets").select("*").order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return <section className="admin-content"><div className="admin-page-heading"><div><p className="admin-eyebrow">ASSET MANAGEMENT</p><h1>Media library</h1><p className="admin-muted">Register images, videos and documents, manage alt text and approval state.</p></div></div>
    <div className="admin-panel"><h2>Upload a new asset</h2><p className="admin-muted">Choose the public website library for approved visual assets, or the private company library for confidential documents.</p><MediaUploader /></div>
    <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Asset</th><th>Bucket</th><th>Type</th><th>Approval</th><th>Public</th><th>Added</th></tr></thead><tbody>{(data ?? []).map((item) => <tr key={item.id}><td><strong>{item.storage_path}</strong></td><td>{item.storage_bucket}</td><td>{item.media_type}</td><td><span className={`admin-pill status-${item.approval_status}`}>{item.approval_status}</span></td><td>{item.is_public ? "Yes" : "No"}</td><td>{new Date(item.created_at).toLocaleDateString("en-GB")}</td></tr>)}{(!data || data.length === 0) ? <tr><td colSpan={6} className="admin-empty">No media assets registered yet.</td></tr> : null}</tbody></table></div>
  </section>;
}
