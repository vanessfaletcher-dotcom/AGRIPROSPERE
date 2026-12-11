import { saveSetting } from "../../actions";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function AdminSettingsPage() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("site_settings").select("key,value,is_public,updated_at").order("key");
  if (error) throw new Error(error.message);
  return <section className="admin-content"><div className="admin-page-heading"><div><p className="admin-eyebrow">SITE CONFIGURATION</p><h1>Website settings</h1><p className="admin-muted">Manage structured public content and configuration values.</p></div></div>
    <div className="admin-panel"><h2>Add or update a setting</h2><form action={saveSetting} className="admin-editor-form"><div className="admin-form-grid"><label>Setting key<input name="key" required placeholder="homepage.hero" /></label><label className="admin-check"><input type="checkbox" name="is_public" /> Publicly readable setting</label></div><label>Value (JSON)<textarea name="json_value" rows={6} required defaultValue={'{\n  "en": "",\n  "fr": "",\n  "ar": ""\n}'} /></label><button className="admin-button admin-button-primary" type="submit">Save setting</button></form></div>
    <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Key</th><th>Visibility</th><th>Updated</th><th>Value preview</th></tr></thead><tbody>{(data ?? []).map((item) => <tr key={item.key}><td><strong>{item.key}</strong></td><td>{item.is_public ? "Public" : "Private"}</td><td>{new Date(item.updated_at).toLocaleDateString("en-GB")}</td><td><code>{JSON.stringify(item.value).slice(0,90)}</code></td></tr>)}{(!data || data.length === 0) ? <tr><td colSpan={4} className="admin-empty">No settings configured yet.</td></tr> : null}</tbody></table></div>
  </section>;
}
