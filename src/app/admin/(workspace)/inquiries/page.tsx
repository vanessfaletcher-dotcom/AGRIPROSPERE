import { updateInquiryStatus } from "../../actions";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function AdminInquiriesPage() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("inquiries").select("id,inquiry_type,full_name,email,phone,organization,subject,message,locale,status,created_at").order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return <section className="admin-content"><div className="admin-page-heading"><div><p className="admin-eyebrow">RELATIONSHIPS</p><h1>Enquiries</h1><p className="admin-muted">Review incoming contact, investment and partnership requests.</p></div><span className="admin-count-chip">{data?.length ?? 0} total records</span></div>
    <div className="admin-inquiry-list">{(data ?? []).map((item) => <article className="admin-inquiry" key={item.id}><div className="admin-inquiry-top"><div><span className="admin-pill">{item.inquiry_type}</span><h2>{item.full_name}</h2><p>{item.email}{item.phone ? " · " + item.phone : ""}{item.organization ? " · " + item.organization : ""}</p></div><time>{new Date(item.created_at).toLocaleString("en-GB")}</time></div>{item.subject ? <strong>{item.subject}</strong> : null}<p className="admin-inquiry-message">{item.message}</p><form action={updateInquiryStatus} className="admin-inline-form"><input type="hidden" name="id" value={item.id} /><label>Status<select name="status" defaultValue={item.status}><option value="new">New</option><option value="in_progress">In progress</option><option value="responded">Responded</option><option value="closed">Closed</option><option value="spam">Spam</option></select></label><button className="admin-button admin-button-small" type="submit">Update status</button><span className="admin-muted">Submitted in {item.locale.toUpperCase()}</span></form></article>)}{(!data || data.length === 0) ? <div className="admin-panel admin-empty">No enquiries have been received yet.</div> : null}</div>
  </section>;
}
