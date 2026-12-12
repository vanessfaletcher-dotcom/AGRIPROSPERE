import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { Locale } from "@/lib/i18n";

type FeaturedAsset = {
  id: string;
  storage_bucket: string;
  storage_path: string;
  display_name: string | null;
  alt_text: Record<string, string> | null;
};

export async function FeaturedCompanyVideos({ locale }: { locale: Locale }) {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) return null;
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("media_assets")
    .select("id,storage_bucket,storage_path,display_name,alt_text")
    .eq("storage_bucket", "site-media")
    .eq("media_type", "video")
    .eq("approval_status", "approved")
    .eq("is_public", true)
    .like("display_name", "FEATURED-%")
    .order("display_name", { ascending: true })
    .limit(3);
  if (error) throw new Error(error.message);
  const videos = (data ?? []) as FeaturedAsset[];
  if (!videos.length) return null;

  const copy = locale === "fr"
    ? { kicker: "AGRIPROSPÈRE / FILMS À LA UNE", title: "Nos projets en images", intro: "Découvrez trois séquences de terrain consacrées aux vergers, aux pépinières fruitières et aux cultures." }
    : locale === "ar"
    ? { kicker: "AGRIPROSPÈRE / أفلام مميزة", title: "مشاريعنا بالصورة", intro: "اكتشفوا ثلاثة مقاطع ميدانية عن البساتين ومشاتل أشجار الفاكهة وزراعة المحاصيل." }
    : { kicker: "AGRIPROSPÈRE / FEATURED FILMS", title: "Our work in the field", intro: "Explore three field videos covering orchard development, fruit-tree nursery production and crop cultivation." };

  return (
    <section className="section production-video-section featured-company-videos">
      <div className="container">
        <div className="section-heading">
          <div><div className="kicker">{copy.kicker}</div><h2>{copy.title}</h2><p className="section-intro-copy">{copy.intro}</p></div>
          <span className="section-index">01 — 03</span>
        </div>
        <div className="production-video-grid production-video-embed-grid">
          {videos.map((video) => {
            const metadata = video.alt_text ?? {};
            const title = metadata[`title_${locale}`] || metadata.title_en || (video.display_name ?? "").replace(/^FEATURED-\\d+\\s*/, "");
            const description = metadata[`description_${locale}`] || metadata.description_en || metadata.en || "";
            const src = supabase.storage.from(video.storage_bucket).getPublicUrl(video.storage_path).data.publicUrl;
            return (
              <article className="production-video-card" key={video.id}>
                <div className="production-video-embed"><video controls playsInline preload="metadata" src={src} aria-label={title}>Your browser does not support embedded video.</video></div>
                <div className="production-video-copy"><span className="kicker">AGRIPROSPÈRE · {video.display_name?.slice(10, 12) || "VIDEO"}</span><h3>{title}</h3><p>{description}</p></div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
