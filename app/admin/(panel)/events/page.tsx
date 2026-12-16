import { Badge, Card, F, Notice, PageTitle } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin";
import type { EventItem } from "@/lib/types";
import { deleteEvent, saveEvent } from "../content-actions";

function EventFields({ e }: { e?: EventItem }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {e && <input type="hidden" name="id" value={e.id} />}
      <F label="Title" full><input name="title" defaultValue={e?.title} required placeholder="The Wealth Room" className="field" /></F>
      <F label="City / venue"><input name="location" defaultValue={e?.location} placeholder="Dallas, US" className="field" /></F>
      <F label="Link (optional)" hint="Leave empty to send people to the enquiry form"><input name="link_url" type="url" defaultValue={e?.link_url ?? ""} className="field" /></F>
      <F label="Starts"><input name="starts_on" type="date" defaultValue={e?.starts_on} required className="field" /></F>
      <F label="Ends"><input name="ends_on" type="date" defaultValue={e?.ends_on} className="field" /></F>
      <F label="Short description" full><textarea name="body" rows={2} defaultValue={e?.body} className="field" /></F>
      <label className="flex items-center gap-3 text-sm"><input type="checkbox" name="published" defaultChecked={e?.published ?? true} className="size-5 accent-oxblood" /> Show on website</label>
    </div>
  );
}

export default async function Events({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("events").select("*").order("starts_on", { ascending: false });
  const today = new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10);
  return (
    <>
      <PageTitle title="Events" sub="Trips and meetups. Each event disappears from the site automatically the day after it ends." />
      <Notice sp={sp} />
      <Card title="Add an event" className="max-w-3xl">
        <form action={saveEvent} className="grid gap-4"><EventFields /><div><button className="btn btn-primary">Add event</button></div></form>
      </Card>
      <div className="mt-8 grid max-w-3xl gap-4">
        {((data as EventItem[]) ?? []).map((e) => (
          <details key={e.id} className="border border-hairline bg-parchment-glow">
            <summary className="flex cursor-pointer items-center justify-between gap-3 p-4">
              <span><span className="font-medium">{e.title}</span> <span className="text-sm text-muted">· {e.location} · {e.starts_on} to {e.ends_on}</span></span>
              {e.ends_on < today ? <Badge>Ended</Badge> : e.published ? <Badge tone="green">Live</Badge> : <Badge tone="red">Hidden</Badge>}
            </summary>
            <div className="border-t border-hairline p-4">
              <form action={saveEvent} className="grid gap-4"><EventFields e={e} /><div><button className="btn btn-primary">Save</button></div></form>
              <form action={deleteEvent} className="mt-3"><input type="hidden" name="id" value={e.id} /><button className="text-xs text-danger underline">Delete</button></form>
            </div>
          </details>
        ))}
      </div>
    </>
  );
}
