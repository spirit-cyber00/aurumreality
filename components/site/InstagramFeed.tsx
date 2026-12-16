import Image from "next/image";
import { getInstagramPosts, getSettings } from "@/lib/data";
import { instagramUrl } from "@/lib/format";
import { Instagram } from "./icons";

/** Real posts synced from Instagram (see /api/cron/instagram). Hidden until the account is connected. */
export async function InstagramFeed() {
  const [posts, s] = await Promise.all([getInstagramPosts(), getSettings()]);
  if (posts.length === 0) return null;
  return (
    <section aria-labelledby="ig-title" className="border-t border-hairline py-16 lg:py-24">
      <div className="container-x">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">From Instagram</p>
            <h2 id="ig-title" className="mt-4 display-md">Latest from @{s.instagram_handle}</h2>
          </div>
          <a href={instagramUrl(s.instagram_handle)} target="_blank" rel="noopener" className="btn btn-outline self-start sm:self-auto">
            <Instagram /> Follow
          </a>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-4">
          {posts.slice(0, 8).map((p, i) => (
            <li key={p.id} className={i >= 4 ? "hidden md:block" : ""}>
              <a href={p.permalink} target="_blank" rel="noopener" className="group relative block aspect-square overflow-hidden bg-sand">
                <Image
                  src={p.media_type === "VIDEO" ? (p.thumbnail_url ?? p.media_url) : p.media_url}
                  alt={p.caption ? p.caption.slice(0, 120) : `Instagram post by @${s.instagram_handle}`}
                  fill
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  unoptimized
                />
                <span className="absolute inset-0 flex items-end bg-gradient-to-t from-oxblood-deep/70 via-transparent p-3 opacity-0 transition-opacity group-hover:opacity-100">
                  <span className="line-clamp-2 text-xs text-parchment">{p.caption}</span>
                </span>
                {p.media_type !== "IMAGE" && (
                  <span className="absolute right-2 top-2 bg-ink/60 px-1.5 py-0.5 text-[0.625rem] uppercase tracking-wider text-parchment">
                    {p.media_type === "VIDEO" ? "Reel" : "Album"}
                  </span>
                )}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
