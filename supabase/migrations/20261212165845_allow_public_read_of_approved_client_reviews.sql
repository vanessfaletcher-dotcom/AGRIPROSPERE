-- Allow the public website to read approved client testimonials only.
-- Pending, rejected and archived reviews remain protected by RLS.
grant select on table public.client_reviews to anon, authenticated;

drop policy if exists "Public can read approved client reviews" on public.client_reviews;
create policy "Public can read approved client reviews"
on public.client_reviews
for select
to anon, authenticated
using (status = 'approved');
