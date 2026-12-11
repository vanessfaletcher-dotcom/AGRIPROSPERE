import Link from "next/link";
import { LoginForm } from "./LoginForm";

export const instant = false;

export default function AdminLoginPage() {
  return <main className="admin-login-screen">
    <section className="admin-login-card">
      <div className="admin-brand-mark">A</div>
      <p className="admin-eyebrow">AGRIPROSPÈRE / ADMINISTRATION</p>
      <h1>Welcome back.</h1>
      <p className="admin-muted">Sign in with an authorised company account to manage the website.</p>
      <LoginForm />
      <Link className="admin-back-link" href="/en">← Return to website</Link>
    </section>
  </main>;
}
