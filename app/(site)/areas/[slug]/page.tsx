import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { permanentRedirect } from "next/navigation";
import { Enquiry } from "@/components/site/Enquiry";
import { ArrowRight, Check } from "@/components/site/icons";
import { ListingCard } from "@/components/site/ListingCard";
import { Faqs, JsonLd } from "@/components/site/ui";
import { getArea, getAreas, getListings } from "@/lib/data";
import { inPlace } from "@/lib/format";
import { breadcrumbLd, faqLd, itemListLd, pageMeta } from "@/lib/seo";

export const revalidate = 3600;
export async function generateStaticParams() {
  return (await getAreas()).map((a) => ({ slug: a.slug }));
}

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const a = await getArea((await params).slug);
  if (!a) return { title: "Area not found", robots: { index: false } };
  return pageMeta({
    title: `Luxury Property ${inPlace(a.name)}, ${a.city}`,
    description: `${a.intro.length > 105 ? `${a.intro.slice(0, 105).replace(/\s+\S*$/, "")}…` : a.intro} Buy or sell ${inPlace(a.name)} with Aurum Reality.`,
    path: `/areas/${a.slug}`,
    image: a.image_url ?? undefined,
  });
}

export default async function AreaPage({ params }: { params: Params }) {
  const a = await getArea((await params).slug);
  // Areas with no published listings are hidden; send old links to the area index.
  if (!a) permanentRedirect("/areas");
  const [listings, areas] = await Promise.all([getListings(), getAreas()]);
  const here = listings.filter((l) => l.area_slug === a.slug);
  const others = areas.filter((x) => x.slug !== a.slug);
  const crumbs = [{ name: "Home", path: "/" }, { name: "Areas", path: "/areas" }, { name: a.name, path: `/areas/${a.slug}` }];
  const faqs = [
    { q: `What kind of luxury property is available ${inPlace(a.name)}?`, a: `${a.intro} Our current ${a.name} listings are shown on this page, and we also have access to options that are not advertised publicly.` },
    { q: `Can NRIs buy property ${inPlace(a.name)}?`, a: `Yes. NRIs and OCI cardholders can buy residential and commercial property in India. We arrange live video viewings, coordinate documentation remotely and guide you on power of attorney, so you can buy ${inPlace(a.name)} without travelling for every step.` },
    { q: `How do I sell my property ${inPlace(a.name)}?`, a: `Share the details with us. We assess pricing against recent ${a.name} transactions, position the property for qualified local and NRI buyers, manage enquiries and handle negotiation through to registration, discreetly.` },
  ];

  return (
    <>
      <section className="under-header on-dark grain relative isolate overflow-hidden bg-oxblood text-parchment">
        {a.image_url && <Image src={a.image_url} alt="" fill priority sizes="100vw" className="-z-10 object-cover opacity-45" />}
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-oxblood via-oxblood/70 to-oxblood/40" />
        <div className="container-x pb-16 pt-14 lg:pb-24 lg:pt-24">
          <nav aria-label="Breadcrumb" className="text-xs text-parchment/70">
            <Link href="/" className="hover:text-brass">Home</Link> <span className="text-brass">/</span> <Link href="/areas" className="hover:text-brass">Areas</Link> <span className="text-brass">/</span> <span aria-current="page">{a.name}</span>
          </nav>
          <p className="eyebrow mt-16">Area guide</p>
          <h1 className="display-lg mt-5 max-w-3xl">Luxury property in {a.name}, {a.city}</h1>
          <p className="mt-5 max-w-2xl text-lg text-parchment/80">{a.tagline}</p>
        </div>
        {a.image_url && a.image_credit && (
          <p className="absolute bottom-3 right-4 text-[0.625rem] text-parchment/60">
            {a.image_credit_url ? (
              <a href={a.image_credit_url} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:text-brass hover:underline">{a.image_credit}</a>
            ) : (
              a.image_credit
            )}
          </p>
        )}
      </section>

      <section className="py-16 lg:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="prose-aurum text-lg leading-relaxed lg:col-span-7">
            <p className="text-xl">{a.intro}</p>
            <p className="text-muted">{a.body}</p>
          </div>
          <div className="lg:col-span-5">
            <p className="eyebrow">Known for</p>
            <ul className="mt-5 divide-y divide-hairline border-y border-hairline">
              {a.highlights.map((h) => <li key={h} className="flex items-center gap-3 py-4"><Check className="text-brass-text" /> {h}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="area-listings" className="border-t border-hairline py-16 lg:py-20">
        <div className="container-x">
          <h2 id="area-listings" className="display-md">Current listings in {a.name}</h2>
          {here.length > 0 ? (
            <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {here.map((l) => <ListingCard key={l.slug} l={l} />)}
            </div>
          ) : (
            <p className="mt-4 max-w-xl text-muted">Nothing listed publicly in {a.name} right now. Most {a.name} opportunities we see are shared privately, so <Link href="#enquire" className="text-oxblood underline underline-offset-2">tell us what you&apos;re looking for</Link>.</p>
          )}
        </div>
      </section>

      <section aria-labelledby="area-faq" className="border-t border-hairline py-16 lg:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <h2 id="area-faq" className="display-md lg:col-span-4">{a.name}: common questions</h2>
          <div className="lg:col-span-8"><Faqs items={faqs} /></div>
        </div>
      </section>

      <Enquiry area={a.name} title={`Looking ${inPlace(a.name)}? Tell us your brief.`} />

      <nav aria-label="Other areas" className="border-t border-hairline py-12">
        <div className="container-x">
          <p className="eyebrow">Other areas</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {others.map((o) => <li key={o.slug}><Link href={`/areas/${o.slug}`} className="inline-flex items-center gap-2 border border-hairline px-4 py-2 text-sm hover:border-oxblood hover:text-oxblood">{o.name} <ArrowRight width={14} height={14} /></Link></li>)}
          </ul>
        </div>
      </nav>
      <JsonLd data={[breadcrumbLd(crumbs), faqLd(faqs), itemListLd(here, `Luxury property for sale ${inPlace(a.name)}`)]} />
    </>
  );
}
