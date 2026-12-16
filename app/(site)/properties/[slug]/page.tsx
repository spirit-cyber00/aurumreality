import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CallbackForm } from "@/components/lead/CallbackForm";
import { Enquiry } from "@/components/site/Enquiry";
import { Gallery } from "@/components/site/Gallery";
import { Check, Phone, WhatsApp } from "@/components/site/icons";
import { ListingCard } from "@/components/site/ListingCard";
import { Breadcrumbs, JsonLd } from "@/components/site/ui";
import { getListing, getListings, getRelatedListings, getSettings } from "@/lib/data";
import { formatSize, inPlace, listingHeading, listingUrl, listingWhatsappText, priceLabel, telHref, whatsappHref } from "@/lib/format";
import { breadcrumbLd, listingLd, pageMeta } from "@/lib/seo";
import { isAvailable, STATUS_LABEL } from "@/lib/types";

export const revalidate = 3600;
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getListings()).map((l) => ({ slug: l.slug }));
}

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const l = await getListing((await params).slug);
  if (!l) return { title: "Property not found", robots: { index: false } };
  const kind = l.property_type.toLowerCase();
  return pageMeta({
    title: l.seo_title || (listingHeading(l).length <= 44 ? `${listingHeading(l)}, ${l.area_city}` : listingHeading(l)),
    description:
      l.seo_description ||
      `${l.bhk ? `${l.bhk} BHK ${kind}` : kind.charAt(0).toUpperCase() + kind.slice(1)} for sale ${inPlace(l.area_name)}, ${l.area_city}. ${formatSize(l)}. ${l.description.slice(0, 90).trim()}… Represented by Aurum Reality.`,
    path: listingUrl(l.slug),
    image: null, // og:image comes from ./opengraph-image.tsx
  });
}

export default async function ListingPage({ params }: { params: Params }) {
  const l = await getListing((await params).slug);
  if (!l) notFound();
  const [s, related] = await Promise.all([getSettings(), getRelatedListings(l)]);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Properties", path: "/properties" },
    { name: l.area_name, path: `/areas/${l.area_slug}` },
    { name: l.title, path: listingUrl(l.slug) },
  ];
  const facts: [string, string | null][] = [
    ["Type", l.property_type],
    ["Configuration", l.bhk ? `${l.bhk} BHK` : null],
    ["Size", formatSize(l)],
    ["Area", `${l.area_name}, ${l.area_city}`],
    ["Facing", l.facing],
    ["Possession", l.possession],
    ["Status", STATUS_LABEL[l.status]],
    ["RERA number", l.rera_number],
  ];

  return (
    <>
      <article>
        <div className="container-x pt-8 lg:pt-12">
          <Breadcrumbs items={crumbs} />
        </div>
        <div className="container-x mt-6 grid gap-10 pb-16 lg:grid-cols-12 lg:gap-14 lg:pb-24">
          <div className="lg:col-span-8">
            <Gallery images={l.images.length ? l.images : []} title={l.title} />

            <header className="mt-8">
              <p className="eyebrow">{l.area_name}, {l.area_city} · {l.property_type}</p>
              <h1 className="display-lg mt-3">{listingHeading(l)}</h1>
              <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-muted">
                <span>{formatSize(l)}</span>
                <span aria-hidden className="text-brass">·</span>
                <span className={isAvailable(l.status) ? "text-forest" : "text-oxblood"}>{STATUS_LABEL[l.status]}</span>
              </p>
              <div className="mt-6 flex items-center justify-between gap-4 border-y border-hairline py-4 lg:hidden">
                <p><span className="block text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-muted">Price</span><span className="text-xl font-medium text-oxblood">{priceLabel(l)}</span></p>
                <a href={whatsappHref(s, listingWhatsappText(s, l))} target="_blank" rel="noopener" className="btn btn-primary"><WhatsApp /> Ask</a>
              </div>
            </header>

            <div className="prose-aurum mt-8 max-w-2xl text-lg leading-relaxed">
              <p>{l.description}</p>
            </div>

            {l.highlights.length > 0 && (
              <section aria-labelledby="hl" className="mt-12">
                <h2 id="hl" className="eyebrow font-sans">Highlights</h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {l.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-3 border-b border-hairline pb-3"><Check className="mt-0.5 shrink-0 text-brass-text" />{h}</li>
                  ))}
                </ul>
              </section>
            )}

            <section aria-labelledby="facts" className="mt-12">
              <h2 id="facts" className="eyebrow font-sans">Key facts</h2>
              <dl className="mt-5 grid grid-cols-2 border-l border-t border-hairline sm:grid-cols-3">
                {facts.filter((f): f is [string, string] => Boolean(f[1])).map(([k, v]) => (
                  <div key={k} className="border-b border-r border-hairline p-4">
                    <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-muted">{k}</dt>
                    <dd className="mt-1.5 font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-sm text-muted">Exact location shared on request, during your viewing.</p>
            </section>
          </div>

          <aside className="lg:col-span-4">
            <div className="grid gap-4 lg:sticky lg:top-28">
              <div className="border border-hairline bg-parchment-glow p-6">
                <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-muted">Price</p>
                <p className="mt-1 text-2xl font-medium text-oxblood">{priceLabel(l)}</p>
                <div className="mt-6 grid gap-3">
                  <a href={whatsappHref(s, listingWhatsappText(s, l))} target="_blank" rel="noopener" className="btn btn-primary"><WhatsApp /> WhatsApp about this</a>
                  <a href={telHref(s.phone)} className="btn btn-outline"><Phone /> {s.phone}</a>
                  <Link href="#enquire" className="btn btn-outline">Book a viewing</Link>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-muted">Overseas? We can walk you through it on a live video call.</p>
              </div>
              <CallbackForm listingSlug={l.slug} area={l.area_name} />
            </div>
          </aside>
        </div>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="related" className="border-t border-hairline py-16 lg:py-20">
          <div className="container-x">
            <p className="eyebrow">You may also like</p>
            <h2 id="related" className="mt-4 display-md">Similar properties</h2>
            <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => <ListingCard key={r.slug} l={r} />)}
            </div>
          </div>
        </section>
      )}

      <Enquiry listing={l} title="Arrange a viewing or ask a question." />
      <JsonLd data={[listingLd(l), breadcrumbLd(crumbs)]} />
    </>
  );
}
