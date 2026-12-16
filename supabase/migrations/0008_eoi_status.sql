-- "EOI open": pre-launch projects taking expressions of interest.
alter table public.listings drop constraint if exists listings_status_check;
alter table public.listings add constraint listings_status_check
  check (status in ('available','ready_to_move','eoi','under_offer','sold'));
