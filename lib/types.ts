export const PROPERTY_TYPES = [
  "Villa",
  "Apartment",
  "Penthouse",
  "Villa Plot",
  "Plot",
  "Commercial",
  "Agricultural Land",
] as const;
export type PropertyType = (typeof PROPERTY_TYPES)[number];

export const LISTING_STATUSES = ["available", "ready_to_move", "eoi", "under_offer", "sold"] as const;
export type ListingStatus = (typeof LISTING_STATUSES)[number];

export const STATUS_LABEL: Record<ListingStatus, string> = {
  available: "Available",
  ready_to_move: "Ready to move",
  eoi: "EOI open",
  under_offer: "Under offer",
  sold: "Sold",
};

/** Open for enquiries: "Available", "Ready to move" or "EOI open". */
export const isAvailable = (s: ListingStatus) => s === "available" || s === "ready_to_move" || s === "eoi";

export type ListingImage = {
  id?: string;
  url: string;
  alt: string;
  sort_order: number;
};

export type Listing = {
  id: string;
  slug: string;
  title: string;
  property_type: PropertyType;
  area_slug: string;
  area_name: string;
  area_city: string;
  bhk: number | null;
  size_value: number | null;
  size_unit: "sq ft" | "sq yd" | "acres";
  price_display: string | null;
  show_price: boolean;
  status: ListingStatus;
  possession: string | null;
  facing: string | null;
  rera_number: string | null;
  description: string;
  highlights: string[];
  featured: boolean;
  published: boolean;
  sort_order: number;
  seo_title: string | null;
  seo_description: string | null;
  images: ListingImage[];
  updated_at: string;
};

export type Area = {
  id: string;
  slug: string;
  name: string;
  city: string;
  tagline: string;
  intro: string;
  body: string;
  highlights: string[];
  image_url: string | null;
  image_credit?: string | null;
  image_credit_url?: string | null;
  sort_order: number;
};

export type Stat = { value: string; label: string };
export type Faq = { q: string; a: string };

export type SiteSettings = {
  brand_name: string;
  legal_name: string;
  tagline: string;
  office_address: string;
  office_locality: string;
  office_city: string;
  office_region: string;
  office_postcode: string;
  map_url: string;
  phone: string;
  whatsapp: string;
  email: string;
  hours: string;
  rera_agent_number: string;
  founder_name: string;
  founder_title: string;
  founder_bio: string;
  founder_photo_url: string;
  instagram_handle: string;
  whatsapp_channel_url: string;
  hero_eyebrow: string;
  hero_title: string;
  hero_subtitle: string;
  stats: Stat[];
  response_time: string;
};

export type EventItem = {
  id: string;
  title: string;
  location: string;
  starts_on: string;
  ends_on: string;
  body: string;
  link_url: string | null;
  published: boolean;
};

export type Testimonial = {
  id: string;
  name: string;
  location: string;
  quote: string;
  published: boolean;
  sort_order: number;
};

export type InstagramPost = {
  id: string;
  media_type: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  media_url: string;
  thumbnail_url: string | null;
  permalink: string;
  caption: string | null;
  timestamp: string;
};

export const LEAD_INTENTS = ["buy", "sell", "nri", "advisory", "callback"] as const;
export type LeadIntent = (typeof LEAD_INTENTS)[number];

export const LEAD_STATUSES = ["new", "contacted", "qualified", "viewing", "closed", "lost"] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

export type Lead = {
  id: string;
  created_at: string;
  intent: LeadIntent;
  listing_slug: string | null;
  property_type: string | null;
  area: string | null;
  budget: string | null;
  timeline: string | null;
  country: string | null;
  name: string;
  email: string | null;
  phone: string;
  preferred_contact: string | null;
  preferred_time: string | null;
  message: string | null;
  consent: boolean;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  referrer: string | null;
  landing_page: string | null;
  status: LeadStatus;
  notes: string | null;
};
