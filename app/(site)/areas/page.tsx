import Image from "next/image";
import Link from "next/link";
import { Enquiry } from "@/components/site/Enquiry";
import { ArrowRight } from "@/components/site/icons";
import { Breadcrumbs, JsonLd, SectionHead } from "@/components/site/ui";
import { getAreas, getListings } from "@/lib/data";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const revalidate = 3600;
export const metadata = pageMeta({
  title: "Luxury Neighbourhood Guides: Hyderabad, Bangalore & Chennai",
  description:
    "Guides to the premium neighbourhoods we cover in Hyderabad, Bangalore and Chennai, from Kokapet and Jubilee Hills onwards. What to buy, and where.",
  path: "/areas",
});

export default async function AreasPage() {
  const [areas, listings] = await Promise.all([getAreas(), getListings()]);
  const count = (slug: string) => listings.filter((l) => l.area_slug === slug && l.status !== "sold").length;
  return (
    <>
      <section className="pb-12 pt-10 lg:pt-14">
        <div className="container-x">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Areas", path: "/areas" }]} />
          <SectionHead as="h1" className="mt-8" eyebrow="Areas we cover" title="Premium neighbourhoods, explained." intro="Where the luxury market in Hyderabad, Bangalore and Chennai is today, what each micro-market is known for, and what we currently represent there." />
        </div>
      </section>
      <section className="pb-16 lg:pb-24">
        <ul className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((a) => (
            <li key={a.slug}>
              <Link href={`/areas/${a.slug}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden bg-oxblood">
                  {a.image_url && <Image src={a.image_url} alt={`${a.name}, ${a.city}`} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />}
                </div>
                <div className="border-b border-hairline py-4">
                  <h2 className="text-3xl group-hover:text-oxblood">{a.name}</h2>
                  <p className="mt-1 text-sm text-muted">{a.city} · {a.tagline}</p>
                  <p className="mt-3 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em]">
                    <span className="text-brass-text">{count(a.slug)} current {count(a.slug) === 1 ? "listing" : "listings"}</span>
                    <ArrowRight width={14} height={14} />
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <Enquiry />
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Areas", path: "/areas" }])} />
    </>
  );
}
