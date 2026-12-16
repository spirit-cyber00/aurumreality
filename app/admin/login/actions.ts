"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { sessionClient } from "@/lib/supabase/server";
import { serviceClient } from "@/lib/supabase/service";

/** Only emails on the admin allowlist may create an account on first sign-in. */
async function isAllowlisted(email: string) {
  const db = serviceClient();
  if (!db) return false;
  const { data } = await db.from("admin_emails").select("email").eq("email", email).maybeSingle();
  return Boolean(data);
}

export async function signIn(form: FormData) {
  const supabase = await sessionClient();
  const email = String(form.get("email") || "").trim().toLowerCase();
  const password = String(form.get("password") || "");
  if (!password) {
    const h = await headers();
    const origin = `${h.get("x-forwarded-proto") ?? "http"}://${h.get("x-forwarded-host") ?? h.get("host")}`;
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { shouldCreateUser: await isAllowlisted(email), emailRedirectTo: `${origin}/admin/auth/callback` },
    });
    // Same response whether or not the email is an admin, so the form can't be used to probe for accounts.
    if (error && !/signups not allowed|user not found/i.test(error.message)) {
      redirect(`/admin/login?error=${encodeURIComponent(error.message)}`);
    }
    redirect("/admin/login?sent=1");
  }
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) redirect(`/admin/login?error=${encodeURIComponent(error.message)}`);
  redirect("/admin");
}

export async function signOut() {
  const supabase = await sessionClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}
