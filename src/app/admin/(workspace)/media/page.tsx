import { MediaUploader } from "@/components/MediaUploader";
import { updateMediaAsset } from "../../actions";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function AdminMediaPage() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("media_assets").select("*").order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return <section className="admin-content"><div className="admin-page-heading"><div><p className="admin-eyebrow">ASSET MANAGEMENT</p><h1>Media library</h1><p className="admin-muted">Register images, videos and documents, manage alt text and approval state.</p></div></div>
    <div className="admin-panel"><h2>Upload a new asset</h2><p className="admin-muted">New uploads are held in private storage until reviewed and approved.</p><MediaUploader /></div>
    <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Asset</th><th>Bucket</th><th>Type</th><th>Approval</th><th>Public</th><th>Added</th></tr></thead><tbody>{(data ?? []).map((item) => <tr key={item.id}><td><strong>{item.storage_path}</strong></td><td>{item.storage_bucket}</td><td>{item.media_type}</td><td><form action={updateMediaAsset} className="media-review-form"><input type="hidden" name="id" value={item.id} /><select name="approval_status" defaultValue={item.approval_status} aria-label={`Review status for ${item.storage_path}`}><option value="draft">Draft</option><option value="review">In review</option><option value="approved">Approved</option></select><input name="alt_en" defaultValue={item.alt_text?.en ?? ""} placeholder="English alt text" aria-label="English alt text" maxLength={300} /><input name="alt_fr" defaultValue={item.alt_text?.fr ?? ""} placeholder="Texte alternatif français" aria-label="French alt text" maxLength={300} /><input name="alt_ar" defaultValue={item.alt_text?.ar ?? ""} placeholder="النص البديل العربي" aria-label="Arabic alt text" maxLength={300} /><button className="admin-row-link" type="submit">Save review</button></form></td><td>{item.is_public ? "Yes" : "No"}</td><td>{new Date(item.created_at).toLocaleDateString("en-GB")}</td></tr>)}{(!data || data.length === 0) ? <tr><td colSpan={6} className="admin-empty">No media assets registered yet.</td></tr> : null}</tbody></table></div>
  </section>;
}
