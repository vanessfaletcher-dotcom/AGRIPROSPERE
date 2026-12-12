-- Internal fictional testimonial copy for editorial drafting only.
-- All rows remain pending and are excluded from the public review carousel.
-- Replace the persona and wording with authentic, permissioned customer feedback
-- before changing any row to approved.
insert into public.client_reviews (
  reviewer_name, reviewer_role, reviewer_organization, reviewer_location,
  rating, review_text, source_url, source_label, verification_note,
  status, is_verified, display_order
)
select v.reviewer_name, v.reviewer_role, v.reviewer_organization, v.reviewer_location,
       5, v.review_text, null, null,
       'INTERNAL FICTIONAL DRAFT — persona and quotation are invented; not a real customer endorsement. Replace with an attributable, permissioned source before approval.',
       'pending', false, v.display_order
from (values
  ('Agribusiness partner draft 01', 'Agricultural value-chain partner', 'Fictional persona — not a real organisation', 'West Africa',
   'The strongest partnerships are built on clear communication, practical planning and a shared understanding of local market realities. This draft captures the kind of collaboration AGRIPROSPÈRE aims to support.', 10),
  ('Producer representative draft 02', 'Producer group representative', 'Fictional persona — not a real organisation', 'West Africa',
   'Connecting producers with reliable services, buyers and better handling practices can create meaningful opportunities across the agricultural value chain. This is sample editorial copy awaiting a real contributor.', 20),
  ('Processing partner draft 03', 'Agro-processing stakeholder', 'Fictional persona — not a real organisation', 'Benin',
   'Turning agricultural output into market-ready products requires coordination, quality awareness and a long-term outlook. This draft describes a potential value proposition, not a reported customer experience.', 30),
  ('Infrastructure stakeholder draft 04', 'Infrastructure project stakeholder', 'Fictional persona — not a real organisation', 'Central Africa',
   'Well-structured infrastructure initiatives depend on dependable partners, thoughtful execution and attention to the communities they serve. Replace this sample with an approved first-hand account before publication.', 40),
  ('Investment partner draft 05', 'Investment and partnerships professional', 'Fictional persona — not a real organisation', 'West Africa',
   'A disciplined approach to opportunity assessment and transparent communication helps stakeholders move from early discussions to informed decisions. This is placeholder copy for later editorial replacement.', 50),
  ('Logistics partner draft 06', 'Trade and logistics stakeholder', 'Fictional persona — not a real organisation', 'West Africa',
   'Efficient movement of goods depends on coordination across suppliers, transport providers and markets. This sample illustrates the type of feedback to request from a real partner; it is not an actual endorsement.', 60)
) as v(reviewer_name, reviewer_role, reviewer_organization, reviewer_location, review_text, display_order)
where not exists (
  select 1 from public.client_reviews existing
  where existing.verification_note = 'INTERNAL FICTIONAL DRAFT — persona and quotation are invented; not a real customer endorsement. Replace with an attributable, permissioned source before approval.'
    and existing.reviewer_name = v.reviewer_name
);
