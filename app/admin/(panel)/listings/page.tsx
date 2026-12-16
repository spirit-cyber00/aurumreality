import Image from "next/image";
import Link from "next/link";
import { Badge, Notice, PageTitle } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin";
import { isAvailable, STATUS_LABEL, type ListingStatus } from "@/lib/types";

type Row = { id: string; slug: string; title: string; area_slug: string; property_type: string; status: ListingStatus; published: boolean; featured: boolean; updated_at: string; listing_images: { url: string; sort_order: number }[] };

export default async function Listings({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("listings").select("id,slug,title,area_slug,property_type,status,published,featured,updated_at,listing_images(url,sort_order)").order("sort_order").order("created_at", { ascending: false });
  const rows = (data as Row[]) ?? [];
  return (
    <>
      <PageTitle title="Listings" sub="Add, edit, hide or mark properties as sold.">
        <Link href="/admin/listings/new" className="btn btn-primary">Add a listing</Link>
      </PageTitle>
      <Notice sp={sp} />
      <ul className="grid gap-3">
        {rows.map((r) => {
          const cover = [...r.listing_images].sort((a, b) => a.sort_order - b.sort_order)[0];
          return (
            <li key={r.id}>
              <Link href={`/admin/listings/${r.id}`} className="flex items-center gap-4 border border-hairline bg-parchment-glow p-3 hover:border-oxblood">
                <div className="relative h-16 w-24 shrink-0 bg-sand">{cover && <Image src={cover.url} alt="" fill sizes="96px" className="object-cover" />}</div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{r.title}</p>
                  <p className="text-xs text-muted">{r.property_type} · {r.area_slug} · updated {new Date(r.updated_at).toLocaleDateString("en-IN")}</p>
                </div>
                <div className="hidden flex-wrap justify-end gap-1.5 sm:flex">
                  {r.featured && <Badge tone="brass">Featured</Badge>}
                  <Badge tone={isAvailable(r.status) ? "green" : r.status === "sold" ? "red" : "default"}>{STATUS_LABEL[r.status]}</Badge>
                  {!r.published && <Badge tone="red">Hidden</Badge>}
                </div>
              </Link>
            </li>
          );
        })}
        {rows.length === 0 && <li className="border border-hairline p-8 text-center text-muted">No listings yet.</li>}
      </ul>
    </>
  );
}
