import { Badge, Card, F, Notice, PageTitle } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin";
import type { Testimonial } from "@/lib/types";
import { deleteTestimonial, saveTestimonial } from "../content-actions";

function Fields({ t }: { t?: Testimonial }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {t && <input type="hidden" name="id" value={t.id} />}
      <F label="Client name" hint='e.g. "R. Reddy" or "NRI client"'><input name="name" defaultValue={t?.name} required className="field" /></F>
      <F label="Location"><input name="location" defaultValue={t?.location} placeholder="Bought in Kokapet · Lives in Dallas" className="field" /></F>
      <F label="Quote" full><textarea name="quote" rows={3} defaultValue={t?.quote} required className="field" /></F>
      <F label="Order"><input name="sort_order" type="number" defaultValue={t?.sort_order ?? 0} className="field" /></F>
      <label className="flex items-center gap-3 self-end pb-3 text-sm"><input type="checkbox" name="published" defaultChecked={t?.published ?? true} className="size-5 accent-oxblood" /> Show on website</label>
    </div>
  );
}

export default async function Testimonials({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("testimonials").select("*").order("sort_order");
  return (
    <>
      <PageTitle title="Testimonials" sub="Only add real client quotes, with their permission. The section stays hidden until there's at least one." />
      <Notice sp={sp} />
      <Card title="Add a testimonial" className="max-w-3xl">
        <form action={saveTestimonial} className="grid gap-4"><Fields /><div><button className="btn btn-primary">Add</button></div></form>
      </Card>
      <div className="mt-8 grid max-w-3xl gap-4">
        {((data as Testimonial[]) ?? []).map((t) => (
          <details key={t.id} className="border border-hairline bg-parchment-glow">
            <summary className="flex cursor-pointer items-center justify-between gap-3 p-4">
              <span className="truncate"><span className="font-medium">{t.name}</span> <span className="text-sm text-muted">· {t.quote.slice(0, 60)}…</span></span>
              {t.published ? <Badge tone="green">Live</Badge> : <Badge tone="red">Hidden</Badge>}
            </summary>
            <div className="border-t border-hairline p-4">
              <form action={saveTestimonial} className="grid gap-4"><Fields t={t} /><div><button className="btn btn-primary">Save</button></div></form>
              <form action={deleteTestimonial} className="mt-3"><input type="hidden" name="id" value={t.id} /><button className="text-xs text-danger underline">Delete</button></form>
            </div>
          </details>
        ))}
      </div>
    </>
  );
}
