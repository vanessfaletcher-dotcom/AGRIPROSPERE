-- Approve the four existing Cloudinary MP4 assets that are embedded in the public video galleries.
update public.media_assets
set approval_status = 'approved',
    is_public = true
where storage_bucket = 'cloudinary'
  and media_type = 'video'
  and storage_path in (
    'https://res.cloudinary.com/epfn4kv3/video/upload/v1796984860/agriprospere/company-projects/videos/cassava-processing-stock.mp4',
    'https://res.cloudinary.com/epfn4kv3/video/upload/v1796984875/agriprospere/company-projects/videos/residential-development-stock.mp4',
    'https://res.cloudinary.com/epfn4kv3/video/upload/v1796984885/agriprospere/company-projects/videos/cargo-terminal-stock.mp4',
    'https://res.cloudinary.com/epfn4kv3/video/upload/v1796984892/agriprospere/company-projects/videos/tropical-crop-harvest-stock.mp4'
  );
