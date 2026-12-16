import Image from "next/image";
import { Card, Notice, PageTitle } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin";
import { IG_REDIRECT, instagramConfigured } from "@/lib/instagram";
import { serviceClient } from "@/lib/supabase/service";
import type { InstagramPost } from "@/lib/types";
import { disconnect, syncNow } from "./actions";

export default async function InstagramAdmin({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  await requireAdmin();
  const db = serviceClient();
  const [{ data: auth }, { data: posts }] = db
    ? await Promise.all([
        db.from("instagram_auth").select("username,expires_at,updated_at").eq("id", 1).maybeSingle(),
        db.from("instagram_posts").select("*").order("timestamp", { ascending: false }).limit(12),
      ])
    : [{ data: null }, { data: [] }];
  return (
    <>
      <PageTitle title="Instagram" sub="Your latest posts appear on the home and About pages, refreshed automatically every day." />
      <Notice sp={sp} />
      <div className="grid max-w-4xl gap-6">
        <Card title="Connection">
          {!instagramConfigured ? (
            <div className="space-y-2 text-sm text-muted">
              <p>Instagram app keys aren&apos;t set yet. Your developer needs to add <code>INSTAGRAM_APP_ID</code> and <code>INSTAGRAM_APP_SECRET</code> (see README).</p>
              <p>Redirect URL to register with Meta: <code className="break-all">{IG_REDIRECT}</code></p>
            </div>
          ) : auth ? (
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm">
                Connected as <strong>@{auth.username}</strong>. Access renews automatically (current key valid until {new Date(auth.expires_at).toLocaleDateString("en-IN")}).
              </p>
              <div className="flex gap-2">
                <form action={syncNow}><button className="btn btn-primary">Sync now</button></form>
                <form action={disconnect}><button className="btn btn-outline">Disconnect</button></form>
              </div>
            </div>
          ) : (
            <div className="space-y-4 text-sm">
              <p>Your Instagram account needs to be a <strong>Business</strong> or <strong>Creator</strong> account (Instagram app → Settings → Account type). Then click below and log in to Instagram once.</p>
              <a href="/api/instagram/connect" className="btn btn-primary">Connect Instagram</a>
            </div>
          )}
        </Card>
        {(posts as InstagramPost[] | null)?.length ? (
          <Card title="Currently shown on the website">
            <ul className="grid grid-cols-3 gap-2 sm:grid-cols-6">
              {(posts as InstagramPost[]).map((p) => (
                <li key={p.id} className="relative aspect-square bg-sand">
                  <Image src={p.thumbnail_url ?? p.media_url} alt="" fill sizes="120px" className="object-cover" unoptimized />
                </li>
              ))}
            </ul>
          </Card>
        ) : null}
      </div>
    </>
  );
}
