import { SITE_URL } from "./env";
import type { Listing, SiteSettings } from "./types";

/** Listings are projects with a range of unit sizes, so the stored figure is the smallest: "From 3,450 sq ft". */
export const formatSize = (l: Pick<Listing, "size_value" | "size_unit">) =>
  l.size_value ? `From ${Number(l.size_value).toLocaleString("en-IN")} ${l.size_unit}` : "Size on request";

export const priceLabel = (l: Pick<Listing, "price_display" | "show_price">) =>
  l.show_price && l.price_display ? l.price_display : "Price on request";

/** e.g. "4 BHK Villa with Private Pool in Kokapet" */
/** "in Narsingi", but "on the East Coast Road": roads take a different preposition. */
export const inPlace = (name: string) => (/\broad$/i.test(name) ? `on the ${name}` : `in ${name}`);

export const listingHeading = (l: Pick<Listing, "title" | "area_name">) => `${l.title} ${inPlace(l.area_name)}`;

export const listingUrl = (slug: string) => `/properties/${slug}`;

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

export function whatsappHref(s: Pick<SiteSettings, "whatsapp">, text: string) {
  return `https://wa.me/${s.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}

export function listingWhatsappText(s: Pick<SiteSettings, "founder_name">, l: Pick<Listing, "title" | "area_name" | "slug">) {
  return `Hi ${s.founder_name}, I'm interested in ${l.title} ${inPlace(l.area_name)} (${SITE_URL}${listingUrl(l.slug)}). Could you share more details?`;
}

export const defaultWhatsappText = (s: Pick<SiteSettings, "founder_name">) =>
  `Hi ${s.founder_name}, I found Aurum Reality online and would like to talk about luxury property in Hyderabad, Bangalore or Chennai.`;

export const instagramUrl = (handle: string) => `https://www.instagram.com/${handle.replace(/^@/, "")}/`;

export const fullAddress = (s: SiteSettings) =>
  [s.office_address, s.office_locality !== s.office_address ? s.office_locality : null, s.office_city, s.office_region, s.office_postcode]
    .filter(Boolean)
    .join(", ");
