"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import { saveMediaAsset } from "@/app/admin/actions";

const MAX_PUBLIC = 15 * 1024 * 1024;
const MAX_PRIVATE = 20 * 1024 * 1024;

export function MediaUploader() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [bucket, setBucket] = useState<"site-media" | "company-private">("site-media");

  async function upload(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const fileInput = form.elements.namedItem("file");
    if (!(fileInput instanceof HTMLInputElement) || !fileInput.files?.[0]) {
      setMessage("Choose a file to upload.");
      return;
    }
    const file = fileInput.files[0];
    const allowed = bucket === "site-media"
      ? ["image/jpeg", "image/png", "image/webp", "image/avif", "video/mp4"]
      : ["application/pdf", "image/jpeg", "image/png"];
    const max = bucket === "site-media" ? MAX_PUBLIC : MAX_PRIVATE;
    if (!allowed.includes(file.type)) {
      setMessage("This file type is not allowed for the selected library.");
      return;
    }
    if (file.size > max) {
      setMessage(`File exceeds the ${Math.round(max / 1024 / 1024)} MB limit.`);
      return;
    }
    const safeName = file.name.normalize("NFKD").replace(/[^a-zA-Z0-9._-]+/g, "-").replace(/^-+|-+$/g, "").slice(-100) || "asset";
    const path = `${new Date().toISOString().slice(0, 10)}/${crypto.randomUUID()}-${safeName}`;
    setBusy(true);
    setMessage("Uploading securely…");
    try {
      const supabase = createSupabaseBrowserClient();
      const { error } = await supabase.storage.from(bucket).upload(path, file, {
        cacheControl: "3600",
        contentType: file.type,
        upsert: false,
      });
      if (error) throw error;
      const mediaType = file.type.startsWith("image/") ? "image" : file.type.startsWith("video/") ? "video" : "document";
      const metadata = new FormData();
      metadata.set("storage_bucket", bucket);
      metadata.set("storage_path", path);
      metadata.set("media_type", mediaType);
      metadata.set("approval_status", "draft");
      metadata.set("is_public", bucket === "site-media" ? "on" : "");
      metadata.set("alt_en", "");
      metadata.set("alt_fr", "");
      metadata.set("alt_ar", "");
      await saveMediaAsset(metadata);
      setMessage("Upload complete. The asset is registered as a draft for review.");
      form.reset();
      router.refresh();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Upload failed. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return <form className="admin-editor-form media-upload-form" onSubmit={upload}>
    <div className="admin-form-grid">
      <label>Destination library<select value={bucket} onChange={(event) => setBucket(event.target.value as "site-media" | "company-private")} disabled={busy}><option value="site-media">Public website media (images / MP4)</option><option value="company-private">Private company documents (PDF / images)</option></select></label>
      <label>Choose file<input name="file" type="file" accept={bucket === "site-media" ? "image/jpeg,image/png,image/webp,image/avif,video/mp4" : "application/pdf,image/jpeg,image/png"} required disabled={busy} /></label>
    </div>
    <p className="admin-muted">Uploads are limited by file type and size. Every new asset is registered as a draft; add accurate multilingual alt text and approve it before using it on the public site.</p>
    <button className="admin-button admin-button-primary" type="submit" disabled={busy}>{busy ? "Uploading…" : "Upload to media library"}</button>
    {message ? <p className="admin-form-feedback" role="status" aria-live="polite">{message}</p> : null}
  </form>;
}
