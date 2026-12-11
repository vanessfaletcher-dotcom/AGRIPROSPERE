import { saveSetting } from "../../actions";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function AdminSettingsPage() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("site_settings").select("key,value,is_public,updated_at").order("key");
  if (error) throw new Error(error.message);
  return <section className="admin-content"><div className="admin-page-heading"><div><p className="admin-eyebrow">SITE CONFIGURATION</p><h1>Website settings</h1><p className="admin-muted">Manage the structured settings used by connected website features. Changes are saved to the site settings store.</p></div></div>
    <div className="admin-panel"><h2>Add or update a setting</h2><form action={saveSetting} className="admin-editor-form"><div className="admin-form-grid"><label>Setting key<input name="key" required placeholder="homepage.hero" /></label><label className="admin-check"><input type="checkbox" name="is_public" /> Publicly readable setting</label></div><label>Value (JSON)<textarea name="json_value" rows={6} required defaultValue={'{\n  "en": "",\n  "fr": "",\n  "ar": ""\n}'} /></label><button className="admin-button admin-button-primary" type="submit">Save setting</button></form></div>
    <div className="admin-settings-list">{(data ?? []).map((item) => <div className="admin-panel" key={item.key}><form action={saveSetting} className="admin-editor-form"><input type="hidden" name="key" value={item.key} /><div className="admin-settings-heading"><div><p className="admin-eyebrow">CONFIGURATION KEY</p><h2>{item.key}</h2><p className="admin-muted">Last updated {new Date(item.updated_at).toLocaleDateString("en-GB")}</p></div><label className="admin-check"><input type="checkbox" name="is_public" defaultChecked={item.is_public} /> Public</label></div><label>Setting value (JSON)<textarea name="json_value" rows={5} required defaultValue={JSON.stringify(item.value, null, 2)} /></label><button className="admin-button admin-button-primary" type="submit">Save changes</button></form></div>)}{(!data || data.length === 0) ? <div className="admin-panel admin-empty">No settings configured yet. Add a setting above to get started.</div> : null}</div>
  </section>;
}
