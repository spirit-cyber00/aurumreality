-- Areas now belong to a city (Hyderabad, Bangalore, Chennai).
alter table public.areas add column if not exists city text not null default 'Hyderabad';
create index if not exists areas_city_idx on public.areas (city);
