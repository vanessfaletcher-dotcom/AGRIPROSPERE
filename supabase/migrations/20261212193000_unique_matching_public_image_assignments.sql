-- Keep published project and article cover images unique across the public site.
-- The replacements use dedicated Cloudinary assets selected for each subject.
begin;

update public.projects as p
set featured_image_path = v.image_path,
    updated_at = now()
from (values
  ('agricultural-bank-development-concept', 'https://res.cloudinary.com/epfn4kv3/image/upload/v1797103269/agriprospere/company-projects/corrected/agricultural-bank-development-meeting.jpg'),
  ('animal-feed-production-factory', 'https://res.cloudinary.com/epfn4kv3/image/upload/v1797103060/agriprospere/company-projects/corrected/animal-feed-grain-milling.jpg'),
  ('aquaculture-technical-partnership', 'https://res.cloudinary.com/epfn4kv3/image/upload/v1797103007/agriprospere/company-projects/corrected/aquaculture-farm-partnership.jpg'),
  ('banana-drying-and-flour-facility', 'https://res.cloudinary.com/epfn4kv3/image/upload/v1797103311/agriprospere/company-projects/corrected/banana-drying-banana-chips.jpg'),
  ('cashew-nut-processing-workshop', 'https://res.cloudinary.com/epfn4kv3/image/upload/v1797103004/agriprospere/company-projects/corrected/cashew-nut-processing.jpg'),
  ('cassava-starch-production-unit', 'https://res.cloudinary.com/epfn4kv3/image/upload/v1796987794/agriprospere/company-projects/agro-processing/cassava-processing.jpg'),
  ('cocoa-butter-and-powder-processing', 'https://res.cloudinary.com/epfn4kv3/image/upload/v1797103366/agriprospere/company-projects/corrected/cocoa-butter-powder-processing.jpg'),
  ('cocoa-fermentation-and-drying-centre', 'https://res.cloudinary.com/epfn4kv3/image/upload/v1797102998/agriprospere/company-projects/corrected/cocoa-beans-drying-centre.jpg'),
  ('coffee-washing-and-roasting-facility', 'https://res.cloudinary.com/epfn4kv3/image/upload/v1797103014/agriprospere/company-projects/corrected/coffee-roasting-machine.jpg'),
  ('congo-river-barge-freight-network', 'https://res.cloudinary.com/epfn4kv3/image/upload/v1797103338/agriprospere/company-projects/corrected/congo-river-barge-freight.jpg'),
  ('construction-materials-manufacturing', 'https://res.cloudinary.com/epfn4kv3/image/upload/v1797103027/agriprospere/company-projects/corrected/concrete-block-manufacturing.jpg'),
  ('palm-oil-extraction-facility', 'https://res.cloudinary.com/epfn4kv3/image/upload/v1797103371/agriprospere/company-projects/corrected/palm-oil-extraction-processing.jpg'),
  ('pointe-noire-cold-chain-export-hub', 'https://res.cloudinary.com/epfn4kv3/image/upload/v1797103341/agriprospere/company-projects/corrected/pointe-noire-cold-storage-hub.jpg'),
  ('smallholder-farmer-partnership-network', 'https://res.cloudinary.com/epfn4kv3/image/upload/v1797103274/agriprospere/company-projects/corrected/smallholder-farmer-cooperative-network.jpg'),
  ('urban-drainage-and-flood-resilience-works', 'https://res.cloudinary.com/epfn4kv3/image/upload/v1797103344/agriprospere/company-projects/corrected/urban-flood-drainage-works.jpg'),
  ('vegetable-sorting-and-packaging-hub', 'https://res.cloudinary.com/epfn4kv3/image/upload/v1797103057/agriprospere/company-projects/corrected/vegetable-sorting-line.jpg')
) as v(slug, image_path)
where p.slug = v.slug;

update public.articles as a
set featured_image_path = v.image_path,
    updated_at = now()
from (values
  ('agricultural-logistics-hub-connecting-markets', 'https://res.cloudinary.com/epfn4kv3/image/upload/v1797100799/agriprospere/editorial/articles/agricultural-logistics-hub.jpg'),
  ('agro-industrial-utility-corridor-enabling-investment', 'https://res.cloudinary.com/epfn4kv3/image/upload/v1797100803/agriprospere/editorial/articles/agro-industrial-utility-corridor.jpg'),
  ('agroforestry-resilient-farm-landscapes', 'https://res.cloudinary.com/epfn4kv3/image/upload/v1797100806/agriprospere/editorial/articles/agroforestry-resilient-landscapes.jpg'),
  ('aquaculture-water-quality-farm-advisory', 'https://res.cloudinary.com/epfn4kv3/image/upload/v1797100810/agriprospere/editorial/articles/aquaculture-water-quality.jpg'),
  ('artisanal-fisheries-safety-and-post-harvest', 'https://res.cloudinary.com/epfn4kv3/image/upload/v1797100814/agriprospere/editorial/articles/artisanal-fisheries-post-harvest.jpg'),
  ('brazzaville-affordable-housing-liveable-communities', 'https://res.cloudinary.com/epfn4kv3/image/upload/v1797100817/agriprospere/editorial/articles/brazzaville-affordable-housing.jpg'),
  ('cassava-flour-processing-local-value-addition', 'https://res.cloudinary.com/epfn4kv3/image/upload/v1797100820/agriprospere/editorial/articles/cassava-flour-value-addition.jpg'),
  ('cassava-grower-support-and-commercialisation', 'https://res.cloudinary.com/epfn4kv3/image/upload/v1797100825/agriprospere/editorial/articles/cassava-grower-commercialisation.jpg'),
  ('cassava-production-basin-coordinated-farming', 'https://res.cloudinary.com/epfn4kv3/image/upload/v1797100829/agriprospere/editorial/articles/cassava-production-basin.jpg'),
  ('cassava-research-extension-partnership-innovation', 'https://res.cloudinary.com/epfn4kv3/image/upload/v1797100832/agriprospere/editorial/articles/cassava-research-extension-partnership.jpg'),
  ('family-farm-enterprise-network-market-access', 'https://res.cloudinary.com/epfn4kv3/image/upload/v1797100836/agriprospere/editorial/articles/family-farm-market-access.jpg'),
  ('inland-waterways-freight-trade-connectivity', 'https://res.cloudinary.com/epfn4kv3/image/upload/v1797100840/agriprospere/editorial/articles/inland-waterways-freight.jpg'),
  ('kindamba-food-crops-production-planning', 'https://res.cloudinary.com/epfn4kv3/image/upload/v1797100843/agriprospere/editorial/articles/kindamba-food-crops.jpg'),
  ('kintele-mixed-use-development-place-making', 'https://res.cloudinary.com/epfn4kv3/image/upload/v1797100847/agriprospere/editorial/articles/kintele-mixed-use-development.jpg'),
  ('oyo-agro-industrial-zone-investment-framework', 'https://res.cloudinary.com/epfn4kv3/image/upload/v1797100851/agriprospere/editorial/articles/oyo-agro-industrial-zone.jpg'),
  ('pointe-noire-port-terminal-trade-efficiency', 'https://res.cloudinary.com/epfn4kv3/image/upload/v1797100855/agriprospere/editorial/articles/pointe-noire-port-efficiency.jpg'),
  ('poultry-aquaculture-integrated-protein-supply', 'https://res.cloudinary.com/epfn4kv3/image/upload/v1797100858/agriprospere/editorial/articles/poultry-aquaculture-supply.jpg'),
  ('protected-agricultural-zone-investment-readiness', 'https://res.cloudinary.com/epfn4kv3/image/upload/v1797100862/agriprospere/editorial/articles/protected-agricultural-zone-investment.jpg'),
  ('smallholder-farmer-partnerships-shared-value', 'https://res.cloudinary.com/epfn4kv3/image/upload/v1797100866/agriprospere/editorial/articles/smallholder-farmer-partnerships.jpg')
) as v(slug, image_path)
where a.slug = v.slug;

commit;
