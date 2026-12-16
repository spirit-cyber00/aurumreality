import Link from "next/link";
import { Badge, Card, PageTitle } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin";
import { INTENT_LABEL } from "@/lib/leads";
import type { Lead } from "@/lib/types";

export default async function Dashboard() {
  const { supabase } = await requireAdmin();
  const weekAgo = new Date(Date.now() - 7 * 864e5).toISOString();
  const [newLeads, weekLeads, recent, listings, ig] = await Promise.all([
    supabase.from("leads").select("id", { count: "exact", head: true }).eq("status", "new"),
    supabase.from("leads").select("id", { count: "exact", head: true }).gte("created_at", weekAgo),
    supabase.from("leads").select("*").order("created_at", { ascending: false }).limit(6),
    supabase.from("listings").select("status,published"),
    supabase.from("instagram_auth").select("username,expires_at").maybeSingle(),
  ]);
  const ls = listings.data ?? [];
  const stat = (label: string, value: number | string, href: string) => (
    <Link href={href} className="border border-hairline bg-parchment-glow p-5 hover:border-oxblood">
      <p className="text-3xl font-medium text-oxblood">{value}</p>
      <p className="mt-1 text-sm text-muted">{label}</p>
    </Link>
  );
  return (
    <>
      <PageTitle title="Dashboard" sub="Everything on the website is edited from here." />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stat("New leads to follow up", newLeads.count ?? 0, "/admin/leads?status=new")}
        {stat("Leads in the last 7 days", weekLeads.count ?? 0, "/admin/leads")}
        {stat("Listings live", ls.filter((l) => l.published && l.status !== "sold").length, "/admin/listings")}
        {stat("Under offer", ls.filter((l) => l.status === "under_offer").length, "/admin/listings")}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card title="Latest leads" className="lg:col-span-2">
          {(recent.data as Lead[] | null)?.length ? (
            <ul className="divide-y divide-hairline">
              {(recent.data as Lead[]).map((l) => (
                <li key={l.id}>
                  <Link href={`/admin/leads/${l.id}`} className="flex items-center justify-between gap-4 py-3 hover:text-oxblood">
                    <span>
                      <span className="font-medium">{l.name}</span>
                      <span className="block text-xs text-muted">{INTENT_LABEL[l.intent]}{l.area ? ` · ${l.area}` : ""} · {new Date(l.created_at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" })}</span>
                    </span>
                    {l.status === "new" && <Badge tone="brass">New</Badge>}
                  </Link>
                </li>
              ))}
            </ul>
          ) : <p className="text-sm text-muted">No leads yet.</p>}
        </Card>
        <Card title="Quick actions">
          <div className="grid gap-2">
            <Link href="/admin/listings/new" className="btn btn-primary">Add a listing</Link>
            <Link href="/admin/settings" className="btn btn-outline">Edit business details</Link>
            <Link href="/admin/events" className="btn btn-outline">Add an event</Link>
          </div>
          <p className="mt-5 text-sm text-muted">
            Instagram: {ig.data ? <>connected as @{ig.data.username}</> : <Link href="/admin/instagram" className="text-oxblood underline">not connected</Link>}
          </p>
        </Card>
      </div>
    </>
  );
}
