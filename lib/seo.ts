import type { Metadata } from "next";
import { SITE_URL } from "./env";
import { formatSize, instagramUrl, listingHeading, listingUrl } from "./format";
import type { Area, Faq, Listing, SiteSettings } from "./types";
import { CITIES, CITY_REGION } from "./cities";

export const abs = (path: string) => (path.startsWith("http") ? path : `${SITE_URL}${path}`);

export function pageMeta({
  title,
  description,
  path,
  image,
  noindex,
}: {
  title: string;
  description: string;
  path: string;
  /** Share image. Omitted → site default card; null → leave to a route's opengraph-image file. */
  image?: string | null;
  noindex?: boolean;
}): Metadata {
  const img = image === undefined ? "/opengraph-image" : image;
  const full = title.includes("Aurum Reality") ? title : `${title} | Aurum Reality`;
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: abs(path) },
    openGraph: {
      title: full,
      description,
      url: abs(path),
      siteName: "Aurum Reality",
      locale: "en_IN",
      type: "website",
      ...(img ? { images: [{ url: abs(img), width: 1200, height: 630 }] } : {}),
    },
    twitter: { card: "summary_large_image", title: full, description, ...(img ? { images: [abs(img)] } : {}) },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  };
}

const ORG_ID = `${SITE_URL}/#organization`;

export function organizationLd(s: SiteSettings, areas: Area[]) {
  return {
    "@context": "https://schema.org",
    "@type": ["RealEstateAgent", "LocalBusiness"],
    "@id": ORG_ID,
    name: s.brand_name,
    url: SITE_URL,
    logo: abs("/brand/logo-dark.svg"),
    image: abs("/images/hero-skyline.jpg"),
    description:
      "Luxury real estate advisory in Hyderabad, Bangalore and Chennai. Buyer and seller representation for villas, HMDA plots, apartments and commercial property, for local and NRI clients.",
    telephone: s.phone,
    email: s.email,
    ...(s.rera_agent_number
      ? { identifier: { "@type": "PropertyValue", propertyID: "TS-RERA agent registration", value: s.rera_agent_number } }
      : {}),
    priceRange: "₹₹₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: s.office_address,
      addressLocality: s.office_city,
      addressRegion: s.office_region,
      postalCode: s.office_postcode,
      addressCountry: "IN",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "10:00",
        closes: "19:00",
      },
    ],
    areaServed: [...CITIES.map((name) => ({ "@type": "City", name })), ...areas.map((a) => ({ "@type": "Place", name: `${a.name}, ${a.city}` }))],
    founder: { "@type": "Person", name: s.founder_name, jobTitle: s.founder_title },
    sameAs: [instagramUrl(s.instagram_handle)],
    ...(s.map_url ? { hasMap: s.map_url } : {}),
  };
}

export function websiteLd(s: SiteSettings) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: s.brand_name,
    publisher: { "@id": ORG_ID },
    inLanguage: "en-IN",
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
  };
}

export function listingLd(l: Listing) {
  const price = l.show_price && l.price_display ? parseInrCrore(l.price_display) : null;
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: listingHeading(l),
    url: abs(listingUrl(l.slug)),
    description: l.description,
    image: l.images.map((i) => abs(i.url)),
    dateModified: l.updated_at,
    provider: { "@id": ORG_ID },
    about: {
      "@type": l.property_type === "Villa" ? "SingleFamilyResidence" : l.property_type.includes("Plot") || l.property_type.includes("Land") ? "Place" : l.property_type === "Commercial" ? "Place" : "Apartment",
      name: l.title,
      ...(l.bhk ? { numberOfRooms: l.bhk } : {}),
      ...(l.size_value ? { floorSize: { "@type": "QuantitativeValue", value: l.size_value, unitText: l.size_unit } } : {}),
      address: { "@type": "PostalAddress", addressLocality: `${l.area_name}, ${l.area_city}`, addressRegion: CITY_REGION[l.area_city] ?? "", addressCountry: "IN" },
    },
    offers: {
      "@type": "Offer",
      availability: l.status === "sold" ? "https://schema.org/SoldOut" : l.status === "under_offer" ? "https://schema.org/LimitedAvailability" : "https://schema.org/InStock",
      priceCurrency: "INR",
      ...(price ? { price } : {}),
      seller: { "@id": ORG_ID },
    },
    ...(l.size_value ? { additionalProperty: [{ "@type": "PropertyValue", name: "Size", value: formatSize(l) }] } : {}),
  };
}

export function itemListLd(listings: Listing[], name: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: listings.map((l, i) => ({ "@type": "ListItem", position: i + 1, url: abs(listingUrl(l.slug)), name: listingHeading(l) })),
  };
}

export function faqLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

/** "₹8.5 Cr" → 85000000, "₹75 L" → 7500000 */
function parseInrCrore(s: string): number | null {
  const m = s.replace(/,/g, "").match(/([\d.]+)\s*(cr|crore|l|lakh|lac)?/i);
  if (!m) return null;
  const n = parseFloat(m[1]);
  const unit = (m[2] || "").toLowerCase();
  if (unit.startsWith("c")) return Math.round(n * 1e7);
  if (unit.startsWith("l")) return Math.round(n * 1e5);
  return n;
}
