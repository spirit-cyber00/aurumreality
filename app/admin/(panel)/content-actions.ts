"use server";

import { redirect } from "next/navigation";
import { lines, refreshSite, requireAdmin, slugify, str } from "@/lib/admin";
import { TAGS } from "@/lib/data";
import { seedSettings } from "@/lib/seed";
import type { SiteSettings, Stat } from "@/lib/types";

const done = (path: string, error?: { message: string } | null) =>
  redirect(`${path}?${error ? `error=${encodeURIComponent(error.message)}` : "saved=1"}`);

/* Areas ------------------------------------------------------------------ */
export async function saveArea(form: FormData) {
  const { supabase } = await requireAdmin();
  const slug = String(form.get("slug"));
  const { error } = await supabase
    .from("areas")
    .update({
      name: String(form.get("name")).trim(),
      city: String(form.get("city") || "Hyderabad").trim(),
      tagline: String(form.get("tagline") || "").trim(),
      intro: String(form.get("intro") || "").trim(),
      body: String(form.get("body") || "").trim(),
      highlights: lines(form.get("highlights")),
      image_url: str(form.get("image_url")),
      image_credit: str(form.get("image_credit")),
      image_credit_url: str(form.get("image_credit_url")),
      sort_order: Number(form.get("sort_order")) || 0,
    })
    .eq("slug", slug);
  refreshSite(TAGS.areas, TAGS.listings);
  done(`/admin/areas/${slug}`, error);
}

export async function createArea(form: FormData) {
  const { supabase } = await requireAdmin();
  const name = String(form.get("name") || "").trim();
  if (!name) return done("/admin/areas", { message: "Enter an area name." });
  const slug = slugify(name);
  const { error } = await supabase.from("areas").insert({ slug, name, city: String(form.get("city") || "Hyderabad"), sort_order: 100 });
  if (error) return done("/admin/areas", error);
  refreshSite(TAGS.areas);
  redirect(`/admin/areas/${slug}?saved=1`);
}

/* Events ----------------------------------------------------------------- */
export async function saveEvent(form: FormData) {
  const { supabase } = await requireAdmin();
  const id = str(form.get("id"));
  const row = {
    title: String(form.get("title")).trim(),
    location: String(form.get("location") || "").trim(),
    starts_on: String(form.get("starts_on")),
    ends_on: String(form.get("ends_on") || form.get("starts_on")),
    body: String(form.get("body") || "").trim(),
    link_url: str(form.get("link_url")),
    published: form.get("published") === "on",
  };
  if (!row.title || !row.starts_on) done("/admin/events", { message: "Title and start date are required." });
  if (row.ends_on < row.starts_on) done("/admin/events", { message: "The end date is before the start date." });
  const { error } = id ? await supabase.from("events").update(row).eq("id", id) : await supabase.from("events").insert(row);
  refreshSite(TAGS.events);
  done("/admin/events", error);
}

export async function deleteEvent(form: FormData) {
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("events").delete().eq("id", String(form.get("id")));
  refreshSite(TAGS.events);
  done("/admin/events", error);
}

/* Testimonials ----------------------------------------------------------- */
export async function saveTestimonial(form: FormData) {
  const { supabase } = await requireAdmin();
  const id = str(form.get("id"));
  const row = {
    name: String(form.get("name")).trim(),
    location: String(form.get("location") || "").trim(),
    quote: String(form.get("quote") || "").trim(),
    published: form.get("published") === "on",
    sort_order: Number(form.get("sort_order")) || 0,
  };
  if (!row.name || !row.quote) done("/admin/testimonials", { message: "Name and quote are required." });
  const { error } = id ? await supabase.from("testimonials").update(row).eq("id", id) : await supabase.from("testimonials").insert(row);
  refreshSite(TAGS.testimonials);
  done("/admin/testimonials", error);
}

export async function deleteTestimonial(form: FormData) {
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("testimonials").delete().eq("id", String(form.get("id")));
  refreshSite(TAGS.testimonials);
  done("/admin/testimonials", error);
}

/* Settings --------------------------------------------------------------- */
const TEXT_KEYS = Object.keys(seedSettings).filter((k) => typeof seedSettings[k as keyof SiteSettings] === "string") as (keyof SiteSettings)[];

export async function saveSettings(form: FormData) {
  const { supabase } = await requireAdmin();
  const data: Record<string, unknown> = {};
  for (const k of TEXT_KEYS) data[k] = String(form.get(k) ?? "").trim();
  data.whatsapp = String(data.whatsapp).replace(/\D/g, "");
  data.instagram_handle = String(data.instagram_handle).replace(/^@/, "");
  const stats: Stat[] = [0, 1, 2, 3]
    .map((i) => ({ value: String(form.get(`stat_value_${i}`) || "").trim(), label: String(form.get(`stat_label_${i}`) || "").trim() }))
    .filter((s) => s.value && s.label);
  data.stats = stats;
  const { error } = await supabase.from("site_settings").upsert({ id: 1, data, updated_at: new Date().toISOString() });
  refreshSite(TAGS.settings);
  done("/admin/settings", error);
}
