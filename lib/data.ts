import "server-only";
import { unstable_cache } from "next/cache";
import { hasSupabase } from "./env";
import { publicClient } from "./supabase/public";
import { seedAreas, seedEvents, seedListings, seedSettings, seedTestimonials } from "./seed";
import type { Area, EventItem, InstagramPost, Listing, SiteSettings, Testimonial } from "./types";

export const TAGS = {
  listings: "listings",
  areas: "areas",
  settings: "settings",
  events: "events",
  testimonials: "testimonials",
  instagram: "instagram",
} as const;

const HOUR = 3600;

type ListingRow = Omit<Listing, "images" | "area_name" | "area_city"> & {
  listing_images: { id: string; url: string; alt: string; sort_order: number }[] | null;
  areas: { name: string; city: string | null } | null;
};

function mapListing(r: ListingRow): Listing {
  const { listing_images, areas, ...rest } = r;
  return {
    ...rest,
    size_value: rest.size_value == null ? null : Number(rest.size_value),
    area_name: areas?.name ?? rest.area_slug,
    area_city: areas?.city ?? "Hyderabad",
    highlights: rest.highlights ?? [],
    images: (listing_images ?? []).sort((a, b) => a.sort_order - b.sort_order),
  };
}

const LISTING_SELECT = "*, listing_images(id,url,alt,sort_order), areas(name,city)";

export const getSettings = unstable_cache(
  async (): Promise<SiteSettings> => {
    if (!hasSupabase) return seedSettings;
    const { data } = await publicClient().from("site_settings").select("data").eq("id", 1).maybeSingle();
    return { ...seedSettings, ...((data?.data as Partial<SiteSettings>) ?? {}) };
  },
  ["settings-v2"],
  { tags: [TAGS.settings], revalidate: HOUR },
);

export const getListings = unstable_cache(
  async (): Promise<Listing[]> => {
    if (!hasSupabase) return seedListings;
    const { data, error } = await publicClient()
      .from("listings")
      .select(LISTING_SELECT)
      .eq("published", true)
      .order("sort_order")
      .order("created_at", { ascending: false });
    if (error) throw error;
    return (data as unknown as ListingRow[]).map(mapListing);
  },
  ["listings-v9"],
  { tags: [TAGS.listings, TAGS.areas], revalidate: HOUR },
);

export async function getListing(slug: string) {
  return (await getListings()).find((l) => l.slug === slug) ?? null;
}

export async function getRelatedListings(listing: Listing, n = 3) {
  const all = (await getListings()).filter((l) => l.slug !== listing.slug && l.status !== "sold");
  const score = (l: Listing) => (l.area_slug === listing.area_slug ? 2 : 0) + (l.property_type === listing.property_type ? 1 : 0);
  return all.sort((a, b) => score(b) - score(a)).slice(0, n);
}

/** Public areas: only those with at least one published listing, so the site never shows an empty area guide. */
export const getAreas = unstable_cache(
  async (): Promise<Area[]> => {
    if (!hasSupabase) return seedAreas;
    const db = publicClient();
    const [{ data, error }, { data: used, error: usedError }] = await Promise.all([
      db.from("areas").select("*").order("sort_order"),
      db.from("listings").select("area_slug").eq("published", true),
    ]);
    if (error) throw error;
    if (usedError) throw usedError;
    const withListings = new Set((used ?? []).map((r) => r.area_slug));
    return (data as Area[]).filter((a) => withListings.has(a.slug));
  },
  ["areas-with-listings-v8"],
  { tags: [TAGS.areas, TAGS.listings], revalidate: HOUR },
);

export async function getArea(slug: string) {
  return (await getAreas()).find((a) => a.slug === slug) ?? null;
}

const getAllEvents = unstable_cache(
  async (): Promise<EventItem[]> => {
    if (!hasSupabase) return seedEvents;
    const { data } = await publicClient().from("events").select("*").eq("published", true).order("starts_on");
    return (data as EventItem[]) ?? [];
  },
  ["events"],
  { tags: [TAGS.events], revalidate: HOUR },
);

/** Only events that have not ended yet (IST). Past events disappear on their own. */
export async function getUpcomingEvents() {
  const today = new Date(Date.now() + 5.5 * HOUR * 1000).toISOString().slice(0, 10);
  return (await getAllEvents()).filter((e) => e.ends_on >= today);
}

export const getTestimonials = unstable_cache(
  async (): Promise<Testimonial[]> => {
    if (!hasSupabase) return seedTestimonials;
    const { data } = await publicClient().from("testimonials").select("*").eq("published", true).order("sort_order");
    return (data as Testimonial[]) ?? [];
  },
  ["testimonials"],
  { tags: [TAGS.testimonials], revalidate: HOUR },
);

export const getInstagramPosts = unstable_cache(
  async (): Promise<InstagramPost[]> => {
    if (!hasSupabase) return [];
    const { data } = await publicClient()
      .from("instagram_posts")
      .select("*")
      .order("timestamp", { ascending: false })
      .limit(8);
    return (data as InstagramPost[]) ?? [];
  },
  ["instagram"],
  { tags: [TAGS.instagram], revalidate: HOUR },
);
