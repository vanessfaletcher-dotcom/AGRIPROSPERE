import { createSupabaseServerClient } from "@/lib/supabase/server";
import { ClientReviewsCarousel } from "./ClientReviewsCarousel";
import type { Locale } from "@/lib/i18n";

export async function ClientReviewsSection({ locale }: { locale: Locale }) {
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase
    .from("client_reviews")
    .select(
      "id,reviewer_name,reviewer_role,reviewer_organization,reviewer_location,rating,review_text,review_text_fr,review_text_ar,source_url,source_label,is_verified",
    )
    .eq("status", "approved")
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: false })
    // Keep the full approved catalogue visible as it grows; 100 previously hid 40 of 140 reviews.
    .limit(250);

  return <ClientReviewsCarousel reviews={data || []} locale={locale} />;
}
