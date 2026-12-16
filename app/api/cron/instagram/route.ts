import { NextResponse, type NextRequest } from "next/server";
import { syncInstagram } from "@/lib/instagram";

/** Called by Vercel Cron (see vercel.json). Vercel sends `Authorization: Bearer $CRON_SECRET`. */
export async function GET(req: NextRequest) {
  if (!process.env.CRON_SECRET || req.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  try {
    return NextResponse.json(await syncInstagram());
  } catch (e) {
    console.error("[instagram cron]", e);
    return NextResponse.json({ ok: false, error: String(e) }, { status: 500 });
  }
}
