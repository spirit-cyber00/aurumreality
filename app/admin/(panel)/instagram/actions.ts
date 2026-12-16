"use server";

import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import { disconnectInstagram, syncInstagram } from "@/lib/instagram";

export async function syncNow() {
  await requireAdmin();
  let q = "saved=1";
  try {
    const r = await syncInstagram();
    if (!r.ok) q = `error=${encodeURIComponent(r.reason === "not-connected" ? "Instagram isn't connected yet." : "Database not configured.")}`;
  } catch (e) {
    q = `error=${encodeURIComponent(e instanceof Error ? e.message : "Sync failed")}`;
  }
  redirect(`/admin/instagram?${q}`);
}

export async function disconnect() {
  await requireAdmin();
  await disconnectInstagram();
  redirect("/admin/instagram?deleted=1");
}
