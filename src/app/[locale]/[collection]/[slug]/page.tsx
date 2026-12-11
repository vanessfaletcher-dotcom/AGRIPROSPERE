import { notFound } from "next/navigation";
import { PublishedDetail } from "@/components/PublishedDetail";
import { isLocale } from "@/lib/i18n";

export default async function PublishedDetailPage({ params }: { params: Promise<{ locale: string; collection: string; slug: string }> }) {
  const { locale, collection, slug } = await params;
  if (!isLocale(locale)) notFound();
  const projectPaths = ["projects", "projets", "المشاريع"];
  const newsPaths = ["news", "actualites", "الأخبار"];
  if (projectPaths.includes(collection)) return <PublishedDetail locale={locale} slug={slug} kind="projects" />;
  if (newsPaths.includes(collection)) return <PublishedDetail locale={locale} slug={slug} kind="news" />;
  notFound();
}
