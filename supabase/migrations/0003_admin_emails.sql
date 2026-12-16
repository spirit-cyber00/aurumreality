-- Admin allowlist by email. When an allowlisted email signs in for the first time,
-- it is added to public.admins automatically. Manage with:
--   insert into public.admin_emails (email) values ('someone@example.com');
--   delete from public.admin_emails where email = 'someone@example.com';
--   delete from public.admins where email = 'someone@example.com';   -- revoke access

create table if not exists public.admin_emails (
  email text primary key check (email = lower(email)),
  created_at timestamptz not null default now()
);
alter table public.admin_emails enable row level security; -- no policies: service role / SQL editor only

create or replace function public.grant_admin_from_allowlist() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if exists (select 1 from public.admin_emails where email = lower(new.email)) then
    insert into public.admins (user_id, email) values (new.id, lower(new.email))
      on conflict (user_id) do nothing;
  end if;
  return new;
end; $$;

drop trigger if exists on_auth_user_admin_allowlist on auth.users;
create trigger on_auth_user_admin_allowlist
  after insert or update of email on auth.users
  for each row execute function public.grant_admin_from_allowlist();

-- Users who already exist when their email is allowlisted.
create or replace function public.sync_admins_from_allowlist() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.admins (user_id, email)
    select u.id, lower(u.email) from auth.users u where lower(u.email) = new.email
    on conflict (user_id) do nothing;
  return new;
end; $$;

drop trigger if exists admin_emails_sync on public.admin_emails;
create trigger admin_emails_sync after insert on public.admin_emails
  for each row execute function public.sync_admins_from_allowlist();
