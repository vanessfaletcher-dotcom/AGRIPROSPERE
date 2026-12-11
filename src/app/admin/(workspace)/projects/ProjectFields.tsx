import { saveProject } from "../../actions";

type Translation = { locale: string; title?: string; summary?: string; description?: string; objectives?: string; activities?: string; seo_title?: string; seo_description?: string };
type Project = { id?: string; slug?: string; division?: string; country?: string | null; location?: string | null; featured_image_path?: string | null; status?: string; is_featured?: boolean; sort_order?: number };

export function ProjectFields({ project = {}, translations = [] }: { project?: Project; translations?: Translation[] }) {
  const byLocale = Object.fromEntries(translations.map((item) => [item.locale, item])) as Record<string, Translation>;
  return <form action={saveProject} className="admin-editor-form">
    <input type="hidden" name="id" value={project.id ?? ""} />
    <div className="admin-form-grid">
      <label>Project slug<input name="slug" required defaultValue={project.slug ?? ""} placeholder="harvest-corridor" /></label>
      <label>Business division<select name="division" defaultValue={project.division ?? "agriculture"}><option value="agriculture">Agriculture & agro-industry</option><option value="real_estate">Real estate</option></select></label>
      <label>Country<input name="country" defaultValue={project.country ?? "Republic of the Congo"} /></label>
      <label>Location<input name="location" defaultValue={project.location ?? ""} placeholder="City / region" /></label>\n      <label>Featured image URL or storage path<input name="featured_image_path" defaultValue={project.featured_image_path ?? ""} placeholder="https://… or projects/slug/cover.webp" /></label>
      <label>Workflow status<select name="status" defaultValue={project.status ?? "draft"}><option value="draft">Draft</option><option value="review">In review</option><option value="approved">Approved</option><option value="published">Published</option><option value="archived">Archived</option></select></label>
      <label>Display order<input type="number" name="sort_order" defaultValue={project.sort_order ?? 0} /></label>
    </div>
    <label className="admin-check"><input type="checkbox" name="is_featured" defaultChecked={project.is_featured ?? false} /> Feature this project on the website</label>
    {(["en", "fr", "ar"] as const).map((locale) => {
      const item = byLocale[locale] ?? {};
      return <fieldset className="admin-language-fieldset" key={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
        <legend>{locale === "en" ? "English" : locale === "fr" ? "Français" : "العربية"} content</legend>
        <label>Title<input name={`title_${locale}`} defaultValue={item.title ?? ""} required={locale === "en"} /></label>
        <label>Short summary<textarea name={`summary_${locale}`} rows={2} defaultValue={item.summary ?? ""} /></label>
        <label>Full description<textarea name={`description_${locale}`} rows={5} defaultValue={item.description ?? ""} /></label>
        <div className="admin-form-grid"><label>Objectives<textarea name={`objectives_${locale}`} rows={3} defaultValue={item.objectives ?? ""} /></label><label>Activities<textarea name={`activities_${locale}`} rows={3} defaultValue={item.activities ?? ""} /></label></div>
        <label>SEO title<input name={`seo_title_${locale}`} defaultValue={item.seo_title ?? ""} /></label>
        <label>SEO description<textarea name={`seo_description_${locale}`} rows={2} defaultValue={item.seo_description ?? ""} /></label>
      </fieldset>;
    })}
    <div className="admin-form-actions"><button className="admin-button admin-button-primary" type="submit">Save project</button><span className="admin-muted">Save as draft or move it through review and approval.</span></div>
  </form>;
}
