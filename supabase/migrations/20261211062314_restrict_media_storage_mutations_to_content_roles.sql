drop policy if exists "Admins delete site media" on storage.objects;
drop policy if exists "Admins update site media" on storage.objects;
drop policy if exists "Admins upload site media" on storage.objects;

create policy "Content admins upload site media"
on storage.objects
for insert
to authenticated
with check (
  bucket_id in ('site-media', 'company-private')
  and coalesce(
    auth.jwt() -> 'app_metadata' ->> 'role' in ('super_admin', 'administrator', 'content_manager'),
    false
  )
);

create policy "Content admins update site media"
on storage.objects
for update
to authenticated
using (
  bucket_id in ('site-media', 'company-private')
  and coalesce(
    auth.jwt() -> 'app_metadata' ->> 'role' in ('super_admin', 'administrator', 'content_manager'),
    false
  )
)
with check (
  bucket_id in ('site-media', 'company-private')
  and coalesce(
    auth.jwt() -> 'app_metadata' ->> 'role' in ('super_admin', 'administrator', 'content_manager'),
    false
  )
);

create policy "Content admins delete site media"
on storage.objects
for delete
to authenticated
using (
  bucket_id in ('site-media', 'company-private')
  and coalesce(
    auth.jwt() -> 'app_metadata' ->> 'role' in ('super_admin', 'administrator', 'content_manager'),
    false
  )
);