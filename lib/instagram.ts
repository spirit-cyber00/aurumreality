import "server-only";
import { revalidatePath, revalidateTag } from "next/cache";
import { SITE_URL } from "./env";
import { serviceClient } from "./supabase/service";

/**
 * Instagram API with Instagram Login (works for Business and Creator accounts).
 * Docs: developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login
 */
const APP_ID = process.env.INSTAGRAM_APP_ID || "";
const APP_SECRET = process.env.INSTAGRAM_APP_SECRET || "";
export const IG_REDIRECT = `${SITE_URL}/api/instagram/callback`;
export const instagramConfigured = Boolean(APP_ID && APP_SECRET);

export function authorizeUrl(state: string) {
  const u = new URL("https://www.instagram.com/oauth/authorize");
  u.searchParams.set("client_id", APP_ID);
  u.searchParams.set("redirect_uri", IG_REDIRECT);
  u.searchParams.set("response_type", "code");
  u.searchParams.set("scope", "instagram_business_basic");
  u.searchParams.set("state", state);
  return u.toString();
}

async function json<T>(res: Response): Promise<T> {
  const body = await res.json();
  if (!res.ok) throw new Error(`Instagram API ${res.status}: ${JSON.stringify(body).slice(0, 300)}`);
  return body as T;
}

/** OAuth code → long-lived (60 day) token, stored server-side. */
export async function connectWithCode(code: string) {
  const short = await json<{ access_token: string; user_id: number | string }>(
    await fetch("https://api.instagram.com/oauth/access_token", {
      method: "POST",
      body: new URLSearchParams({ client_id: APP_ID, client_secret: APP_SECRET, grant_type: "authorization_code", redirect_uri: IG_REDIRECT, code }),
    }),
  );
  const long = await json<{ access_token: string; expires_in: number }>(
    await fetch(`https://graph.instagram.com/access_token?grant_type=ig_exchange_token&client_secret=${APP_SECRET}&access_token=${short.access_token}`),
  );
  const me = await json<{ user_id?: string; id: string; username: string }>(
    await fetch(`https://graph.instagram.com/me?fields=user_id,username&access_token=${long.access_token}`),
  );
  const db = serviceClient();
  if (!db) throw new Error("Supabase service role key missing");
  const { error } = await db.from("instagram_auth").upsert({
    id: 1,
    ig_user_id: String(me.user_id ?? me.id ?? short.user_id),
    username: me.username,
    access_token: long.access_token,
    expires_at: new Date(Date.now() + long.expires_in * 1000).toISOString(),
    updated_at: new Date().toISOString(),
  });
  if (error) throw error;
  return me.username;
}

type Media = { id: string; caption?: string; media_type: string; media_url?: string; thumbnail_url?: string; permalink: string; timestamp: string };

/** Refresh the token if it's within 10 days of expiry, then pull the latest posts into the cache table. */
export async function syncInstagram() {
  const db = serviceClient();
  if (!db) return { ok: false, reason: "no-db" };
  const { data: auth } = await db.from("instagram_auth").select("*").eq("id", 1).maybeSingle();
  if (!auth) return { ok: false, reason: "not-connected" };

  let token = auth.access_token as string;
  if (new Date(auth.expires_at).getTime() - Date.now() < 10 * 864e5) {
    const r = await json<{ access_token: string; expires_in: number }>(
      await fetch(`https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=${token}`),
    );
    token = r.access_token;
    await db.from("instagram_auth").update({ access_token: token, expires_at: new Date(Date.now() + r.expires_in * 1000).toISOString(), updated_at: new Date().toISOString() }).eq("id", 1);
  }

  const media = await json<{ data: Media[] }>(
    await fetch(`https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink,timestamp&limit=12&access_token=${token}`),
  );
  const rows = media.data
    .filter((m) => m.media_url || m.thumbnail_url)
    .map((m) => ({
      id: m.id,
      media_type: m.media_type,
      media_url: m.media_url ?? m.thumbnail_url!,
      thumbnail_url: m.thumbnail_url ?? null,
      permalink: m.permalink,
      caption: m.caption ?? null,
      timestamp: m.timestamp,
      synced_at: new Date().toISOString(),
    }));
  if (rows.length) {
    const { error } = await db.from("instagram_posts").upsert(rows);
    if (error) throw error;
    // Keep only what Instagram currently returns (deleted posts disappear too).
    await db.from("instagram_posts").delete().not("id", "in", `(${rows.map((r) => `"${r.id}"`).join(",")})`);
  }
  revalidateTag("instagram");
  revalidatePath("/", "layout");
  return { ok: true, count: rows.length };
}

export async function disconnectInstagram() {
  const db = serviceClient();
  if (!db) return;
  await db.from("instagram_auth").delete().eq("id", 1);
  await db.from("instagram_posts").delete().neq("id", "");
  revalidateTag("instagram");
  revalidatePath("/", "layout");
}
