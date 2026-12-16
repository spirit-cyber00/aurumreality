import { NextResponse, type NextRequest } from "next/server";
import { requireAdmin } from "@/lib/admin";

const COLS = ["created_at", "status", "intent", "name", "phone", "email", "listing_slug", "property_type", "area", "budget", "timeline", "country", "preferred_contact", "preferred_time", "message", "utm_source", "utm_medium", "utm_campaign", "referrer", "landing_page", "notes"];

export async function GET(req: NextRequest) {
  const { supabase } = await requireAdmin();
  const sp = req.nextUrl.searchParams;
  let q = supabase.from("leads").select(COLS.join(",")).order("created_at", { ascending: false }).limit(5000);
  if (sp.get("status")) q = q.eq("status", sp.get("status")!);
  if (sp.get("intent")) q = q.eq("intent", sp.get("intent")!);
  const { data } = await q;
  const cell = (v: unknown) => {
    const s = v == null ? "" : String(v);
    const safe = /^[=+\-@]/.test(s) ? `'${s}` : s; // avoid spreadsheet formula injection
    return `"${safe.replace(/"/g, '""')}"`;
  };
  const csv = [COLS.join(","), ...((data as unknown as Record<string, unknown>[]) ?? []).map((r) => COLS.map((c) => cell(r[c])).join(","))].join("\n");
  return new NextResponse(csv, {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="aurum-leads-${new Date().toISOString().slice(0, 10)}.csv"` },
  });
}
