import Link from "next/link";
import { notFound } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { ProjectFields } from "../ProjectFields";

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createSupabaseServerClient();
  const { data: project, error } = await supabase.from("projects").select("*,project_translations(*)").eq("id", id).single();
  if (error || !project) notFound();
  return <section className="admin-content"><div className="admin-page-heading"><div><p className="admin-eyebrow">PORTFOLIO / EDIT RECORD</p><h1>Edit project</h1><p className="admin-muted">{project.slug}</p></div><Link href="/admin/projects" className="admin-row-link">← Back to projects</Link></div><div className="admin-panel"><ProjectFields project={project} translations={project.project_translations ?? []} /></div></section>;
}
