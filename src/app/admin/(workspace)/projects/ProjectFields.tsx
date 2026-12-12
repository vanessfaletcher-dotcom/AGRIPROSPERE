import { saveProject } from "../../actions";

type Translation = {
  locale: string;
  title?: string;
  summary?: string;
  description?: string;
  objectives?: string;
  activities?: string;
  seo_title?: string;
  seo_description?: string;
};

type Project = {
  id?: string;
  slug?: string;
  division?: string;
  project_type?: string;
  country?: string | null;
  location?: string | null;
  featured_image_path?: string | null;
  project_start_date?: string | null;
  project_completion_date?: string | null;
  project_video_url?: string | null;
  project_video_path?: string | null;
  image_source_url?: string | null;
  editorial_notes?: string | null;
  status?: string;
  is_featured?: boolean;
  sort_order?: number;
};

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
  ["agriculture", "Agriculture (legacy category)"],
] as const;

export function ProjectFields({ project = {}, translations = [] }: { project?: Project; translations?: Translation[] }) {
  const byLocale = Object.fromEntries(translations.map((item) => [item.locale, item])) as Record<string, Translation>;

  return (
    <form action={saveProject} className="admin-editor-form">
      <input type="hidden" name="id" value={project.id ?? ""} />
      <input type="hidden" name="project_type" value="company" />

      <div className="admin-panel">
        <p className="admin-eyebrow">COMPANY PORTFOLIO</p>
        <h2>Company Project</h2>
        <p className="admin-muted">Every record in this workspace is managed as a company project. Keep new and unverified entries as drafts until they are ready for approval.</p>
      </div>

      <div className="admin-form-grid">
        <label>Project name / URL slug
          <input name="slug" required defaultValue={project.slug ?? ""} placeholder="river-basin-agricultural-hub" />
        </label>
        <label>Company project category
          <select name="division" defaultValue={project.division ?? "agribusiness"}>
            {categories.map(([value, label]) => <option value={value} key={value}>{label}</option>)}
          </select>
        </label>
        <label>Country
          <input name="country" defaultValue={project.country ?? "Republic of the Congo"} />
        </label>
        <label>Location
          <input name="location" defaultValue={project.location ?? ""} placeholder="City, region or project area" />
        </label>
        <label>Project start / award date
          <input type="date" name="project_start_date" defaultValue={project.project_start_date ?? ""} />
        </label>
        <label>Project completion date
          <input type="date" name="project_completion_date" defaultValue={project.project_completion_date ?? ""} />
        </label>
        <label>Featured image URL or storage path
          <input name="featured_image_path" defaultValue={project.featured_image_path ?? ""} placeholder="https://… or projects/slug/cover.webp" />
        </label>
        <label>Project video URL
          <input type="url" name="project_video_url" defaultValue={project.project_video_url ?? ""} placeholder="https://youtube.com/... or https://vimeo.com/..." />
        </label>
        <label>Direct video file URL (MP4)
          <input name="project_video_path" defaultValue={project.project_video_path ?? ""} placeholder="https://res.cloudinary.com/.../video.mp4" />
        </label>
        <label>Image source URL
          <input type="url" name="image_source_url" defaultValue={project.image_source_url ?? ""} placeholder="Original public image page URL" />
        </label>
        <label>Workflow status
          <select name="status" defaultValue={project.status ?? "draft"}>
            <option value="draft">Draft</option>
            <option value="review">In review</option>
            <option value="approved">Approved</option>
            <option value="published">Published</option>
            <option value="archived">Archived</option>
          </select>
        </label>
        <label>Display order
          <input type="number" name="sort_order" defaultValue={project.sort_order ?? 0} />
        </label>
      </div>

      <label className="admin-check">
        <input type="checkbox" name="is_featured" defaultChecked={project.is_featured ?? false} />
        Feature this company project on the website
      </label>

      <label>Private editorial notes
        <textarea name="editorial_notes" rows={3} defaultValue={project.editorial_notes ?? ""} placeholder="Internal notes for the team. These notes are not shown on the public website." />
      </label>

      {(["en", "fr", "ar"] as const).map((locale) => {
        const item = byLocale[locale] ?? {};
        return (
          <fieldset className="admin-language-fieldset" key={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
            <legend>{locale === "en" ? "English" : locale === "fr" ? "Français" : "العربية"} content</legend>
            <label>Project title
              <input name={`title_${locale}`} defaultValue={item.title ?? ""} required={locale === "en"} />
            </label>
            <label>Short summary
              <textarea name={`summary_${locale}`} rows={2} defaultValue={item.summary ?? ""} />
            </label>
            <label>Full project description
              <textarea name={`description_${locale}`} rows={5} defaultValue={item.description ?? ""} />
            </label>
            <div className="admin-form-grid">
              <label>Objectives
                <textarea name={`objectives_${locale}`} rows={3} defaultValue={item.objectives ?? ""} />
              </label>
              <label>Activities
                <textarea name={`activities_${locale}`} rows={3} defaultValue={item.activities ?? ""} />
              </label>
            </div>
            <label>SEO title
              <input name={`seo_title_${locale}`} defaultValue={item.seo_title ?? ""} />
            </label>
            <label>SEO description
              <textarea name={`seo_description_${locale}`} rows={2} defaultValue={item.seo_description ?? ""} />
            </label>
          </fieldset>
        );
      })}

      <div className="admin-form-actions">
        <button className="admin-button admin-button-primary" type="submit">Save company project</button>
        <span className="admin-muted">Changes are saved to the selected workflow status. Drafts stay off the public website.</span>
      </div>
    </form>
  );
}
