import Link from "next/link";
import { Enquiry } from "@/components/site/Enquiry";
import { Filter } from "@/components/site/icons";
import { ListingCard } from "@/components/site/ListingCard";
import { Breadcrumbs, JsonLd, SectionHead } from "@/components/site/ui";
import { getAreas, getListings } from "@/lib/data";
import { breadcrumbLd, itemListLd, pageMeta } from "@/lib/seo";
import { STATUS_LABEL, type Listing } from "@/lib/types";

export const metadata = pageMeta({
  title: "Luxury Property for Sale in Hyderabad, Bangalore & Chennai",
  description:
    "Current luxury apartments and new launches for sale in Hyderabad, Bangalore and Chennai, from Neopolis and the Financial District to Whitefield and the East Coast Road.",
  path: "/properties",
});

type SP = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

const SORTS: Record<string, { label: string; fn: (a: Listing, b: Listing) => number }> = {
  featured: { label: "Featured", fn: (a, b) => Number(b.featured) - Number(a.featured) || a.sort_order - b.sort_order },
  newest: { label: "Newest", fn: (a, b) => b.updated_at.localeCompare(a.updated_at) },
  "size-desc": { label: "Size: largest first", fn: (a, b) => (b.size_value ?? 0) - (a.size_value ?? 0) },
  "size-asc": { label: "Size: smallest first", fn: (a, b) => (a.size_value ?? Infinity) - (b.size_value ?? Infinity) },
};

export default async function PropertiesPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const [all, areas] = await Promise.all([getListings(), getAreas()]);
  const type = one(sp.type);
  const area = one(sp.area);
  const status = one(sp.status);
  const sort = SORTS[one(sp.sort)] ? one(sp.sort) : "featured";

  // Filter options come from the data, so empty categories never show up.
  const types = [...new Set(all.map((l) => l.property_type))];
  const areaOpts = areas.filter((a) => all.some((l) => l.area_slug === a.slug));
  const statuses = [...new Set(all.map((l) => l.status))];

  const list = all
    .filter((l) => (!type || l.property_type === type) && (!area || l.area_slug === area) && (!status || l.status === status))
    .sort(SORTS[sort].fn);
  const filtered = Boolean(type || area || status);

  return (
    <>
      <section className="pb-10 pt-10 lg:pt-14">
        <div className="container-x">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Properties", path: "/properties" }]} />
          <SectionHead
            as="h1"
            className="mt-8"
            eyebrow="Properties"
            title="Luxury homes for sale in Hyderabad, Bangalore and Chennai."
            intro="A short, current list across Hyderabad (Neopolis, the Financial District, Jubilee Hills, Narsingi and Kompally), Bangalore (Whitefield) and Chennai (Sholinganallur and the East Coast Road). Many of our best opportunities are shared privately, so if you don't see what you need, ask us."
          />
        </div>
      </section>

      <section aria-label="Listings" className="pb-16 lg:pb-24">
        <div className="container-x">
          {/* Works without JavaScript: a plain GET form. */}
          <details className="group border-y border-hairline md:open:border-b-0" open>
            <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-sm font-semibold uppercase tracking-[0.14em] md:hidden [&::-webkit-details-marker]:hidden">
              <span className="flex items-center gap-2"><Filter /> Filter and sort</span>
              <span className="text-brass group-open:rotate-45">+</span>
            </summary>
            <form method="get" className="grid gap-4 pb-5 sm:grid-cols-2 md:grid-cols-5 md:items-end md:py-5">
              <Select name="type" label="Property type" value={type} options={types.map((t) => [t, t])} all="All types" />
              <Select name="area" label="Area" value={area} options={areaOpts.map((a) => [a.slug, a.name])} all="All areas" />
              <Select name="status" label="Status" value={status} options={statuses.map((s) => [s, STATUS_LABEL[s]])} all="Any status" />
              <Select name="sort" label="Sort" value={sort} options={Object.entries(SORTS).map(([k, v]) => [k, v.label])} />
              <div className="flex gap-2">
                <button type="submit" className="btn btn-primary flex-1">Apply</button>
                {filtered && <Link href="/properties" className="btn btn-outline">Clear</Link>}
              </div>
            </form>
          </details>

          <p className="mt-6 text-sm text-muted" aria-live="polite">
            Showing {list.length} of {all.length} {all.length === 1 ? "property" : "properties"}
          </p>

          {list.length > 0 ? (
            <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((l, i) => <ListingCard key={l.slug} l={l} priority={i < 3} />)}
            </div>
          ) : (
            <div className="mt-8 border border-hairline bg-parchment-glow p-10 text-center">
              <p className="text-lg font-medium">Nothing listed publicly that matches.</p>
              <p className="mt-2 text-muted">We often have off-market options. Tell us your brief and we&apos;ll come back with a shortlist.</p>
              <Link href="#enquire" className="btn btn-primary mt-6">Share your brief</Link>
            </div>
          )}
        </div>
      </section>

      <Enquiry intent="buy" title="Can't find it here? Tell us your brief." />
      <JsonLd data={[itemListLd(list, "Luxury properties for sale in Hyderabad, Bangalore and Chennai"), breadcrumbLd([{ name: "Home", path: "/" }, { name: "Properties", path: "/properties" }])]} />
    </>
  );
}

function Select({ name, label, value, options, all }: { name: string; label: string; value: string; options: [string, string][]; all?: string }) {
  return (
    <label className="block">
      <span className="field-label">{label}</span>
      <select name={name} defaultValue={value} className="field">
        {all && <option value="">{all}</option>}
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </label>
  );
}
