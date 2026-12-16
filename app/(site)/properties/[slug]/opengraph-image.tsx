import { getListing } from "@/lib/data";
import { formatSize, priceLabel } from "@/lib/format";
import { brandedOg, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Aurum Reality property listing";

export default async function OG({ params }: { params: Promise<{ slug: string }> }) {
  const l = await getListing((await params).slug);
  if (!l) return brandedOg({ eyebrow: "Aurum Reality", title: "Luxury property in Hyderabad, Bangalore and Chennai" });
  return brandedOg({
    eyebrow: `${l.area_name}, ${l.area_city}`,
    title: l.title,
    sub: `${formatSize(l)} · ${priceLabel(l)}`,
    photo: l.images[0]?.url,
  });
}
