"use server";

import { redirect } from "next/navigation";
import { requireAdmin, str } from "@/lib/admin";
import { LEAD_STATUSES } from "@/lib/types";

export async function updateLead(form: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(form.get("id"));
  const status = String(form.get("status"));
  if (!LEAD_STATUSES.includes(status as (typeof LEAD_STATUSES)[number])) redirect(`/admin/leads/${id}?error=Invalid%20status`);
  const { error } = await supabase.from("leads").update({ status, notes: str(form.get("notes")) }).eq("id", id);
  redirect(`/admin/leads/${id}?${error ? `error=${encodeURIComponent(error.message)}` : "saved=1"}`);
}

export async function deleteLead(form: FormData) {
  const { supabase } = await requireAdmin();
  await supabase.from("leads").delete().eq("id", String(form.get("id")));
  redirect("/admin/leads?deleted=1");
}
