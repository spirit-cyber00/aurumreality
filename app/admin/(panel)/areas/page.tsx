import Link from "next/link";
import { Card, F, Notice, PageTitle } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin";
import { CITIES } from "@/lib/cities";
import type { Area } from "@/lib/types";
import { createArea } from "../content-actions";

export default async function Areas({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("areas").select("*").order("sort_order");
  const areas = (data as Area[]) ?? [];
  const cities = [...new Set([...CITIES, ...areas.map((a) => a.city ?? "Hyderabad")])];
  return (
    <>
      <PageTitle title="Areas" sub="Each area has its own guide page, which helps the site rank for local searches." />
      <Notice sp={sp} />
      <Card title="Add an area" className="mb-8 max-w-3xl">
        <form action={createArea} className="grid items-end gap-4 sm:grid-cols-[1fr_12rem_auto]">
          <F label="Area name"><input name="name" required placeholder="e.g. Whitefield" className="field" /></F>
          <F label="City">
            <select name="city" className="field">{CITIES.map((c) => <option key={c}>{c}</option>)}</select>
          </F>
          <button className="btn btn-primary">Add area</button>
        </form>
      </Card>
      {cities.map((city) => {
        const list = areas.filter((a) => (a.city ?? "Hyderabad") === city);
        return (
          <section key={city} className="mb-8">
            <h2 className="mb-3 font-sans text-sm font-semibold uppercase tracking-[0.14em] text-muted">{city} <span className="font-normal">({list.length})</span></h2>
            {list.length ? (
              <ul className="grid gap-2 sm:grid-cols-2">
                {list.map((a) => (
                  <li key={a.slug}>
                    <Link href={`/admin/areas/${a.slug}`} className="block border border-hairline bg-parchment-glow p-4 hover:border-oxblood">
                      <p className="font-medium">{a.name}</p>
                      <p className="text-sm text-muted">{a.tagline || "Add a tagline and intro so the guide page goes live with real content."}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted">No {city} areas yet. Add one above.</p>
            )}
          </section>
        );
      })}
    </>
  );
}
