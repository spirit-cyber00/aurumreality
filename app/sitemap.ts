import type { MetadataRoute } from "next";
import { getAreas, getListings } from "@/lib/data";
import { SITE_URL } from "@/lib/env";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [listings, areas] = await Promise.all([getListings(), getAreas()]);
  const latest = listings.reduce((m, l) => (l.updated_at > m ? l.updated_at : m), "2026-12-07T00:00:00.000Z");
  const page = (path: string, priority: number, changeFrequency: "daily" | "weekly" | "monthly" | "yearly", lastModified: string = latest) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  });
  return [
    page("", 1, "weekly"),
    page("/properties", 0.9, "daily"),
    page("/buy", 0.8, "monthly"),
    page("/sell", 0.8, "monthly"),
    page("/nri", 0.8, "monthly"),
    page("/areas", 0.7, "monthly"),
    ...areas.map((a) => page(`/areas/${a.slug}`, 0.7, "weekly")),
    ...listings.map((l) => page(`/properties/${l.slug}`, l.status === "sold" ? 0.4 : 0.8, "weekly", l.updated_at)),
    page("/about", 0.5, "monthly"),
    page("/contact", 0.6, "monthly"),
    page("/privacy", 0.2, "yearly"),
    page("/terms", 0.2, "yearly"),
  ];
}
