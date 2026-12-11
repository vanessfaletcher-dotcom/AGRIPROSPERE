import Link from "next/link";
import { ProjectFields } from "../ProjectFields";

export default function NewProjectPage() {
  return <section className="admin-content"><div className="admin-page-heading"><div><p className="admin-eyebrow">PORTFOLIO / NEW RECORD</p><h1>Create project</h1><p className="admin-muted">Add project facts and content in all supported languages.</p></div><Link href="/admin/projects" className="admin-row-link">← Back to projects</Link></div><div className="admin-panel"><ProjectFields /></div></section>;
}
