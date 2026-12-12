"use client";

import { useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import { saveMediaAsset } from "@/app/admin/actions";

const MAX_VIDEO_BYTES = 50 * 1024 * 1024;
const MAX_OTHER_BYTES = 20 * 1024 * 1024;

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
    const isVideo = file.type === "video/mp4";
    const isImage = ["image/jpeg", "image/png", "image/webp", "image/avif"].includes(file.type);
    const isDocument = file.type === "application/pdf";
    if (!isVideo && !isImage && !isDocument) {
      setMessage("Accepted formats: MP4 video, JPEG/PNG/WebP/AVIF images and PDF documents.");
      return;
    }
    const limit = isVideo ? MAX_VIDEO_BYTES : MAX_OTHER_BYTES;
    if (file.size > limit) {
      setMessage(isVideo ? "Video exceeds the 50 MB upload limit. Compress it to MP4 and try again." : "File exceeds the 20 MB limit.");
      return;
    }
    const safeName = file.name.normalize("NFKD").replace(/[^a-zA-Z0-9._-]+/g, "-").replace(/^-+|-+$/g, "").slice(-100) || "asset";
    const path = `${new Date().toISOString().slice(0, 10)}/${crypto.randomUUID()}-${safeName}`;
    const bucket = isVideo ? "site-media" : "company-private";
    setBusy(true);
    setMessage(isVideo ? "Uploading video to the website media library…" : "Uploading to private storage…");
    try {
      const supabase = createSupabaseBrowserClient();
      const { error } = await supabase.storage.from(bucket).upload(path, file, { cacheControl: "31536000", contentType: file.type, upsert: false });
      if (error) throw error;
      const metadata = new FormData();
      metadata.set("storage_bucket", bucket);
      metadata.set("storage_path", path);
      metadata.set("media_type", isVideo ? "video" : isImage ? "image" : "document");
      metadata.set("approval_status", isVideo ? "approved" : "draft");
      metadata.set("is_public", isVideo ? "on" : "");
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
    <label>Choose a file (MP4 video up to 50 MB; images or PDF up to 20 MB)<input name="file" type="file" accept="video/mp4,application/pdf,image/jpeg,image/png,image/webp,image/avif" required disabled={busy} /></label>
    <div className="admin-form-grid"><label>Alt text / video description (English)<input name="alt_en" maxLength={300} /></label><label>Texte alternatif / description vidéo (Français)<input name="alt_fr" maxLength={300} /></label><label>النص البديل / وصف الفيديو (العربية)<input name="alt_ar" maxLength={300} /></label></div>
    <p className="admin-muted">MP4 videos are uploaded to the public website media library and can be embedded directly. Images and PDFs remain private drafts until reviewed. Only upload videos you own or have permission to republish.</p>
    <button className="admin-button admin-button-primary" type="submit" disabled={busy}>{busy ? "Uploading…" : "Upload media"}</button>
    {message ? <p className="admin-form-feedback" role="status" aria-live="polite">{message}</p> : null}
  </form>;
}
