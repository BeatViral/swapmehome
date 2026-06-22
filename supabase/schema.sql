create table if not exists public.users_profile (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  email text,
  full_name text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.homes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  address text not null,
  suburb text,
  state text,
  postcode text,
  domain_property_id text,
  mortgage_owing numeric,
  bedrooms int,
  bathrooms int,
  parking int,
  land_size numeric,
  condition text,
  value_low numeric,
  value_mid numeric,
  value_high numeric,
  estimate_source text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  home_id uuid references public.homes(id) on delete cascade,
  move_goal text,
  target_suburbs text[],
  target_bedrooms int,
  cash_out_target numeric,
  report_json jsonb not null default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists public.saved_listings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  report_id uuid references public.reports(id) on delete set null,
  domain_listing_id text,
  listing_address text,
  suburb text,
  state text,
  postcode text,
  price_display text,
  price_estimate numeric,
  bedrooms int,
  bathrooms int,
  parking int,
  property_type text,
  listing_url text,
  image_url text,
  move_type text,
  match_score int,
  cash_out_estimate numeric,
  extra_needed_estimate numeric,
  analysis_json jsonb not null default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists public.alerts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  home_id uuid references public.homes(id) on delete cascade,
  target_suburbs text[],
  min_price numeric,
  max_price numeric,
  move_type text,
  bedrooms int,
  active boolean default true,
  frequency text default 'weekly',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.api_usage_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  endpoint text,
  provider text,
  status text,
  cost_estimate numeric,
  created_at timestamptz default now()
);

alter table public.users_profile enable row level security;
alter table public.homes enable row level security;
alter table public.reports enable row level security;
alter table public.saved_listings enable row level security;
alter table public.alerts enable row level security;
alter table public.api_usage_logs enable row level security;
