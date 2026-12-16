-- Trigger-only functions should not be callable through the API.
revoke execute on function public.grant_admin_from_allowlist() from public, anon, authenticated;
revoke execute on function public.sync_admins_from_allowlist() from public, anon, authenticated;
alter function public.touch_updated_at() set search_path = public;
-- is_admin() stays executable: RLS policies call it for anonymous visitors too. It only reports on the caller.
