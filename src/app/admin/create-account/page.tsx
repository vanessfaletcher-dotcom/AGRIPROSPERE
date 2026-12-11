import Link from "next/link";
import { redirect } from "next/navigation";
import { registerFirstAdministrator } from "../actions";

export const dynamic = "force-dynamic";
export const revalidate = 0;

async function registrationUsed() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return false;
  const response = await fetch(url.replace(/\\/$/, "") + "/auth/v1/admin/users?page=1&per_page=1000", {
    headers: { apikey: key, Authorization: "Bearer " + key }, cache: "no-store",
  });
  if (!response.ok) return false;
  const payload = await response.json();
  return (Array.isArray(payload.users) ? payload.users : []).some((user: { email?: string; app_metadata?: Record<string, unknown> }) =>
    user.email?.toLowerCase() === "vanessfaletcher@gmail.com" ||
    ["super_admin", "administrator", "content_manager", "project_manager", "inquiry_manager"].includes(String(user.app_metadata?.role || ""))
  );
}

export default async function TemporaryAdminRegistration({ searchParams }: { searchParams: Promise<{ key?: string }> }) {
  const { key } = await searchParams;
  if (!process.env.ADMIN_BOOTSTRAP_TOKEN || key !== process.env.ADMIN_BOOTSTRAP_TOKEN) redirect("/admin/login");
  if (await registrationUsed()) redirect("/admin/login?setup=used");
  return <main className="admin-login-screen"><section className="admin-login-card">
    <div className="admin-brand-mark">A</div>
    <p className="admin-eyebrow">AGRIPROSPÈRE / ONE-TIME SETUP</p>
    <h1>Create your administrator account.</h1>
    <p className="admin-muted">This private registration is reserved for vanessfaletcher@gmail.com. It can be completed only once.</p>
    <form className="admin-login-form" action={registerFirstAdministrator}>
      <input type="hidden" name="bootstrap_token" value={key}/>
      <label>Email address<input type="email" name="email" value="vanessfaletcher@gmail.com" readOnly/></label>
      <label>Create password<input type="password" name="password" autoComplete="new-password" required minLength={12}/></label>
      <label>Confirm password<input type="password" name="confirm_password" autoComplete="new-password" required minLength={12}/></label>
      <p className="admin-muted">Use at least 12 characters, including uppercase, lowercase and a number.</p>
      <button className="admin-button admin-button-primary" type="submit">Register administrator account</button>
    </form>
    <Link className="admin-back-link" href="/admin/login">← Back to admin sign in</Link>
  </section></main>;
}
