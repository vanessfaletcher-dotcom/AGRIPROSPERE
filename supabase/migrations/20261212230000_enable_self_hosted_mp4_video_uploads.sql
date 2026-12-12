-- Allow approved MP4 uploads to the public website media library.
-- The 50 MB limit matches Supabase Free project's maximum upload size.
update storage.buckets
set file_size_limit = 52428800,
    allowed_mime_types = array['image/jpeg','image/png','image/webp','image/avif','video/mp4']
where id = 'site-media';
