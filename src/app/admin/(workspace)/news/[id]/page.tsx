import Link from "next/link";
import { notFound } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { ArticleFields } from "../ArticleFields";

export default async function EditArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("articles").select("*,article_translations(*)").eq("id", id).single();
  if (error || !data) notFound();
  return <section className="admin-content"><div className="admin-page-heading"><div><p className="admin-eyebrow">NEWSROOM / EDIT ARTICLE</p><h1>Edit article</h1><p className="admin-muted">{data.slug}</p></div><Link href="/admin/news" className="admin-row-link">← Back to newsroom</Link></div><div className="admin-panel"><ArticleFields article={data} translations={data.article_translations ?? []} /></div></section>;
}
