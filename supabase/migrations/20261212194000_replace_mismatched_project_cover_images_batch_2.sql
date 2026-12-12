-- Replace mismatched project cover imagery with unique subject-specific Pexels assets.
update public.projects p set featured_image_path=v.path,updated_at=now() from (values
('cross-border-trucking-corridor','https://res.cloudinary.com/epfn4kv3/image/upload/v1797104281/agriprospere/company-projects/corrected/cross-border-trucking-highway.jpg'),
('fish-farming-investment-cluster','https://res.cloudinary.com/epfn4kv3/image/upload/v1797104284/agriprospere/company-projects/corrected/fish-farming-aerial-cages.jpg'),
('seed-multiplication-and-distribution','https://res.cloudinary.com/epfn4kv3/image/upload/v1797104289/agriprospere/company-projects/corrected/seed-grain-sorting.jpg'),
('proclimat-congo','https://res.cloudinary.com/epfn4kv3/image/upload/v1797104293/agriprospere/company-projects/corrected/climate-resilience-tree-planting.jpg'),
('maritime-training-and-skills-centre','https://res.cloudinary.com/epfn4kv3/image/upload/v1797104296/agriprospere/company-projects/corrected/maritime-crew-training.jpg'),
('construction-skills-training-partnership','https://res.cloudinary.com/epfn4kv3/image/upload/v1797104299/agriprospere/company-projects/corrected/construction-skills-site-workers.jpg'),
('cold-chain-logistics-partnership','https://res.cloudinary.com/epfn4kv3/image/upload/v1797104302/agriprospere/company-projects/corrected/refrigerated-truck-cold-chain.jpg'),
('port-community-digital-services','https://res.cloudinary.com/epfn4kv3/image/upload/v1797104306/agriprospere/company-projects/corrected/port-terminal-dock-operations.jpg'),
('rural-produce-aggregation-and-market-centres','https://res.cloudinary.com/epfn4kv3/image/upload/v1797104309/agriprospere/company-projects/corrected/produce-aggregation-market.jpg'),
('renewable-energy-for-agro-industry','https://res.cloudinary.com/epfn4kv3/image/upload/v1797104313/agriprospere/company-projects/corrected/agro-industry-solar-farm.jpg')
) v(slug,path) where p.slug=v.slug;