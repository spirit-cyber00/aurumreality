import crypto from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { authorizeUrl, instagramConfigured } from "@/lib/instagram";

export async function GET(req: Request) {
  await requireAdmin();
  if (!instagramConfigured) return NextResponse.redirect(new URL("/admin/instagram?error=Instagram%20app%20keys%20are%20not%20set", req.url));
  const state = crypto.randomBytes(16).toString("hex");
  (await cookies()).set("ig_state", state, { httpOnly: true, secure: true, sameSite: "lax", maxAge: 600, path: "/" });
  return NextResponse.redirect(authorizeUrl(state));
}
