import Link from "next/link";
import { LoginForm } from "./LoginForm";

export const instant = false;

export default function AdminLoginPage() {
  return (
    <main className="admin-login-screen">
      <section className="admin-login-card">
        <div className="admin-brand-mark" aria-hidden="true">A</div>
        <p className="admin-eyebrow">AGRIPROSPÈRE · ESPACE DE GESTION</p>
        <h1>Welcome back.</h1>
        <p className="admin-muted">
          Sign in with your authorised company account to manage projects, publications and the AGRIPROSPÈRE website.
        </p>
        <LoginForm />
        <div className="admin-login-footer">
          <span className="admin-status-dot" />
          Secure company workspace
        </div>
        <Link className="admin-back-link" href="/en">← Return to website</Link>
      </section>
    </main>
  );
}
