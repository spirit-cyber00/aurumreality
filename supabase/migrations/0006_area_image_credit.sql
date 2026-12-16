-- Credit line for licensed area photos (e.g. Wikimedia Commons CC BY-SA).
alter table public.areas add column if not exists image_credit text;
alter table public.areas add column if not exists image_credit_url text;
