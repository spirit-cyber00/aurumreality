/* eslint-disable @typescript-eslint/no-unused-vars */
/**
 * Seeds a fresh Supabase database with the current site content and uploads the listing photos.
 * Usage: node --env-file=.env.local scripts/seed.mts
 * Optional: ADMIN_EMAIL=you@example.com to grant an existing Supabase user admin access.
 */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";
import { seedAreas, seedListings, seedSettings } from "../lib/seed.ts";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) throw new Error("Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY");
const db = createClient(url, key, { auth: { persistSession: false } });

async function upload(localUrl: string, folder: string) {
  const file = await readFile(path.join(process.cwd(), "public", localUrl));
  const dest = `${folder}/${path.basename(localUrl)}`;
  const { error } = await db.storage.from("listing-images").upload(dest, file, { contentType: "image/jpeg", upsert: true, cacheControl: "31536000" });
  if (error) throw error;
  return db.storage.from("listing-images").getPublicUrl(dest).data.publicUrl;
}

const must = <T,>(r: { data: T; error: unknown }) => {
  if (r.error) throw r.error;
  return r.data;
};

must(await db.from("site_settings").upsert({ id: 1, data: seedSettings }));
console.log("✓ settings");

must(await db.from("areas").upsert(seedAreas.map(({ id: _id, ...a }) => a), { onConflict: "slug" }));
console.log(`✓ ${seedAreas.length} areas`);

for (const l of seedListings) {
  const { id: _id, images, area_name: _a, area_city: _c, updated_at: _u, ...row } = l;
  const saved = must(await db.from("listings").upsert(row, { onConflict: "slug" }).select("id").single()) as { id: string };
  await db.from("listing_images").delete().eq("listing_id", saved.id);
  for (const [i, im] of images.entries()) {
    const publicUrl = await upload(im.url, `listings/${l.slug}`);
    must(await db.from("listing_images").insert({ listing_id: saved.id, url: publicUrl, alt: im.alt, sort_order: i }));
  }
  console.log(`✓ ${l.slug}`);
}

if (process.env.ADMIN_EMAIL) {
  const users = must(await db.auth.admin.listUsers({ perPage: 1000 })) as { users: { id: string; email?: string }[] };
  const u = users.users.find((x) => x.email?.toLowerCase() === process.env.ADMIN_EMAIL!.toLowerCase());
  if (!u) throw new Error(`No Supabase user with email ${process.env.ADMIN_EMAIL}. Create it under Authentication → Users first.`);
  must(await db.from("admins").upsert({ user_id: u.id, email: u.email }));
  console.log(`✓ admin access for ${u.email}`);
}
console.log("Done.");
