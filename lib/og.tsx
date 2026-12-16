import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

async function asDataUrl(rel: string, type: string) {
  const buf = await readFile(path.join(process.cwd(), "public", rel));
  return `data:${type};base64,${buf.toString("base64")}`;
}

/** Branded social card: oxblood, brass and parchment, optional photo on the right. */
export async function brandedOg({ eyebrow, title, sub, photo }: { eyebrow: string; title: string; sub?: string; photo?: string }) {
  const logo = await asDataUrl("brand/logo-light.svg", "image/svg+xml");
  const img = photo && photo.startsWith("/") ? await asDataUrl(photo, "image/jpeg").catch(() => null) : (photo ?? null);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#6F0111", color: "#F4EDDD", fontFamily: "sans-serif" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 64 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} width={220} height={62} alt="" />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 22, letterSpacing: 6, textTransform: "uppercase", color: "#C9A46A" }}>{eyebrow}</div>
            <div style={{ marginTop: 18, fontSize: img ? 54 : 66, lineHeight: 1.1, maxWidth: img ? 560 : 1000 }}>{title}</div>
            {sub && <div style={{ marginTop: 18, fontSize: 26, color: "rgba(244,237,221,.75)" }}>{sub}</div>}
          </div>
          <div style={{ height: 2, width: 120, background: "#C9A46A" }} />
        </div>
        {img && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={img} alt="" width={460} height={630} style={{ objectFit: "cover", width: 460, height: 630 }} />
        )}
      </div>
    ),
    ogSize,
  );
}
