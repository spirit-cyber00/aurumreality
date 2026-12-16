/**
 * Fallback content. Used when Supabase is not configured (local preview) and
 * by `scripts/seed.mts` to populate a fresh database. Once Supabase is
 * connected, everything here is edited from /admin instead.
 */
import type { Area, EventItem, Listing, SiteSettings, Testimonial } from "./types";

export const seedSettings: SiteSettings = {
  brand_name: "Aurum Reality",
  legal_name: "Aurum Reality",
  tagline: "Luxury real estate advisory · Hyderabad · Bangalore · Chennai",
  // Placeholder: replace with the full office address from /admin → Settings.
  office_address: "Kokapet",
  office_locality: "Kokapet",
  office_city: "Hyderabad",
  office_region: "Telangana",
  office_postcode: "500075",
  map_url: "",
  phone: "+91 91006 10064",
  whatsapp: "919100610064",
  email: "hello@aurumreality.com",
  hours: "Monday to Saturday, 10:00 AM to 7:00 PM IST",
  // Left empty on purpose: it is only shown once a real TS-RERA agent number is entered.
  rera_agent_number: "",
  founder_name: "Shashi",
  founder_title: "Founder & Principal Advisor",
  founder_bio:
    "Shashi founded Aurum Reality to bring a more personal, deliberate approach to buying and selling luxury property across Hyderabad, Bangalore and Chennai. Every client works with Shashi directly, from the first brief to registration, whether they are across town or across the world.",
  founder_photo_url: "",
  instagram_handle: "theaurumreality",
  whatsapp_channel_url: "https://whatsapp.com/channel/0029VbCwilUCsU9XePbwOw0d",
  hero_eyebrow: "Luxury real estate advisory",
  hero_title: "Luxury property in Hyderabad, Bangalore and Chennai, represented end to end.",
  hero_subtitle:
    "Villas, plots and premium apartments for local buyers and NRIs investing from abroad. Not sure which city suits you? We'll compare them for you.",
  stats: [
    { value: "8", label: "Premium micro-markets covered" },
    { value: "1:1", label: "Every client works with the founder" },
    { value: "24h", label: "Response to every enquiry" },
    { value: "Local & NRI", label: "Clients in India and abroad" },
  ],
  response_time: "within one business day",
};

const img = (name: string, alt: string) => [{ url: `/images/listings/${name}.jpg`, alt, sort_order: 0 }];
const now = "2026-12-07T00:00:00.000Z";

type SeedListing = Omit<Listing, "id" | "updated_at" | "published" | "seo_title" | "seo_description" | "show_price"> &
  Partial<Pick<Listing, "show_price">>;

const listingSeed: SeedListing[] = [
  {
    slug: "apartment-neopolis-nishada",
    title: "4 BHK Apartment at My Home Nishada",
    property_type: "Apartment",
    area_slug: "neopolis",
    area_name: "Neopolis",
    area_city: "Hyderabad",
    bhk: 4,
    size_value: 3500,
    size_unit: "sq ft",
    price_display: null,
    status: "available",
    possession: "Ready to move",
    facing: "East",
    rera_number: null,
    description:
      "A four-bedroom apartment at My Home Nishada in Neopolis, Kokapet. Generous living and dining volumes, four bedrooms with attached baths, and open outlooks across the Neopolis master plan. Full-service clubhouse, landscaped podium and secure covered parking, minutes from the Financial District.",
    highlights: ["My Home Nishada, Neopolis", "Four bedrooms with attached baths", "Clubhouse and resident amenities", "Two-car covered parking"],
    featured: true,
    sort_order: 1,
    images: img("apartment-neopolis-nishada", "4 BHK apartment tower at My Home Nishada, Neopolis, Hyderabad"),
  },
  {
    slug: "villa-kokapet",
    title: "4 BHK Villa with Private Pool",
    property_type: "Villa",
    area_slug: "kokapet",
    area_name: "Kokapet",
    area_city: "Hyderabad",
    bhk: 4,
    size_value: 5400,
    size_unit: "sq ft",
    price_display: "₹8.5 Cr",
    status: "available",
    possession: "Ready to move",
    facing: "East",
    rera_number: null,
    description:
      "A contemporary four-bedroom villa in one of Kokapet's most established gated enclaves. Travertine and sandstone facade, floor-to-ceiling glazing across the living pavilion, and a landscaped rear garden with a private plunge pool. Family-scaled proportions throughout.",
    highlights: ["Gated community", "Private pool", "Triple-height entry", "Corner unit"],
    featured: true,
    sort_order: 2,
    images: img("villa-kokapet", "Contemporary 4 BHK villa in a gated community in Kokapet, Hyderabad"),
  },
  {
    slug: "villa-plot-neopolis",
    title: "600 sq yd HMDA Villa Plot",
    property_type: "Villa Plot",
    area_slug: "neopolis",
    area_name: "Neopolis",
    area_city: "Hyderabad",
    bhk: null,
    size_value: 600,
    size_unit: "sq yd",
    price_display: "₹5.2 Cr",
    status: "available",
    possession: "Immediate",
    facing: "North-East",
    rera_number: null,
    description:
      "A 600 sq yd villa plot in the Neopolis master plan, on a 60-foot approach road. HMDA-approved, clear title, and immediately buildable. Suits a private villa or a long-term land holding.",
    highlights: ["Corner plot", "HMDA-approved layout", "60 ft approach road"],
    featured: true,
    sort_order: 3,
    images: img("plot-neopolis", "HMDA-approved villa plot on a wide road in Neopolis, Hyderabad"),
  },
  {
    slug: "penthouse-jubilee-hills",
    title: "Duplex Penthouse with Terrace Garden",
    property_type: "Penthouse",
    area_slug: "jubilee-hills",
    area_name: "Jubilee Hills",
    area_city: "Hyderabad",
    bhk: null,
    size_value: 6800,
    size_unit: "sq ft",
    price_display: null,
    status: "under_offer",
    possession: "Ready to move",
    facing: "West",
    rera_number: null,
    description:
      "A duplex penthouse on the top two floors of a boutique Jubilee Hills tower. Double-height living volume, wraparound terrace garden with skyline views, and a private lobby served by a dedicated lift. Represented on behalf of the owner.",
    highlights: ["Duplex penthouse", "Terrace garden", "Private lift"],
    featured: false,
    sort_order: 4,
    images: img("penthouse-jubilee", "Boutique residential tower with duplex penthouse in Jubilee Hills, Hyderabad"),
  },
  {
    slug: "office-floor-financial-district",
    title: "Grade-A Office Floor",
    property_type: "Commercial",
    area_slug: "financial-district",
    area_name: "Financial District",
    area_city: "Hyderabad",
    bhk: null,
    size_value: 12000,
    size_unit: "sq ft",
    price_display: "₹18 Cr",
    status: "available",
    possession: null,
    facing: null,
    rera_number: null,
    description:
      "A full 12,000 sq ft warm-shell floor in a Grade-A Financial District tower. Column-free plate, dedicated lift bank, structured parking and DG backup. Suitable for an owner-occupier headquarters or a long-hold investment.",
    highlights: ["Warm-shell", "Grade-A tower", "Structured parking"],
    featured: false,
    sort_order: 5,
    images: img("commercial-fd", "Grade-A glass office tower in the Financial District, Hyderabad"),
  },
  {
    slug: "villa-plot-mokila",
    title: "400 sq yd Villa Plot in a Gated Layout",
    property_type: "Villa Plot",
    area_slug: "mokila",
    area_name: "Mokila",
    area_city: "Hyderabad",
    bhk: null,
    size_value: 400,
    size_unit: "sq yd",
    price_display: "₹1.6 Cr",
    status: "available",
    possession: "Immediate",
    facing: "East",
    rera_number: null,
    description:
      "A 400 sq yd plot within a mature gated layout in Mokila. Tree-lined avenues, clubhouse and shared amenities in place, and a settled neighbourhood of built villas.",
    highlights: ["Tree-lined avenue", "Clubhouse", "Gated"],
    featured: false,
    sort_order: 6,
    images: img("plot-mokila", "Tree-lined avenue in a gated villa plot layout in Mokila, Hyderabad"),
  },
  {
    slug: "apartment-banjara-hills",
    title: "4 BHK Apartment in a Boutique Building",
    property_type: "Apartment",
    area_slug: "banjara-hills",
    area_name: "Banjara Hills",
    area_city: "Hyderabad",
    bhk: 4,
    size_value: 4200,
    size_unit: "sq ft",
    price_display: "₹6.4 Cr",
    status: "available",
    possession: "Ready to move",
    facing: "North",
    rera_number: null,
    description:
      "A four-bedroom apartment in a boutique twelve-unit Banjara Hills building. Private lift lobby, formal and family living zones, and a mature tree canopy at the frontage.",
    highlights: ["Boutique building", "Two-car parking", "Private lobby"],
    featured: false,
    sort_order: 7,
    images: img("apartment-banjara", "Boutique low-rise apartment building in Banjara Hills, Hyderabad"),
  },
  {
    slug: "villa-narsingi",
    title: "5 BHK Villa with Home Theatre",
    property_type: "Villa",
    area_slug: "narsingi",
    area_name: "Narsingi",
    area_city: "Hyderabad",
    bhk: 5,
    size_value: 6200,
    size_unit: "sq ft",
    price_display: "₹9.8 Cr",
    status: "available",
    possession: "Ready to move",
    facing: "East",
    rera_number: null,
    description:
      "A five-bedroom villa in a gated Narsingi enclave. Central courtyard water feature, dedicated home theatre, staff quarters, and a rear lawn scaled for entertaining.",
    highlights: ["Water feature", "Home theatre", "Staff quarters"],
    featured: false,
    sort_order: 8,
    images: img("villa-narsingi", "5 BHK luxury villa in a gated enclave in Narsingi, Hyderabad"),
  },
  {
    slug: "apartment-gachibowli",
    title: "3 BHK High-Floor Apartment",
    property_type: "Apartment",
    area_slug: "gachibowli",
    area_name: "Gachibowli",
    area_city: "Hyderabad",
    bhk: 3,
    size_value: 2400,
    size_unit: "sq ft",
    price_display: "₹3.2 Cr",
    status: "available",
    possession: "Ready to move",
    facing: "West",
    rera_number: null,
    description:
      "A three-bedroom apartment on a high floor of an established Gachibowli tower. Skyline views to the west, full-service clubhouse, and immediate possession.",
    highlights: ["Skyline view", "Clubhouse", "Two-car parking"],
    featured: false,
    sort_order: 9,
    images: img("apartment-gachibowli", "High-rise apartment tower in Gachibowli, Hyderabad"),
  },
];

export const seedListings: Listing[] = listingSeed.map((l, i) => ({
  ...l,
  id: `seed-${i + 1}`,
  show_price: l.show_price ?? false,
  published: true,
  seo_title: null,
  seo_description: null,
  updated_at: now,
}));

type SeedArea = Omit<Area, "id">;
const areaSeed: SeedArea[] = [
  {
    slug: "kokapet",
    name: "Kokapet",
    city: "Hyderabad",
    tagline: "Gated villas and high-rise living beside the Financial District",
    intro:
      "Kokapet has become the address of choice for Hyderabad's west-side luxury buyers, with gated villa communities, premium high-rises and direct Outer Ring Road access.",
    body:
      "Minutes from the Financial District and Gachibowli, Kokapet combines established gated villa enclaves with a new generation of premium towers. Buyers come here for space, connectivity to the IT corridor and the Outer Ring Road, and a growing set of schools, hospitals and retail nearby. We represent buyers and sellers of villas, apartments and plots across Kokapet's best-known communities.",
    highlights: ["Gated villa communities", "Outer Ring Road access", "Minutes to the Financial District"],
    image_url: "/images/listings/villa-kokapet.jpg",
    sort_order: 1,
  },
  {
    slug: "neopolis",
    name: "Neopolis",
    city: "Hyderabad",
    tagline: "HMDA's planned high-rise district in Kokapet",
    intro:
      "Neopolis is the HMDA-planned layout within Kokapet, known for wide roads, master-planned infrastructure and some of the city's most anticipated luxury towers.",
    body:
      "Developed by HMDA as a planned urban layout, Neopolis offers wide internal roads, master-planned utilities and permission for tall residential and commercial towers. It draws both end users and long-term investors looking at premium apartments and HMDA villa plots. We hold relationships with developers and plot owners across the layout.",
    highlights: ["HMDA master-planned layout", "Premium high-rise towers", "Villa plots with clear title"],
    image_url: "/images/listings/plot-neopolis.jpg",
    sort_order: 2,
  },
  {
    slug: "financial-district",
    name: "Financial District",
    city: "Hyderabad",
    tagline: "Grade-A offices and premium residences at the heart of west Hyderabad",
    intro:
      "The Financial District, around Nanakramguda, is home to many of Hyderabad's largest corporate campuses and Grade-A office towers, with premium residences close by.",
    body:
      "For owner-occupiers and investors, the Financial District offers Grade-A commercial floors and premium apartments within a short drive of Kokapet, Gachibowli and the Outer Ring Road. We advise on office floors, pre-leased assets and residences in the district.",
    highlights: ["Grade-A office towers", "Corporate campuses", "Commercial and residential"],
    image_url: "/images/listings/commercial-fd.jpg",
    sort_order: 3,
  },
  {
    slug: "gachibowli",
    name: "Gachibowli",
    city: "Hyderabad",
    tagline: "Established high-rise living on the IT corridor",
    intro:
      "Gachibowli is one of Hyderabad's most established residential and IT neighbourhoods, with mature gated towers, schools and healthcare close at hand.",
    body:
      "With a deep stock of ready-to-move apartments in established communities, Gachibowli suits buyers who want immediate possession and a settled neighbourhood near the IT corridor. We shortlist high-floor and premium units across the area's best-run towers.",
    highlights: ["Ready-to-move apartments", "Established gated towers", "On the IT corridor"],
    image_url: "/images/listings/apartment-gachibowli.jpg",
    sort_order: 4,
  },
  {
    slug: "narsingi",
    name: "Narsingi",
    city: "Hyderabad",
    tagline: "Spacious gated villas on the Outer Ring Road",
    intro:
      "Narsingi sits on the Outer Ring Road beside Kokapet and is known for spacious gated villa enclaves and newer premium apartment communities.",
    body:
      "Narsingi offers larger villa formats than the city core, with quick access to the Financial District and the airport via the Outer Ring Road. We represent buyers and sellers of independent and gated villas across the area.",
    highlights: ["Large-format villas", "Outer Ring Road access", "Close to Kokapet"],
    image_url: "/images/listings/villa-narsingi.jpg",
    sort_order: 5,
  },
  {
    slug: "jubilee-hills",
    name: "Jubilee Hills",
    city: "Hyderabad",
    tagline: "Hyderabad's most established prime residential address",
    intro:
      "Jubilee Hills is one of Hyderabad's most prestigious and established neighbourhoods, with independent homes, boutique towers and penthouses.",
    body:
      "Prime, central and leafy, Jubilee Hills has long been home to the city's business families and public figures. Inventory is limited and often moves privately. We represent owners and buyers of independent homes, boutique apartments and penthouses, with discretion.",
    highlights: ["Prime central address", "Independent homes and penthouses", "Discreet, off-market sales"],
    image_url: "/images/listings/penthouse-jubilee.jpg",
    sort_order: 6,
  },
  {
    slug: "banjara-hills",
    name: "Banjara Hills",
    city: "Hyderabad",
    tagline: "Heritage prestige in the heart of the city",
    intro:
      "Banjara Hills is Hyderabad's original premium neighbourhood, with mature tree cover, boutique apartment buildings and independent homes.",
    body:
      "Close to the city's best restaurants, hospitals and clubs, Banjara Hills suits buyers who want a central address with established character. We work with owners of boutique apartments and independent homes across the neighbourhood.",
    highlights: ["Central, established address", "Boutique apartment buildings", "Mature tree-lined roads"],
    image_url: "/images/listings/apartment-banjara.jpg",
    sort_order: 7,
  },
  {
    slug: "mokila",
    name: "Mokila",
    city: "Hyderabad",
    tagline: "Villa plots and gated layouts on the western edge",
    intro:
      "Mokila, west of Kokapet and Narsingi, is popular for villa plots in gated layouts and quieter, greener surroundings.",
    body:
      "For buyers planning to build or hold land, Mokila offers gated plotted layouts with amenities in place, at a lower entry point than Kokapet. We help buyers check layout approvals and title before they commit.",
    highlights: ["Gated plotted layouts", "Greener, quieter setting", "Lower entry point than Kokapet"],
    image_url: "/images/listings/plot-mokila.jpg",
    sort_order: 8,
  },
];

export const seedAreas: Area[] = areaSeed.map((a, i) => ({ ...a, id: `area-${i + 1}` }));

// No events seeded: the expired Dallas event from the old site is intentionally gone.
export const seedEvents: EventItem[] = [];

// No testimonials seeded: add real ones from /admin. The section stays hidden until then.
export const seedTestimonials: Testimonial[] = [];
