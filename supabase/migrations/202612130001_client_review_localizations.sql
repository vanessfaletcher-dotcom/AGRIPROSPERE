alter table public.client_reviews
  add column if not exists review_text_fr text,
  add column if not exists review_text_ar text;

comment on column public.client_reviews.review_text_fr is
  'French translation of the approved review text; preserve the original review meaning.';
comment on column public.client_reviews.review_text_ar is
  'Arabic translation of the approved review text; preserve the original review meaning.';
