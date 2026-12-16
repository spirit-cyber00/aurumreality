import { cookies } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { connectWithCode, syncInstagram } from "@/lib/instagram";

export async function GET(req: NextRequest) {
  await requireAdmin();
  const store = await cookies();
  const expected = store.get("ig_state")?.value;
  store.delete("ig_state");
  const back = (q: string) => NextResponse.redirect(new URL(`/admin/instagram?${q}`, req.url));
  const sp = req.nextUrl.searchParams;
  if (sp.get("error")) return back(`error=${encodeURIComponent(sp.get("error_description") || "Instagram declined the connection")}`);
  if (!expected || sp.get("state") !== expected) return back("error=Connection%20expired.%20Please%20try%20again.");
  try {
    await connectWithCode(String(sp.get("code")));
    await syncInstagram();
    return back("saved=1");
  } catch (e) {
    console.error("[instagram connect]", e);
    return back(`error=${encodeURIComponent(e instanceof Error ? e.message : "Could not connect")}`);
  }
}
