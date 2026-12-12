"use client";

import { useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import { saveFeaturedVideo } from "@/app/admin/actions";

const MAX_BYTES = 50 * 1024 * 1024;

const featuredCopy = [
  {
    order: "01",
    title: {
      en: "Orchard Development & Field Operations",
      fr: "Développement de vergers et opérations de terrain",
      ar: "تطوير البساتين والعمليات الميدانية",
    },
    description: {
      en: "A field visit through orchard rows, with agronomists reviewing fruit-tree development, practical orchard care and day-to-day farm operations.",
      fr: "Une visite de terrain au cœur d’un verger : observation des rangées d’arbres fruitiers, suivi agronomique, pratiques d’entretien et opérations agricoles.",
      ar: "زيارة ميدانية داخل بستان، تتناول متابعة نمو أشجار الفاكهة وممارسات العناية بها والعمليات الزراعية اليومية.",
    },
  },
  {
    order: "02",
    title: {
      en: "Fruit-Tree Nursery Production",
      fr: "Production en pépinière d’arbres fruitiers",
      ar: "إنتاج شتلات أشجار الفاكهة في المشاتل",
    },
    description: {
      en: "A practical look at fruit-tree nursery production, including young plant selection, propagation, careful handling and early-stage plant care.",
      fr: "Un aperçu pratique de la production en pépinière d’arbres fruitiers : sélection des jeunes plants, multiplication, manipulation et soins aux premiers stades de croissance.",
      ar: "عرض عملي لإنتاج شتلات أشجار الفاكهة في المشاتل، يشمل اختيار النباتات الصغيرة وإكثارها والتعامل معها والعناية بها في مراحل النمو الأولى.",
    },
  },
  {
    order: "03",
    title: {
      en: "Crop Cultivation & Field Management",
      fr: "Cultures et gestion des parcelles agricoles",
      ar: "زراعة المحاصيل وإدارة الحقول",
    },
    description: {
      en: "A concise field overview of cultivated crop rows and production plots, highlighting crop establishment, field layout and routine farm management.",
      fr: "Un aperçu des rangées de cultures et des parcelles de production, mettant en évidence l’implantation des cultures, l’organisation des champs et la gestion agricole courante.",
      ar: "نظرة ميدانية على صفوف المحاصيل والقطع الزراعية، مع إبراز تأسيس المحاصيل وتنظيم الحقول وممارسات الإدارة الزراعية المعتادة.",
    },
  },
];

export function FeaturedVideoUploader() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function upload(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const input = form.elements.namedItem("videos");
    if (!(input instanceof HTMLInputElement) || !input.files?.length) {
      setMessage("Select the three MP4 files first.");
      return;
    }
    const files = Array.from(input.files);
    if (files.length !== 3 || files.some((file) => file.type !== "video/mp4")) {
      setMessage("Select exactly the three supplied MP4 videos.");
      return;
    }
    if (files.some((file) => file.size > MAX_BYTES)) {
      setMessage("Each video must be 50 MB or smaller.");
      return;
    }

    // The supplied filenames end in 6567, 6566 and 6565. Descending filename
    // order preserves the requested feature order on every page.
    files.sort((a, b) => b.name.localeCompare(a.name, undefined, { numeric: true }));
    setBusy(true);
    setMessage("Uploading and publishing the three featured videos…");
    const supabase = createSupabaseBrowserClient();
    const uploadedPaths: string[] = [];

    try {
      for (let index = 0; index < featuredCopy.length; index += 1) {
        const file = files[index];
        const copy = featuredCopy[index];
        const safeName = file.name.normalize("NFKD").replace(/[^a-zA-Z0-9._-]+/g, "-").replace(/^-+|-+$/g, "").slice(-100) || "featured-video.mp4";
        const path = `${new Date().toISOString().slice(0, 10)}/${crypto.randomUUID()}-${safeName}`;
        const { error } = await supabase.storage.from("site-media").upload(path, file, {
          cacheControl: "31536000",
          contentType: "video/mp4",
          upsert: false,
        });
        if (error) throw error;
        uploadedPaths.push(path);

        const metadata = new FormData();
        metadata.set("storage_path", path);
        metadata.set("display_name", `FEATURED-${copy.order} ${copy.title.en}`);
        metadata.set("order", copy.order);
        for (const locale of ["en", "fr", "ar"] as const) {
          metadata.set(`title_${locale}`, copy.title[locale]);
          metadata.set(`description_${locale}`, copy.description[locale]);
        }
        await saveFeaturedVideo(metadata);
      }
      setMessage("All three featured videos are live on the homepage and Company Projects page.");
      form.reset();
    } catch (error) {
      await supabase.storage.from("site-media").remove(uploadedPaths);
      setMessage(error instanceof Error ? error.message : "The video upload did not complete. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="admin-editor-form media-upload-form" onSubmit={upload}>
      <label>Choose the three supplied videos<input name="videos" type="file" accept="video/mp4" multiple required disabled={busy} /></label>
      <p className="admin-muted">Select all three MP4 files together. They are ordered automatically, uploaded to the public video library, and featured at the top of the homepage and Company Projects page. Maximum size: 50 MB per video.</p>
      <button className="admin-button admin-button-primary" type="submit" disabled={busy}>{busy ? "Uploading…" : "Publish three featured videos"}</button>
      {message ? <p className="admin-form-feedback" role="status" aria-live="polite">{message}</p> : null}
    </form>
  );
}
