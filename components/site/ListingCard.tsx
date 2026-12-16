import Image from "next/image";
import Link from "next/link";
import { formatSize, listingUrl, priceLabel } from "@/lib/format";
import { isAvailable, STATUS_LABEL, type Listing } from "@/lib/types";
import { ArrowRight } from "./icons";
import { NoPhoto } from "./NoPhoto";

export function ListingCard({ l, priority = false }: { l: Listing; priority?: boolean }) {
  const img = l.images[0];
  const facts = [l.bhk ? `${l.bhk} BHK` : null, l.size_value ? formatSize(l) : null, l.facing ? `${l.facing} facing` : null, l.possession].filter(
    (f): f is string => Boolean(f),
  ).slice(0, 3);
  return (
    <article className="group relative flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden bg-sand">
        {!img && <NoPhoto title={l.title} className="absolute inset-0" />}
        {img && (
          <Image
            src={img.url}
            alt={img.alt || l.title}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]"
          />
        )}
        <span
          className={`absolute left-3 top-3 border px-2.5 py-1 text-[0.625rem] font-semibold uppercase tracking-[0.18em] backdrop-blur ${
            isAvailable(l.status)
              ? "border-parchment/50 bg-parchment/85 text-ink"
              : l.status === "under_offer"
                ? "border-brass bg-oxblood-deep/85 text-brass-soft"
                : "border-ink bg-ink/85 text-parchment"
          }`}
        >
          {STATUS_LABEL[l.status]}
        </span>
        {facts.length > 0 && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden translate-y-2 bg-gradient-to-t from-oxblood-deep/90 to-transparent px-4 pb-4 pt-16 text-parchment opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 [@media(hover:hover)]:block">
            <ul className="flex flex-wrap gap-x-5 gap-y-1 text-xs font-medium uppercase tracking-[0.14em]">
              {facts.map((f) => <li key={f}>{f}</li>)}
            </ul>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col border-b border-hairline pb-5 pt-4">
        <p className="eyebrow">{l.area_name} · {l.property_type}</p>
        <h3 className="mt-2 font-display text-2xl font-medium leading-tight">
          <Link href={listingUrl(l.slug)} className="after:absolute after:inset-0">
            {l.title}
          </Link>
        </h3>
        <div className="mt-auto flex items-center justify-between gap-4 pt-4 text-sm">
          <span className="text-muted">{formatSize(l)}</span>
          <span className="font-medium text-oxblood">{priceLabel(l)}</span>
        </div>
      </div>
      <span className="pointer-events-none mt-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-ink transition-colors group-hover:text-oxblood">
        View details <ArrowRight width={14} height={14} />
      </span>
    </article>
  );
}
