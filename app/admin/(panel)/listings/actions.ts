"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { lines, refreshSite, requireAdmin, slugify, str } from "@/lib/admin";
import { TAGS } from "@/lib/data";
import { LISTING_STATUSES, PROPERTY_TYPES } from "@/lib/types";

const imagesSchema = z.array(z.object({ url: z.string().url(), alt: z.string().max(300) })).max(40);

export async function saveListing(form: FormData) {
  const { supabase } = await requireAdmin();
  const id = str(form.get("id"));
  const title = String(form.get("title") || "").trim();
  const back = id ? `/admin/listings/${id}` : "/admin/listings/new";
  const fail = (m: string) => redirect(`${back}?error=${encodeURIComponent(m)}`);

  const type = String(form.get("property_type"));
  const status = String(form.get("status"));
  const size = Number(form.get("size_value")) || null;
  if (!title) fail("Please add a title.");
  if (!PROPERTY_TYPES.includes(type as never)) fail("Choose a property type.");
  if (!LISTING_STATUSES.includes(status as never)) fail("Choose a status.");
  if (size !== null && size < 0) fail("Size can't be negative.");

  const images = imagesSchema.safeParse(JSON.parse(String(form.get("images") || "[]")));
  if (!images.success) fail("Photo list is invalid. Please re-upload.");

  const row = {
    slug: slugify(str(form.get("slug")) || `${title}-${form.get("area_slug")}`),
    title,
    property_type: type,
    area_slug: String(form.get("area_slug")),
    bhk: Number(form.get("bhk")) || null,
    size_value: size,
    size_unit: String(form.get("size_unit") || "sq ft"),
    price_display: str(form.get("price_display")),
    show_price: form.get("show_price") === "on",
    status,
    possession: str(form.get("possession")),
    facing: str(form.get("facing")),
    rera_number: str(form.get("rera_number")),
    description: String(form.get("description") || "").trim(),
    highlights: lines(form.get("highlights")),
    featured: form.get("featured") === "on",
    published: form.get("published") === "on",
    sort_order: Number(form.get("sort_order")) || 0,
    seo_title: str(form.get("seo_title")),
    seo_description: str(form.get("seo_description")),
  };

  const q = id ? supabase.from("listings").update(row).eq("id", id).select("id").single() : supabase.from("listings").insert(row).select("id").single();
  const { data, error } = await q;
  if (error || !data) fail(error?.code === "23505" ? "Another listing already uses that web address (slug)." : (error?.message ?? "Could not save."));
  const listingId = data!.id as string;

  await supabase.from("listing_images").delete().eq("listing_id", listingId);
  if (images.data!.length) {
    const { error: imgErr } = await supabase
      .from("listing_images")
      .insert(images.data!.map((im, i) => ({ listing_id: listingId, url: im.url, alt: im.alt || title, sort_order: i })));
    if (imgErr) fail(imgErr.message);
  }

  refreshSite(TAGS.listings);
  redirect(`/admin/listings/${listingId}?saved=1`);
}

export async function deleteListing(form: FormData) {
  const { supabase } = await requireAdmin();
  await supabase.from("listings").delete().eq("id", String(form.get("id")));
  refreshSite(TAGS.listings);
  redirect("/admin/listings?deleted=1");
}
