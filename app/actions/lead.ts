"use server";

import crypto from "node:crypto";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { after } from "next/server";
import { getSettings } from "@/lib/data";
import { leadSchema, type LeadFormState } from "@/lib/leads";
import { appendLeadToSheet, sendLeadEmails } from "@/lib/notify";
import { serviceClient } from "@/lib/supabase/service";

async function verifyTurnstile(token: string | null, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret, response: token, remoteip: ip }),
  });
  return ((await res.json()) as { success: boolean }).success;
}

export async function submitLead(_prev: LeadFormState, form: FormData): Promise<LeadFormState> {
  // Honeypot: bots fill every field. Pretend success, store nothing.
  if (String(form.get("company") || "").length > 0) redirect("/thank-you");

  const raw = Object.fromEntries([...form.entries()].filter(([, v]) => typeof v === "string")) as Record<string, string>;
  const parsed = leadSchema.safeParse(raw);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const k = String(issue.path[0] ?? "form");
      errors[k] ??= issue.message;
    }
    return { ok: false, errors, message: "Please check the highlighted fields." };
  }
  const lead = parsed.data;

  const h = await headers();
  const ip = (h.get("x-forwarded-for") || "").split(",")[0].trim() || "0.0.0.0";
  if (!(await verifyTurnstile(raw["cf-turnstile-response"] ?? null, ip))) {
    return { ok: false, message: "We couldn't verify the form. Please try again, or message us on WhatsApp." };
  }
  const ipHash = crypto.createHash("sha256").update(ip + (process.env.IP_HASH_SALT || "aurum")).digest("hex").slice(0, 32);

  const db = serviceClient();
  if (db) {
    const since = new Date(Date.now() - 10 * 60 * 1000).toISOString();
    const { count } = await db.from("leads").select("id", { count: "exact", head: true }).eq("ip_hash", ipHash).gte("created_at", since);
    if ((count ?? 0) >= 5) {
      return { ok: false, message: "We've received several enquiries from you already. We'll be in touch shortly, or message us on WhatsApp." };
    }
    const { error } = await db.from("leads").insert({ ...lead, ip_hash: ipHash });
    if (error) {
      console.error("[lead insert]", error);
      return { ok: false, message: "Something went wrong sending your enquiry. Please call or WhatsApp us instead." };
    }
  } else {
    console.warn("[lead] Supabase not configured; lead not stored:", lead);
  }

  const settings = await getSettings();
  // Notifications run after the response, so the visitor isn't kept waiting.
  after(async () => {
    await Promise.allSettled([sendLeadEmails(lead, settings), appendLeadToSheet(lead)]).then((r) =>
      r.forEach((x) => x.status === "rejected" && console.error("[lead notify]", x.reason)),
    );
  });

  const q = new URLSearchParams({ intent: lead.intent });
  if (lead.listing_slug) q.set("property", lead.listing_slug);
  redirect(`/thank-you?${q}`);
}
