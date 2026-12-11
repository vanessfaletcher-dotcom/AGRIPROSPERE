import Link from "next/link";
import Image from "next/image";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { signOutAdmin } from "../actions";

export const instant = false;

const navigation = [
  ["/admin", "Overview", "⌂"],
  ["/admin/projects", "Projects", "▦"],
  ["/admin/reviews", "Client reviews", "☆"],
  ["/admin/news", "News & articles", "▤"],
  ["/admin/inquiries", "Enquiries", "✉"],
  ["/admin/media", "Media library", "▧"],
  ["/admin/settings", "Website settings", "⚙"],
];

export default async function AdminWorkspaceLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createSupabaseServerClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) redirect("/admin/login");
  const role = user.app_metadata?.role;
  if (!["super_admin", "administrator", "content_manager", "project_manager", "inquiry_manager"].includes(role)) redirect("/admin/login?error=unauthorized");

  return <div className="admin-shell">
    <aside className="admin-sidebar">
      <Link href="/admin" className="admin-sidebar-brand"><Image className="admin-brand-logo" src="/brand/agriprospere-logo.webp" alt="AGRIPROSPÈRE" width={320} height={160} /></Link>
      <p className="admin-nav-label">WORKSPACE</p>
      <nav>{navigation.map(([href, label, icon]) => <Link key={href} href={href}><span>{icon}</span>{label}</Link>)}</nav>
      <div className="admin-sidebar-bottom"><span className="admin-status-dot" /> Connected as {String(role).replaceAll("_", " ")}<form action={signOutAdmin}><button type="submit">Sign out ↗</button></form></div>
    </aside>
    <div className="admin-main"><header className="admin-topbar"><span>AGRIPROSPÈRE <i>/</i> CONTENT STUDIO</span><span>{user.email}</span></header>{children}</div>
  </div>;
}
