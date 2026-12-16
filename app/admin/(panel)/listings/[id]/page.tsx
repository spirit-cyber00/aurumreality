import Link from "next/link";
import { notFound } from "next/navigation";
import { ListingForm } from "@/components/admin/ListingForm";
import { Notice, PageTitle } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin";
import type { Area, Listing } from "@/lib/types";

type P = { params: Promise<{ id: string }>; searchParams: Promise<Record<string, string | undefined>> };

export default async function EditListing({ params, searchParams }: P) {
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const { supabase } = await requireAdmin();
  const [{ data }, { data: areas }] = await Promise.all([
    supabase.from("listings").select("*, listing_images(id,url,alt,sort_order)").eq("id", id).maybeSingle(),
    supabase.from("areas").select("*").order("sort_order"),
  ]);
  if (!data) notFound();
  const l = { ...data, images: [...(data.listing_images ?? [])].sort((a: { sort_order: number }, b: { sort_order: number }) => a.sort_order - b.sort_order) } as Listing;
  return (
    <>
      <Link href="/admin/listings" className="text-sm text-muted hover:text-oxblood">← All listings</Link>
      <PageTitle title={l.title} sub={`/properties/${l.slug}`} />
      <Notice sp={sp} />
      <ListingForm l={l} areas={(areas as Area[]) ?? []} />
    </>
  );
}
