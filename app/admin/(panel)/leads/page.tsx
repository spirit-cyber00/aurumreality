import Link from "next/link";
import { Badge, Notice, PageTitle } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin";
import { INTENT_LABEL } from "@/lib/leads";
import { LEAD_INTENTS, LEAD_STATUSES, type Lead } from "@/lib/types";

type SP = Promise<Record<string, string | undefined>>;
const PAGE = 50;

export default async function Leads({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const page = Math.max(1, Number(sp.page) || 1);
  let q = supabase.from("leads").select("*", { count: "exact" }).order("created_at", { ascending: false }).range((page - 1) * PAGE, page * PAGE - 1);
  if (sp.status) q = q.eq("status", sp.status);
  if (sp.intent) q = q.eq("intent", sp.intent);
  if (sp.q) q = q.or(`name.ilike.%${sp.q.replace(/[%,()]/g, "")}%,phone.ilike.%${sp.q.replace(/[%,()]/g, "")}%,email.ilike.%${sp.q.replace(/[%,()]/g, "")}%`);
  const { data, count } = await q;
  const leads = (data as Lead[]) ?? [];
  const exportQs = new URLSearchParams(Object.entries(sp).filter(([k, v]) => v && k !== "page") as [string, string][]);

  return (
    <>
      <PageTitle title="Leads" sub={`${count ?? 0} total`}>
        <a href={`/admin/leads-export?${exportQs}`} className="btn btn-outline">Export CSV</a>
      </PageTitle>
      <Notice sp={sp} />
      <form className="mb-6 grid gap-3 sm:grid-cols-4">
        <input name="q" defaultValue={sp.q} placeholder="Search name, phone, email" className="field sm:col-span-2" />
        <select name="status" defaultValue={sp.status ?? ""} className="field">
          <option value="">All statuses</option>
          {LEAD_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <div className="flex gap-2">
          <select name="intent" defaultValue={sp.intent ?? ""} className="field">
            <option value="">All types</option>
            {LEAD_INTENTS.map((s) => <option key={s} value={s}>{INTENT_LABEL[s]}</option>)}
          </select>
          <button className="btn btn-primary">Filter</button>
        </div>
      </form>

      <div className="overflow-x-auto border border-hairline bg-parchment-glow">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-hairline text-[0.6875rem] uppercase tracking-[0.14em] text-muted">
            <tr><th className="p-3">Received</th><th className="p-3">Name</th><th className="p-3">Type</th><th className="p-3">Interest</th><th className="p-3">Contact</th><th className="p-3">Status</th></tr>
          </thead>
          <tbody className="divide-y divide-hairline">
            {leads.map((l) => (
              <tr key={l.id} className="hover:bg-parchment">
                <td className="p-3 text-muted">{new Date(l.created_at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "short", timeStyle: "short" })}</td>
                <td className="p-3"><Link href={`/admin/leads/${l.id}`} className="font-medium text-oxblood hover:underline">{l.name}</Link>{l.country && <span className="block text-xs text-muted">{l.country}</span>}</td>
                <td className="p-3">{INTENT_LABEL[l.intent]}</td>
                <td className="p-3 text-muted">{[l.listing_slug, l.property_type, l.area, l.budget].filter(Boolean).join(" · ") || "-"}</td>
                <td className="p-3"><a href={`https://wa.me/${l.phone.replace(/\D/g, "")}`} target="_blank" rel="noopener" className="hover:text-oxblood">{l.phone}</a></td>
                <td className="p-3"><Badge tone={l.status === "new" ? "brass" : l.status === "closed" ? "green" : l.status === "lost" ? "red" : "default"}>{l.status}</Badge></td>
              </tr>
            ))}
            {leads.length === 0 && <tr><td colSpan={6} className="p-8 text-center text-muted">No leads match.</td></tr>}
          </tbody>
        </table>
      </div>
      {(count ?? 0) > PAGE && (
        <div className="mt-4 flex gap-2">
          {page > 1 && <Link className="btn btn-outline" href={`?${new URLSearchParams({ ...Object.fromEntries(exportQs), page: String(page - 1) })}`}>Previous</Link>}
          {page * PAGE < (count ?? 0) && <Link className="btn btn-outline" href={`?${new URLSearchParams({ ...Object.fromEntries(exportQs), page: String(page + 1) })}`}>Next</Link>}
        </div>
      )}
    </>
  );
}
