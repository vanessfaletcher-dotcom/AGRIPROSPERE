"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const allowedRoles = ["super_admin", "administrator", "content_manager", "project_manager", "inquiry_manager"];

async function requireAdmin(roles = allowedRoles) {
  const supabase = await createSupabaseServerClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) redirect("/admin/login");
  const role = user.app_metadata?.role;
  if (typeof role !== "string" || !roles.includes(role)) redirect("/admin/login?error=unauthorized");
  return { supabase, user, role };
}

function value(form: FormData, key: string) {
  return String(form.get(key) ?? "").trim();
}
function optional(form: FormData, key: string) {
  return value(form, key) || null;
}
function optionalDate(form: FormData, key: string) {
  const date = optional(form, key);
  if (!date) return null;
  const parsed = new Date(date + "T00:00:00.000Z");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) {
    throw new Error("Please provide a valid " + key.replaceAll("_", " ") + ".");
  }
  return date;
}
function optionalHttpUrl(form: FormData, key: string) {
  const raw = optional(form, key);
  if (!raw) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== "http:" && url.protocol !== "https:") throw new Error();
  } catch {
    throw new Error(`Please provide a valid web URL for ${key.replaceAll("_", " ")}.`);
  }
  return raw;
}

export async function saveProject(form: FormData) {
  const { supabase, user } = await requireAdmin(["super_admin", "administrator", "content_manager", "project_manager"]);
  const id = value(form, "id");
  const slug = value(form, "slug").toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-|-$/g, "");
  const division = value(form, "division");
  const status = value(form, "status");
  const allowedDivisions = ["agriculture", "real_estate", "shipping", "crop_production", "agribusiness", "agro_processing", "investment", "partnerships", "infrastructure", "fisheries"];
  if (!slug || !allowedDivisions.includes(division) || !["draft", "review", "approved", "published", "archived"].includes(status)) {
    throw new Error("Please provide a valid project slug, category and workflow status.");
  }
  const projectStartDate = optionalDate(form, "project_start_date");
  const projectCompletionDate = optionalDate(form, "project_completion_date");
  if (projectStartDate && projectCompletionDate && projectCompletionDate < projectStartDate) {
    throw new Error("Project completion date cannot be earlier than its start / award date.");
  }
  const videoUrl = optionalHttpUrl(form, "project_video_url");
  if (videoUrl && /(^|\.)(youtube\.com|youtu\.be|youtube-nocookie\.com)$/i.test(new URL(videoUrl).hostname)) {
    throw new Error("YouTube links are not accepted. Upload a hosted MP4 video instead.");
  }
  const sortOrder = Number.parseInt(value(form, "sort_order") || "0", 10);
  if (!Number.isFinite(sortOrder)) throw new Error("Display order must be a whole number.");
  const payload = {
    slug, division, project_type: "company",
    country: optional(form, "country"),
    location: optional(form, "location"),
    featured_image_path: optional(form, "featured_image_path"),
    project_start_date: projectStartDate,
    project_completion_date: projectCompletionDate,
    project_video_url: videoUrl,
    project_video_path: optional(form, "project_video_path"),
    image_source_url: optionalHttpUrl(form, "image_source_url"),
    editorial_notes: optional(form, "editorial_notes"),
    status, is_featured: form.get("is_featured") === "on",
    sort_order: sortOrder,
    published_at: status === "published" ? new Date().toISOString() : null,
  };
  let projectId = id;
  if (id) {
    const { error } = await supabase.from("projects").update(payload).eq("id", id);
    if (error) throw new Error(error.message);
  } else {
    const { data, error } = await supabase.from("projects").insert(payload).select("id").single();
    if (error) throw new Error(error.message);
    projectId = data.id;
  }
  for (const locale of ["fr", "en", "ar"] as const) {
    const title = value(form, `title_${locale}`);
    if (!title) continue;
    const { error } = await supabase.from("project_translations").upsert({
      project_id: projectId, locale, title,
      summary: optional(form, `summary_${locale}`),
      description: optional(form, `description_${locale}`),
      objectives: optional(form, `objectives_${locale}`),
      activities: optional(form, `activities_${locale}`),
      seo_title: optional(form, `seo_title_${locale}`),
      seo_description: optional(form, `seo_description_${locale}`),
    }, { onConflict: "project_id,locale" });
    if (error) throw new Error(error.message);
  }
  await supabase.from("admin_audit_logs").insert({ actor_user_id: user.id, action: id ? "project.updated" : "project.created", entity_type: "project", entity_id: projectId });
  revalidatePath("/admin/projects");
  redirect("/admin/projects?saved=1");
}

export async function saveArticle(form: FormData) {
  const { supabase, user } = await requireAdmin(["super_admin", "administrator", "content_manager"]);
  const id = value(form, "id");
  const slug = value(form, "slug").toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-|-$/g, "");
  const status = value(form, "status");
  if (!slug || !["draft", "review", "approved", "published", "archived"].includes(status)) throw new Error("Invalid article details.");
  const payload = { slug, category: optional(form, "category"), status, author_name: optional(form, "author_name"), featured_image_path: optional(form, "featured_image_path"), published_at: status === "published" ? new Date().toISOString() : null };
  let articleId = id;
  if (id) {
    const { error } = await supabase.from("articles").update(payload).eq("id", id);
    if (error) throw new Error(error.message);
  } else {
    const { data, error } = await supabase.from("articles").insert(payload).select("id").single();
    if (error) throw new Error(error.message);
    articleId = data.id;
  }
  for (const locale of ["fr", "en", "ar"] as const) {
    const title = value(form, `title_${locale}`);
    if (!title) continue;
    const { error } = await supabase.from("article_translations").upsert({
      article_id: articleId, locale, title, excerpt: optional(form, `excerpt_${locale}`),
      body: optional(form, `body_${locale}`), seo_title: optional(form, `seo_title_${locale}`),
      seo_description: optional(form, `seo_description_${locale}`),
    }, { onConflict: "article_id,locale" });
    if (error) throw new Error(error.message);
  }
  await supabase.from("admin_audit_logs").insert({ actor_user_id: user.id, action: id ? "article.updated" : "article.created", entity_type: "article", entity_id: articleId });
  revalidatePath("/admin/news");
  redirect("/admin/news?saved=1");
}

export async function updateInquiryStatus(form: FormData) {
  const { supabase, user } = await requireAdmin(["super_admin", "administrator", "inquiry_manager"]);
  const id = value(form, "id");
  const status = value(form, "status");
  if (!id || !["new", "in_progress", "responded", "closed", "spam"].includes(status)) throw new Error("Invalid enquiry status.");
  const { error } = await supabase.from("inquiries").update({ status }).eq("id", id);
  if (error) throw new Error(error.message);
  await supabase.from("admin_audit_logs").insert({ actor_user_id: user.id, action: "inquiry.status_changed", entity_type: "inquiry", entity_id: id, details: { status } });
  revalidatePath("/admin/inquiries");
}

export async function saveSetting(form: FormData) {
  const { supabase, user } = await requireAdmin(["super_admin", "administrator"]);
  const key = value(form, "key");
  const raw = value(form, "json_value");
  if (!/^[a-z][a-z0-9_.-]{1,80}$/.test(key)) throw new Error("Setting key must be lowercase and URL-safe.");
  let jsonValue: unknown;
  try { jsonValue = JSON.parse(raw); } catch { throw new Error("Value must be valid JSON."); }
  const { error } = await supabase.from("site_settings").upsert({ key, value: jsonValue, is_public: form.get("is_public") === "on" }, { onConflict: "key" });
  if (error) throw new Error(error.message);
  await supabase.from("admin_audit_logs").insert({ actor_user_id: user.id, action: "setting.saved", entity_type: "site_setting", entity_id: key });
  revalidatePath("/admin/settings");
  redirect("/admin/settings?saved=1");
}

export async function saveFeaturedVideo(form: FormData) {
  const { supabase, user } = await requireAdmin(["super_admin", "administrator", "content_manager"]);
  const path = value(form, "storage_path");
  const displayName = value(form, "display_name");
  const order = value(form, "order");
  if (!/^[0-9]{4}-[0-9]{2}-[0-9]{2}\/[a-f0-9-]{36}-[a-zA-Z0-9._-]{1,100}$/.test(path) || !/^FEATURED-(01|02|03) .{5,120}$/.test(displayName) || !["01", "02", "03"].includes(order)) {
    throw new Error("Invalid featured video details.");
  }
  const altText = {
    en: value(form, "description_en"),
    fr: value(form, "description_fr"),
    ar: value(form, "description_ar"),
    title_en: value(form, "title_en"),
    title_fr: value(form, "title_fr"),
    title_ar: value(form, "title_ar"),
    description_en: value(form, "description_en"),
    description_fr: value(form, "description_fr"),
    description_ar: value(form, "description_ar"),
  };
  if (Object.values(altText).some((entry) => !entry)) throw new Error("Each video needs a title and description in all three site languages.");
  const { data: existing, error: lookupError } = await supabase.from("media_assets")
    .select("id").like("display_name", `FEATURED-${order} %`).eq("storage_bucket", "site-media").limit(1).maybeSingle();
  if (lookupError) throw new Error(lookupError.message);
  const payload = {
    storage_bucket: "site-media",
    storage_path: path,
    media_type: "video",
    approval_status: "approved",
    is_public: true,
    display_name: displayName,
    alt_text: altText,
  };
  if (existing) {
    const { error } = await supabase.from("media_assets").update(payload).eq("id", existing.id);
    if (error) throw new Error(error.message);
  } else {
    const { error } = await supabase.from("media_assets").insert(payload);
    if (error) throw new Error(error.message);
  }
  const { error: auditError } = await supabase.from("admin_audit_logs").insert({
    actor_user_id: user.id,
    action: existing ? "media.featured_video_replaced" : "media.featured_video_published",
    entity_type: "media_asset",
    entity_id: existing?.id ?? null,
    details: { display_name: displayName, storage_path: path, order },
  });
  if (auditError) throw new Error(auditError.message);
  revalidatePath("/", "layout");
}

export async function saveMediaAsset(form: FormData) {
  const { supabase, user } = await requireAdmin(["super_admin", "administrator", "content_manager"]);
  const bucket = value(form, "storage_bucket");
  const path = value(form, "storage_path");
  const type = value(form, "media_type");
  const approval = value(form, "approval_status");
  if (!["site-media", "company-private"].includes(bucket) || !/^[0-9]{4}-[0-9]{2}-[0-9]{2}\/[a-f0-9-]{36}-[a-zA-Z0-9._-]{1,100}$/.test(path) || !["image", "video", "document"].includes(type) || !["draft", "review", "approved"].includes(approval)) throw new Error("Invalid media library, file path or approval status.");
  if (bucket === "site-media" && type === "document") throw new Error("Documents must be stored in the private company library.");
  if (bucket === "company-private" && type === "video") throw new Error("Video files are not allowed in the private document library.");
  const { error } = await supabase.from("media_assets").insert({
    storage_bucket: bucket, storage_path: path, media_type: type, approval_status: approval,
    is_public: form.get("is_public") === "on",
    alt_text: { fr: optional(form, "alt_fr"), en: optional(form, "alt_en"), ar: optional(form, "alt_ar") },
  });
  if (error) throw new Error(error.message);
  await supabase.from("admin_audit_logs").insert({ actor_user_id: user.id, action: "media.registered", entity_type: "media_asset", details: { storage_bucket: bucket, storage_path: path } });
  revalidatePath("/admin/media");
  redirect("/admin/media?saved=1");
}

export async function updateMediaAsset(form: FormData) {
  const { supabase, user } = await requireAdmin(["super_admin", "administrator", "content_manager"]);
  const id = value(form, "id");
  const approval = value(form, "approval_status");
  if (!id || !["draft", "review", "approved"].includes(approval)) throw new Error("Invalid media review details.");
  const altText = {
    en: optional(form, "alt_en"),
    fr: optional(form, "alt_fr"),
    ar: optional(form, "alt_ar"),
  };
  const { error } = await supabase.from("media_assets").update({
    approval_status: approval,
    alt_text: altText,
    is_public: false,
  }).eq("id", id);
  if (error) throw new Error(error.message);
  await supabase.from("admin_audit_logs").insert({ actor_user_id: user.id, action: "media.reviewed", entity_type: "media_asset", entity_id: id, details: { approval_status: approval } });
  revalidatePath("/admin/media");
}

export async function publishApprovedMedia(form: FormData) {
  const { supabase, user } = await requireAdmin(["super_admin", "administrator", "content_manager"]);
  const id = value(form, "id");
  if (!id) throw new Error("A media asset is required.");

  const { data: asset, error: lookupError } = await supabase
    .from("media_assets")
    .select("id, storage_bucket, storage_path, media_type, approval_status, is_public")
    .eq("id", id)
    .single();
  if (lookupError || !asset) throw new Error("Media asset could not be found.");
  if (asset.storage_bucket !== "company-private" || asset.media_type !== "image" || asset.approval_status !== "approved" || asset.is_public) {
    throw new Error("Only approved, private image assets can be published to the website.");
  }

  const { data: file, error: downloadError } = await supabase.storage
    .from("company-private")
    .download(asset.storage_path);
  if (downloadError || !file) throw new Error(downloadError?.message ?? "Private media download failed.");

  const originalName = asset.storage_path.split("/").pop() ?? "image";
  const safeName = originalName.replace(/^[a-f0-9-]{36}-/, "").replace(/[^a-zA-Z0-9._-]/g, "-").slice(-100) || "image";
  const destination = `${new Date().toISOString().slice(0, 10)}/${crypto.randomUUID()}-${safeName}`;
  const { error: uploadError } = await supabase.storage
    .from("site-media")
    .upload(destination, file, { contentType: file.type || "application/octet-stream", cacheControl: "3600", upsert: false });
  if (uploadError) throw new Error(uploadError.message);

  const { data: updatedAsset, error: updateError } = await supabase.from("media_assets").update({
    storage_bucket: "site-media",
    storage_path: destination,
    is_public: true,
  }).eq("id", id).eq("approval_status", "approved").eq("is_public", false).select("id").maybeSingle();
  if (updateError || !updatedAsset) {
    await supabase.storage.from("site-media").remove([destination]);
    throw new Error(updateError?.message ?? "The asset approval changed during publishing. Please refresh and try again.");
  }

  const { error: auditError } = await supabase.from("admin_audit_logs").insert({
    actor_user_id: user.id,
    action: "media.published",
    entity_type: "media_asset",
    entity_id: id,
    details: { from_bucket: "company-private", to_bucket: "site-media", storage_path: destination },
  });
  if (auditError) {
    // Keep the public bucket and media registry consistent if audit logging fails.
    const { error: rollbackError } = await supabase.from("media_assets").update({
      storage_bucket: "company-private",
      storage_path: asset.storage_path,
      is_public: false,
    }).eq("id", id).eq("storage_bucket", "site-media").eq("storage_path", destination);
    if (!rollbackError) {
      const { error: cleanupError } = await supabase.storage.from("site-media").remove([destination]);
      if (cleanupError) {
        console.error("Published media rollback cleanup failed", { assetId: id, message: cleanupError.message });
      }
    } else {
      console.error("Published media registry rollback failed", { assetId: id, message: rollbackError.message });
    }
    throw new Error("Publishing could not be fully recorded. Refresh the media library and verify the asset before retrying.");
  }
  revalidatePath("/admin/media");
  revalidatePath("/", "layout");
}

export async function signOutAdmin() {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}


export async function registerFirstAdministrator(form: FormData) {
  const token = value(form, "bootstrap_token");
  const email = value(form, "email").toLowerCase();
  const password = value(form, "password");
  const confirmation = value(form, "confirm_password");
  const expectedToken = process.env.ADMIN_BOOTSTRAP_TOKEN;
  const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!expectedToken || !supabaseUrl || !serviceKey || token !== expectedToken) {
    throw new Error("This one-time registration link is invalid or expired.");
  }
  if (email !== "vanessfaletcher@gmail.com") throw new Error("This registration is reserved for the designated administrator email.");
  if (password.length < 12 || !/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/[0-9]/.test(password)) {
    throw new Error("Use at least 12 characters, including uppercase, lowercase and a number.");
  }
  if (password !== confirmation) throw new Error("The passwords do not match.");

  const baseUrl = supabaseUrl.replace(/\/$/, "");
  const headers = { apikey: serviceKey, Authorization: "Bearer " + serviceKey, "Content-Type": "application/json" };
  const usersResponse = await fetch(baseUrl + "/auth/v1/admin/users?page=1&per_page=1000", { headers, cache: "no-store" });
  if (!usersResponse.ok) throw new Error("Could not verify whether first-time registration is still available.");
  const payload = await usersResponse.json();
  const users = Array.isArray(payload.users) ? payload.users : [];
  const alreadyRegistered = users.some((user: { email?: string; app_metadata?: Record<string, unknown> }) =>
    user.email?.toLowerCase() === email || ["super_admin", "administrator", "content_manager", "project_manager", "inquiry_manager"].includes(String(user.app_metadata?.role || ""))
  );
  if (alreadyRegistered) redirect("/admin/login?setup=used");

  const created = await fetch(baseUrl + "/auth/v1/admin/users", {
    method: "POST", headers, cache: "no-store",
    body: JSON.stringify({ email, password, email_confirm: true, app_metadata: { role: "super_admin" } }),
  });
  const result = await created.json();
  if (!created.ok) throw new Error(result.msg || result.message || result.error_description || "Administrator registration failed.");
  redirect("/admin/login?setup=complete");
}


export async function saveClientReview(form: FormData) {
  const { supabase, user } = await requireAdmin(["super_admin", "administrator", "content_manager", "project_manager"]);
  const id = value(form, "id");
  const reviewer_name = value(form, "reviewer_name");
  const review_text = value(form, "review_text");
  const rating = Number(value(form, "rating") || "5");
  const status = value(form, "status");
  const source_url = optionalHttpUrl(form, "source_url");
  if (reviewer_name.length < 2 || review_text.length < 20 || review_text.length > 2000) throw new Error("Add a client name and a review between 20 and 2,000 characters.");
  if (!Number.isInteger(rating) || rating < 1 || rating > 5 || !["pending","approved","rejected","archived"].includes(status)) throw new Error("Choose a valid rating and review status.");
  if (status === "approved" && (!source_url || !value(form,"verification_note"))) throw new Error("Approved reviews need a public source URL and a verification note.");
  const payload = {
    reviewer_name, reviewer_role: optional(form,"reviewer_role"), reviewer_organization: optional(form,"reviewer_organization"),
    reviewer_location: optional(form,"reviewer_location"), rating, review_text, source_url,
    source_label: optional(form,"source_label"), verification_note: optional(form,"verification_note"),
    status, is_verified: status === "approved" && form.get("is_verified") === "on",
    display_order: Number.parseInt(value(form,"display_order") || "0",10),
    project_id: optional(form,"project_id"),
    updated_at: new Date().toISOString(),
  };
  if (id) {
    const {error}=await supabase.from("client_reviews").update(payload).eq("id",id);
    if(error) throw new Error(error.message);
  } else {
    const {error}=await supabase.from("client_reviews").insert(payload);
    if(error) throw new Error(error.message);
  }
  await supabase.from("admin_audit_logs").insert({actor_user_id:user.id,action:id?"client_review.updated":"client_review.created",entity_type:"client_review",entity_id:id||reviewer_name,details:{status}});
  revalidatePath("/admin/reviews"); revalidatePath("/en"); revalidatePath("/fr"); revalidatePath("/ar");
  redirect("/admin/reviews?saved=1");
}
