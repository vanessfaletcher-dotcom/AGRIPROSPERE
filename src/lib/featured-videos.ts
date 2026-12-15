import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { Locale } from "@/lib/i18n";

export type FeaturedVideo = {
  src: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  category: Record<Locale, string>;
};

/** Load the complete, approved 01–03 featured set from the public media library. */
export async function getFeaturedVideos(): Promise<FeaturedVideo[]> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("media_assets")
    .select("display_name, storage_path, alt_text")
    .eq("storage_bucket", "site-media")
    .eq("media_type", "video")
    .eq("approval_status", "approved")
    .eq("is_public", true)
    .like("display_name", "FEATURED-0%")
    .order("display_name", { ascending: true })
    .limit(3);
  if (error || !data || data.length !== 3) return [];
  if (!data[0].display_name?.startsWith("FEATURED-01 ") || !data[1].display_name?.startsWith("FEATURED-02 ") || !data[2].display_name?.startsWith("FEATURED-03 ")) return [];

  const videos = data.map((asset) => {
    const copy = (asset.alt_text ?? {}) as Record<string, string>;
    const titleEn = copy.title_en;
    const titleFr = copy.title_fr;
    const titleAr = copy.title_ar;
    const descriptionEn = copy.description_en;
    const descriptionFr = copy.description_fr;
    const descriptionAr = copy.description_ar;
    if (![titleEn, titleFr, titleAr, descriptionEn, descriptionFr, descriptionAr].every((value) => value?.trim())) return null;
    const title = { en: titleEn!, fr: titleFr!, ar: titleAr! };
    const description = { en: descriptionEn!, fr: descriptionFr!, ar: descriptionAr! };
    const src = supabase.storage.from("site-media").getPublicUrl(asset.storage_path).data.publicUrl;
    if (!src) return null;
    return { src, title, description, category: { en: "Featured company video", fr: "Vidéo de l’entreprise", ar: "فيديو مميز للشركة" } } satisfies FeaturedVideo;
  });
  return videos.every((video): video is FeaturedVideo => video !== null) ? videos : [];
}
