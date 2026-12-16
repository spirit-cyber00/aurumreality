-- Aurum Reality schema. Run in the Supabase SQL editor (or `supabase db push`).

create extension if not exists "pgcrypto";

-- Admins -------------------------------------------------------------------
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- Areas --------------------------------------------------------------------
create table if not exists public.areas (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  tagline text not null default '',
  intro text not null default '',
  body text not null default '',
  highlights text[] not null default '{}',
  image_url text,
  sort_order int not null default 0
);

-- Listings -----------------------------------------------------------------
create table if not exists public.listings (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  property_type text not null,
  area_slug text not null references public.areas(slug) on update cascade,
  bhk int,
  size_value numeric not null,
  size_unit text not null default 'sq ft' check (size_unit in ('sq ft','sq yd','acres')),
  price_display text,
  show_price boolean not null default false,
  status text not null default 'available' check (status in ('available','under_offer','sold')),
  possession text,
  facing text,
  rera_number text,
  description text not null default '',
  highlights text[] not null default '{}',
  featured boolean not null default false,
  published boolean not null default true,
  sort_order int not null default 0,
  seo_title text,
  seo_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.listing_images (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.listings(id) on delete cascade,
  url text not null,
  alt text not null default '',
  sort_order int not null default 0
);
create index if not exists listing_images_listing_idx on public.listing_images(listing_id, sort_order);

create or replace function public.touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end; $$;
drop trigger if exists listings_touch on public.listings;
create trigger listings_touch before update on public.listings
  for each row execute function public.touch_updated_at();

-- Site settings (single row, id = 1) ---------------------------------------
create table if not exists public.site_settings (
  id int primary key default 1 check (id = 1),
  data jsonb not null,
  updated_at timestamptz not null default now()
);

-- Events: only shown while ends_on >= today --------------------------------
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  location text not null default '',
  starts_on date not null,
  ends_on date not null,
  body text not null default '',
  link_url text,
  published boolean not null default true
);

-- Testimonials -------------------------------------------------------------
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  location text not null default '',
  quote text not null,
  published boolean not null default true,
  sort_order int not null default 0
);

-- Leads --------------------------------------------------------------------
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  intent text not null,
  listing_slug text,
  property_type text,
  area text,
  budget text,
  timeline text,
  country text,
  name text not null,
  email text,
  phone text not null,
  preferred_contact text,
  preferred_time text,
  message text,
  consent boolean not null default false,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  referrer text,
  landing_page text,
  ip_hash text,
  status text not null default 'new',
  notes text
);
create index if not exists leads_created_idx on public.leads(created_at desc);
create index if not exists leads_ip_idx on public.leads(ip_hash, created_at desc);

-- Instagram ----------------------------------------------------------------
create table if not exists public.instagram_auth (
  id int primary key default 1 check (id = 1),
  ig_user_id text not null,
  username text,
  access_token text not null,
  expires_at timestamptz not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.instagram_posts (
  id text primary key,
  media_type text not null,
  media_url text not null,
  thumbnail_url text,
  permalink text not null,
  caption text,
  "timestamp" timestamptz not null,
  synced_at timestamptz not null default now()
);

-- Row level security -------------------------------------------------------
alter table public.admins enable row level security;
alter table public.areas enable row level security;
alter table public.listings enable row level security;
alter table public.listing_images enable row level security;
alter table public.site_settings enable row level security;
alter table public.events enable row level security;
alter table public.testimonials enable row level security;
alter table public.leads enable row level security;
alter table public.instagram_auth enable row level security;
alter table public.instagram_posts enable row level security;

-- public reads
create policy "areas public read" on public.areas for select using (true);
create policy "listings public read" on public.listings for select using (published or public.is_admin());
create policy "listing images public read" on public.listing_images for select using (true);
create policy "settings public read" on public.site_settings for select using (true);
create policy "events public read" on public.events for select using (published or public.is_admin());
create policy "testimonials public read" on public.testimonials for select using (published or public.is_admin());
create policy "instagram posts public read" on public.instagram_posts for select using (true);

-- admin writes
create policy "admins self read" on public.admins for select using (user_id = auth.uid());
create policy "areas admin write" on public.areas for all using (public.is_admin()) with check (public.is_admin());
create policy "listings admin write" on public.listings for all using (public.is_admin()) with check (public.is_admin());
create policy "listing images admin write" on public.listing_images for all using (public.is_admin()) with check (public.is_admin());
create policy "settings admin write" on public.site_settings for all using (public.is_admin()) with check (public.is_admin());
create policy "events admin write" on public.events for all using (public.is_admin()) with check (public.is_admin());
create policy "testimonials admin write" on public.testimonials for all using (public.is_admin()) with check (public.is_admin());
create policy "leads admin all" on public.leads for all using (public.is_admin()) with check (public.is_admin());
-- leads are inserted server-side with the service role key; instagram_auth is service-role only (no policies).

-- Storage bucket for listing photos ----------------------------------------
insert into storage.buckets (id, name, public) values ('listing-images', 'listing-images', true)
  on conflict (id) do nothing;
create policy "listing images bucket read" on storage.objects for select using (bucket_id = 'listing-images');
create policy "listing images bucket admin write" on storage.objects for insert with check (bucket_id = 'listing-images' and public.is_admin());
create policy "listing images bucket admin update" on storage.objects for update using (bucket_id = 'listing-images' and public.is_admin());
create policy "listing images bucket admin delete" on storage.objects for delete using (bucket_id = 'listing-images' and public.is_admin());
