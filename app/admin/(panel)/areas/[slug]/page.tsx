import Link from "next/link";
import { notFound } from "next/navigation";
import { ImageManager } from "@/components/admin/ImageManager";
import { Card, F, Notice, PageTitle } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin";
import { CITIES } from "@/lib/cities";
import type { Area } from "@/lib/types";
import { saveArea } from "../../content-actions";

type P = { params: Promise<{ slug: string }>; searchParams: Promise<Record<string, string | undefined>> };

export default async function EditArea({ params, searchParams }: P) {
  const [{ slug }, sp] = await Promise.all([params, searchParams]);
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("areas").select("*").eq("slug", slug).maybeSingle();
  if (!data) notFound();
  const a = data as Area;
  return (
    <>
      <Link href="/admin/areas" className="text-sm text-muted hover:text-oxblood">← All areas</Link>
      <PageTitle title={a.name} sub={`/areas/${a.slug}`} />
      <Notice sp={sp} />
      <form action={saveArea} className="grid max-w-3xl gap-6">
        <input type="hidden" name="slug" value={a.slug} />
        <Card>
          <div className="grid gap-4 sm:grid-cols-2">
            <F label="Name"><input name="name" defaultValue={a.name} required className="field" /></F>
            <F label="City"><select name="city" defaultValue={a.city ?? "Hyderabad"} className="field">{CITIES.map((c) => <option key={c}>{c}</option>)}</select></F>
            <F label="Order"><input name="sort_order" type="number" defaultValue={a.sort_order} className="field" /></F>
            <F label="Tagline" full><input name="tagline" defaultValue={a.tagline} className="field" /></F>
            <F label="Introduction" hint="Shown first, and used for Google's description." full><textarea name="intro" rows={3} defaultValue={a.intro} className="field" /></F>
            <F label="More detail" full><textarea name="body" rows={6} defaultValue={a.body} className="field" /></F>
            <F label="Known for" hint="One per line" full><textarea name="highlights" rows={3} defaultValue={a.highlights.join("\n")} className="field" /></F>
          </div>
        </Card>
        <Card title="Photo">
          <ImageManager single name="image_url" folder={`areas/${a.slug}`} initial={a.image_url ? [{ url: a.image_url, alt: a.name }] : []} />
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <F label="Photo credit" hint="Needed for licensed photos, e.g. Photo: Jane Doe, CC BY-SA 4.0"><input name="image_credit" defaultValue={a.image_credit ?? ""} className="field" /></F>
            <F label="Credit link" hint="Link to the photo's source page"><input name="image_credit_url" type="url" defaultValue={a.image_credit_url ?? ""} className="field" /></F>
          </div>
        </Card>
        <div><button className="btn btn-primary">Save area</button></div>
      </form>
    </>
  );
}
