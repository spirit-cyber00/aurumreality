"use client";

import Image from "next/image";
import { useState } from "react";
import { browserClient } from "@/lib/supabase/browser";

type Img = { url: string; alt: string };

/** Uploads photos straight to Supabase Storage; the ordered list is submitted with the form as JSON. */
export function ImageManager({ initial, folder, name = "images", single = false }: { initial: Img[]; folder: string; name?: string; single?: boolean }) {
  const [imgs, setImgs] = useState<Img[]>(initial);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function upload(files: FileList | null) {
    if (!files?.length) return;
    setBusy(true);
    setErr(null);
    const sb = browserClient();
    const added: Img[] = [];
    for (const f of Array.from(files)) {
      if (!f.type.startsWith("image/")) continue;
      if (f.size > 8 * 1024 * 1024) { setErr(`${f.name} is over 8 MB. Please resize it first.`); continue; }
      const ext = f.name.split(".").pop()?.toLowerCase() || "jpg";
      const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const { error } = await sb.storage.from("listing-images").upload(path, f, { cacheControl: "31536000", contentType: f.type });
      if (error) { setErr(error.message); continue; }
      added.push({ url: sb.storage.from("listing-images").getPublicUrl(path).data.publicUrl, alt: "" });
    }
    setImgs((cur) => (single ? added.slice(-1) : [...cur, ...added]));
    setBusy(false);
  }

  const move = (i: number, d: -1 | 1) =>
    setImgs((cur) => {
      const n = [...cur];
      const j = i + d;
      if (j < 0 || j >= n.length) return cur;
      [n[i], n[j]] = [n[j], n[i]];
      return n;
    });

  return (
    <div>
      <input type="hidden" name={name} value={single ? (imgs[0]?.url ?? "") : JSON.stringify(imgs)} />
      {imgs.length > 0 && (
        <ul className={`grid gap-3 ${single ? "max-w-xs" : "sm:grid-cols-2 xl:grid-cols-3"}`}>
          {imgs.map((im, i) => (
            <li key={im.url} className="border border-hairline bg-parchment p-2">
              <div className="relative aspect-[4/3] bg-sand">
                <Image src={im.url} alt={im.alt} fill sizes="300px" className="object-cover" unoptimized />
                {i === 0 && !single && <span className="absolute left-2 top-2 bg-oxblood px-2 py-0.5 text-[0.625rem] uppercase tracking-wider text-parchment">Cover</span>}
              </div>
              {!single && (
                <input
                  value={im.alt}
                  onChange={(e) => setImgs((cur) => cur.map((x, k) => (k === i ? { ...x, alt: e.target.value } : x)))}
                  placeholder="Describe the photo (helps Google)"
                  aria-label={`Description for photo ${i + 1}`}
                  className="field mt-2 min-h-0 py-1.5 text-sm"
                />
              )}
              <div className="mt-2 flex gap-1 text-xs">
                {!single && <button type="button" onClick={() => move(i, -1)} disabled={i === 0} className="border border-hairline px-2 py-1 disabled:opacity-30">← Move</button>}
                {!single && <button type="button" onClick={() => move(i, 1)} disabled={i === imgs.length - 1} className="border border-hairline px-2 py-1 disabled:opacity-30">Move →</button>}
                <button type="button" onClick={() => setImgs((cur) => cur.filter((_, k) => k !== i))} className="ml-auto px-2 py-1 text-danger">Remove</button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <label className={`mt-3 flex cursor-pointer items-center justify-center border border-dashed border-brass px-4 py-6 text-sm hover:bg-parchment ${busy ? "opacity-60" : ""}`}>
        <input type="file" accept="image/*" multiple={!single} className="sr-only" disabled={busy} onChange={(e) => { upload(e.target.files); e.target.value = ""; }} />
        {busy ? "Uploading…" : single ? "Upload a photo" : "Add photos (you can pick several)"}
      </label>
      {err && <p className="mt-2 text-sm text-danger">{err}</p>}
    </div>
  );
}
