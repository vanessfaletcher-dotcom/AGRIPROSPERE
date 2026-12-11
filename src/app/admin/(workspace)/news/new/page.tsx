import Link from "next/link";
import { ArticleFields } from "../ArticleFields";

export default function NewArticlePage() {
  return <section className="admin-content"><div className="admin-page-heading"><div><p className="admin-eyebrow">NEWSROOM / NEW ARTICLE</p><h1>Write an article</h1></div><Link href="/admin/news" className="admin-row-link">← Back to newsroom</Link></div><div className="admin-panel"><ArticleFields /></div></section>;
}
