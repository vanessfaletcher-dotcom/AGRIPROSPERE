-- Correct inland logistics and river landing project cover imagery.
update public.projects p set featured_image_path=v.path,updated_at=now() from (values
('river-landing-and-storage-network','https://res.cloudinary.com/epfn4kv3/image/upload/v1797104469/agriprospere/company-projects/corrected/river-landing-cargo-barge.jpg'),
('agricultural-logistics-and-inland-transport-hub','https://res.cloudinary.com/epfn4kv3/image/upload/v1797104473/agriprospere/company-projects/corrected/agricultural-inland-logistics-truck.jpg')
) v(slug,path) where p.slug=v.slug;