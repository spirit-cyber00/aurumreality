import Link from "next/link";
import { ListingForm } from "@/components/admin/ListingForm";
import { Notice, PageTitle } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin";
import type { Area } from "@/lib/types";

export default async function NewListing({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("areas").select("*").order("sort_order");
  return (
    <>
      <Link href="/admin/listings" className="text-sm text-muted hover:text-oxblood">← All listings</Link>
      <PageTitle title="New listing" />
      <Notice sp={sp} />
      <ListingForm areas={(data as Area[]) ?? []} />
    </>
  );
}
