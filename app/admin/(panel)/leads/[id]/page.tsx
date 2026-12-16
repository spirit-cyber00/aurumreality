import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, F, Notice, PageTitle } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin";
import { INTENT_LABEL } from "@/lib/leads";
import { LEAD_STATUSES, type Lead } from "@/lib/types";
import { deleteLead, updateLead } from "../actions";

type P = { params: Promise<{ id: string }>; searchParams: Promise<Record<string, string | undefined>> };

export default async function LeadDetail({ params, searchParams }: P) {
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("leads").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  const l = data as Lead;
  const first = l.name.split(" ")[0];
  const wa = `https://wa.me/${l.phone.replace(/\D/g, "")}?text=${encodeURIComponent(`Hi ${first}, this is Shashi from Aurum Reality. Thank you for your enquiry.`)}`;
  const rows: [string, string | null][] = [
    ["Type", INTENT_LABEL[l.intent]],
    ["Property", l.listing_slug],
    ["Property type", l.property_type],
    ["Area", l.area],
    ["Budget", l.budget],
    ["Timeline", l.timeline],
    ["Lives in", l.country],
    ["Prefers", [l.preferred_contact, l.preferred_time].filter(Boolean).join(", ") || null],
    ["Message", l.message],
    ["Source", [l.utm_source, l.utm_medium, l.utm_campaign].filter(Boolean).join(" / ") || null],
    ["Referrer", l.referrer],
    ["Landing page", l.landing_page],
    ["Received", new Date(l.created_at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "full", timeStyle: "short" })],
  ];
  return (
    <>
      <Link href="/admin/leads" className="text-sm text-muted hover:text-oxblood">← All leads</Link>
      <PageTitle title={l.name} sub={INTENT_LABEL[l.intent]} />
      <Notice sp={sp} />
      <div className="grid gap-6 lg:grid-cols-3">
        <Card title="Details" className="lg:col-span-2">
          <dl className="divide-y divide-hairline text-sm">
            {rows.filter((r): r is [string, string] => Boolean(r[1])).map(([k, v]) => (
              <div key={k} className="grid gap-1 py-2.5 sm:grid-cols-3">
                <dt className="text-muted">{k}</dt>
                <dd className="whitespace-pre-wrap sm:col-span-2">{k === "Property" ? <Link href={`/properties/${v}`} target="_blank" className="text-oxblood underline">{v}</Link> : v}</dd>
              </div>
            ))}
          </dl>
        </Card>
        <div className="grid content-start gap-6">
          <Card title="Contact">
            <div className="grid gap-2">
              <a href={wa} target="_blank" rel="noopener" className="btn btn-primary">WhatsApp {first}</a>
              <a href={`tel:${l.phone}`} className="btn btn-outline">Call {l.phone}</a>
              {l.email && <a href={`mailto:${l.email}`} className="btn btn-outline">Email</a>}
            </div>
          </Card>
          <Card title="Follow-up">
            <form action={updateLead} className="grid gap-4">
              <input type="hidden" name="id" value={l.id} />
              <F label="Status">
                <select name="status" defaultValue={l.status} className="field">
                  {LEAD_STATUSES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </F>
              <F label="Private notes"><textarea name="notes" rows={5} defaultValue={l.notes ?? ""} className="field" /></F>
              <button className="btn btn-primary">Save</button>
            </form>
            <form action={deleteLead} className="mt-4">
              <input type="hidden" name="id" value={l.id} />
              <button className="text-xs text-danger underline">Delete this lead permanently</button>
            </form>
          </Card>
        </div>
      </div>
    </>
  );
}
