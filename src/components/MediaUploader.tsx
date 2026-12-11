"use client";

import { useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import { saveMediaAsset } from "@/app/admin/actions";

const MAX_BYTES = 20 * 1024 * 1024;

export function MediaUploader() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function upload(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const input = form.elements.namedItem("file");
    if (!(input instanceof HTMLInputElement) || !input.files?.[0]) {
      setMessage("Choose a file to upload.");
      return;
    }
    const file = input.files[0];
    if (!["application/pdf", "image/jpeg", "image/png"].includes(file.type)) {
      setMessage("Only PDF, JPEG and PNG files are accepted.");
      return;
    }
    if (file.size > MAX_BYTES) {
      setMessage("File exceeds the 20 MB limit.");
      return;
    }
    const safeName = file.name.normalize("NFKD").replace(/[^a-zA-Z0-9._-]+/g, "-").replace(/^-+|-+$/g, "").slice(-100) || "asset";
    const path = `${new Date().toISOString().slice(0, 10)}/${crypto.randomUUID()}-${safeName}`;
    setBusy(true);
    setMessage("Uploading to private storage…");
    try {
      const supabase = createSupabaseBrowserClient();
      const { error } = await supabase.storage.from("company-private").upload(path, file, { cacheControl: "3600", contentType: file.type, upsert: false });
      if (error) throw error;
      const metadata = new FormData();
      metadata.set("storage_bucket", "company-private");
      metadata.set("storage_path", path);
      metadata.set("media_type", file.type.startsWith("image/") ? "image" : "document");
      metadata.set("approval_status", "draft");
      metadata.set("is_public", "");
      metadata.set("alt_en", String(new FormData(form).get("alt_en") ?? ""));
      metadata.set("alt_fr", String(new FormData(form).get("alt_fr") ?? ""));
      metadata.set("alt_ar", String(new FormData(form).get("alt_ar") ?? ""));
      await saveMediaAsset(metadata);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Upload failed. Please try again.");
      setBusy(false);
    }
  }

  return <form className="admin-editor-form media-upload-form" onSubmit={upload}>
    <label>Choose a file (PDF, JPEG or PNG)<input name="file" type="file" accept="application/pdf,image/jpeg,image/png" required disabled={busy} /></label>
    <div className="admin-form-grid"><label>Alt text (English)<input name="alt_en" maxLength={300} /></label><label>Texte alternatif (Français)<input name="alt_fr" maxLength={300} /></label><label>النص البديل (العربية)<input name="alt_ar" maxLength={300} /></label></div>
    <p className="admin-muted">Files are staged in private storage and registered as drafts. They are not publicly accessible while awaiting review. Add accurate multilingual alt text before approval.</p>
    <button className="admin-button admin-button-primary" type="submit" disabled={busy}>{busy ? "Uploading…" : "Upload private draft"}</button>
    {message ? <p className="admin-form-feedback" role="status" aria-live="polite">{message}</p> : null}
  </form>;
}
