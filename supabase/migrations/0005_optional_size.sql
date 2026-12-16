-- New-launch projects often haven't published unit sizes yet.
alter table public.listings alter column size_value drop not null;
