create table if not exists public.contact_inquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text,
  company text,
  message text not null,
  locale text not null check (locale in ('fr','en','ar')),
  category text not null default 'general',
  status text not null default 'new' check (status in ('new','in_review','responded','resolved','archived')),
  assigned_to uuid,
  internal_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.contact_inquiries enable row level security;

create index if not exists contact_inquiries_created_idx on public.contact_inquiries(created_at desc);
create index if not exists contact_inquiries_status_idx on public.contact_inquiries(status);

create table if not exists public.partnership_inquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  company text,
  country text,
  email text not null,
  phone text,
  organization_type text,
  partnership_category text,
  proposal text not null,
  locale text not null check (locale in ('fr','en','ar')),
  status text not null default 'new',
  created_at timestamptz not null default now()
);

alter table public.partnership_inquiries enable row level security;

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  sector text not null check (sector in ('agriculture','real_estate','investment','partnership')),
  slug text unique not null,
  status text not null check (status in ('planned','in_progress','completed','archived')),
  location text,
  country text,
  published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.projects enable row level security;

create policy "Public can read published projects"
on public.projects for select
using (published = true);

create table if not exists public.project_translations (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  locale text not null check (locale in ('fr','en','ar')),
  title text not null,
  description text,
  unique(project_id, locale)
);

alter table public.project_translations enable row level security;

create policy "Public can read translations of published projects"
on public.project_translations for select
using (exists (
  select 1 from public.projects p
  where p.id = project_id and p.published = true
));
