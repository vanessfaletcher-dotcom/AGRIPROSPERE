-- Keep the private media library readable only to authenticated content administrators.
-- This policy is required by the approved-media publishing action, which copies files
-- from company-private into the public site-media bucket.
drop policy if exists "Content admins read private company media" on storage.objects;

create policy "Content admins read private company media"
on storage.objects
for select
to authenticated
using (
  bucket_id = 'company-private'
  and coalesce(
    auth.jwt() -> 'app_metadata' ->> 'role' in ('super_admin', 'administrator', 'content_manager'),
    false
  )
);
