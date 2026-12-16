import "server-only";
import { revalidatePath, revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { hasSupabase } from "./env";
import { sessionClient } from "./supabase/server";

/** Use at the top of every admin page and action. Redirects unless the user is in `admins`. */
export async function requireAdmin() {
  if (!hasSupabase) redirect("/admin/login");
  const supabase = await sessionClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect("/admin/login");
  const { data: row } = await supabase.from("admins").select("user_id").eq("user_id", data.user.id).maybeSingle();
  if (!row) redirect("/admin/login?error=not-admin");
  return { supabase, user: data.user };
}

/** Make public pages reflect an admin change immediately. */
export function refreshSite(...tags: string[]) {
  tags.forEach((t) => revalidateTag(t));
  revalidatePath("/", "layout");
}

export const lines = (v: FormDataEntryValue | null) =>
  String(v ?? "")
    .split("\n")
    .map((x) => x.trim())
    .filter(Boolean);

export const str = (v: FormDataEntryValue | null) => {
  const s = String(v ?? "").trim();
  return s.length ? s : null;
};

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);
