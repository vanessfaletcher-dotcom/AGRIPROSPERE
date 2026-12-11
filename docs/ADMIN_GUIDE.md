# AGRIPROSPÈRE Admin Guide

## Admin access

The private content studio lives at `/admin`. Sign-in uses Supabase Auth email/password. The account must have one of these values in **Auth user app_metadata.role**:

- `super_admin`
- `administrator`
- `content_manager`
- `project_manager`
- `inquiry_manager`

Assign roles only from a trusted server-side administrative process or the Supabase Dashboard. Do not put roles in `user_metadata`: users can edit that metadata themselves. The database's `public.is_admin()` function and admin UI both read the signed JWT `app_metadata.role`.

The current role model is intentionally broad for the first admin release: all listed roles can open the workspace; server actions further restrict project, article, inquiry, media and settings changes. Database RLS remains the final enforcement layer.

## Environment

Set these values in the deployment environment:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

The inquiry API also needs `SUPABASE_URL` and a server-only `SUPABASE_SERVICE_ROLE_KEY`. Never prefix a secret/service-role key with `NEXT_PUBLIC_`.

## Content workflow

Projects and articles support Draft → Review → Approved → Published, plus Archived. Public Projects and News pages query only records with `status = 'published'` and the requested locale translation. A project can have an optional `featured_image_path` URL or storage path.

Project and article translations are stored separately for French, English and Arabic. English title is required by the editor; other locales can be completed before publication. Arabic text is displayed right-to-left.

## Workspace modules

- Projects: create/edit portfolio records, divisions, location, image path, feature flag, ordering, SEO and all translations.
- News & articles: create/edit editorial records, image path, author, category, SEO and all translations.
- Enquiries: review submitted messages and update status. When Resend is configured, each successful database insert triggers an internal notification email; a mail-provider failure does not discard the saved inquiry.
- Media library: upload PDF/JPEG/PNG files into the private `company-private` bucket, register them as drafts, and capture alt text in French, English and Arabic. The private bucket is limited to 20 MB and its MIME allowlist is enforced by Storage. These uploads are not public. Content admins can review assets and add alt text in all three languages. Only an approved private image receives a **Publish to website** action; publishing copies it into `site-media`, then updates the registry and writes an audit entry. PDF documents remain private and cannot be published through this workflow. The `site-media` bucket is public by design, so never upload unapproved drafts there.
- Website settings: store structured JSON settings and control whether each setting is public.
- Dashboard: live record counts and editorial workflow shortcuts.

## Security notes

- All admin routes are protected by server-side Supabase Auth user verification and role checks.
- Server actions repeat authorization checks; client-side visibility is not treated as security.
- RLS policies restrict content writes to admin roles. Storage uploads, updates and deletes are limited to `super_admin`, `administrator` and `content_manager` using trusted `app_metadata.role` claims; `inquiry_manager` and `project_manager` cannot manage files.
- The `site-media` bucket is publicly readable. Public-bucket contents are accessible regardless of the `media_assets.approval_status` field, so only approved, publish-ready assets should ever be copied or uploaded there.
- The admin proxy refreshes Auth cookies and marks admin responses private/no-store.
- No default admin account or password is created by this code.
