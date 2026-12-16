-- "Ready to move" is an available listing that can be occupied now.
alter table public.listings drop constraint if exists listings_status_check;
alter table public.listings add constraint listings_status_check
  check (status in ('available','ready_to_move','under_offer','sold'));
