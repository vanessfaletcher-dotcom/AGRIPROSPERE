-- Correct four additional public project cover-image assignments.
update public.projects p set featured_image_path=v.path,updated_at=now() from (values
('brazzaville-business-centre','https://res.cloudinary.com/epfn4kv3/image/upload/v1797104367/agriprospere/company-projects/corrected/brazzaville-business-centre-office.jpg'),
('kintele-hospitality-and-conference-district','https://res.cloudinary.com/epfn4kv3/image/upload/v1797104370/agriprospere/company-projects/corrected/hospitality-conference-district-hall.jpg'),
('port-community-digital-services','https://res.cloudinary.com/epfn4kv3/image/upload/v1797104374/agriprospere/company-projects/corrected/port-digital-operations-control-room.jpg'),
('community-market-infrastructure-partnership','https://res.cloudinary.com/epfn4kv3/image/upload/v1797104378/agriprospere/company-projects/corrected/community-market-infrastructure-hall.jpg')
) v(slug,path) where p.slug=v.slug;