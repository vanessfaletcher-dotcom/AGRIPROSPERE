import { saveArticle } from "../../actions";

type Translation = { locale: string; title?: string; excerpt?: string; body?: string; seo_title?: string; seo_description?: string };
type Article = { id?: string; slug?: string; category?: string | null; status?: string; author_name?: string | null; featured_image_path?: string | null };

export function ArticleFields({ article = {}, translations = [] }: { article?: Article; translations?: Translation[] }) {
  const byLocale = Object.fromEntries(translations.map((item) => [item.locale, item])) as Record<string, Translation>;
  return <form action={saveArticle} className="admin-editor-form">
    <input type="hidden" name="id" value={article.id ?? ""} />
    <div className="admin-form-grid"><label>Article slug<input name="slug" required defaultValue={article.slug ?? ""} /></label><label>Category<input name="category" defaultValue={article.category ?? ""} placeholder="Company news, insight…" /></label><label>Author name<input name="author_name" defaultValue={article.author_name ?? ""} /></label><label>Featured image path<input name="featured_image_path" defaultValue={article.featured_image_path ?? ""} placeholder="media/news/cover.jpg" /></label><label>Workflow status<select name="status" defaultValue={article.status ?? "draft"}><option value="draft">Draft</option><option value="review">In review</option><option value="approved">Approved</option><option value="published">Published</option><option value="archived">Archived</option></select></label></div>
    {(["en","fr","ar"] as const).map((locale) => { const item = byLocale[locale] ?? {}; return <fieldset className="admin-language-fieldset" key={locale} dir={locale === "ar" ? "rtl" : "ltr"}><legend>{locale === "en" ? "English" : locale === "fr" ? "Français" : "العربية"}</legend><label>Headline<input name={`title_${locale}`} defaultValue={item.title ?? ""} required={locale === "en"} /></label><label>Excerpt<textarea name={`excerpt_${locale}`} rows={3} defaultValue={item.excerpt ?? ""} /></label><label>Article body<textarea name={`body_${locale}`} rows={9} defaultValue={item.body ?? ""} /></label><label>SEO title<input name={`seo_title_${locale}`} defaultValue={item.seo_title ?? ""} /></label><label>SEO description<textarea name={`seo_description_${locale}`} rows={2} defaultValue={item.seo_description ?? ""} /></label></fieldset>; })}
    <div className="admin-form-actions"><button className="admin-button admin-button-primary" type="submit">Save article</button><span className="admin-muted">Only approved content should be published.</span></div>
  </form>;
}
