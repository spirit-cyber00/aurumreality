"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { ListingImage } from "@/lib/types";
import { ArrowLeft, ArrowRight } from "./icons";
import { NoPhoto } from "./NoPhoto";

/** Swipeable on touch (scroll-snap), arrows + thumbnails on desktop. */
export function Gallery({ images, title }: { images: ListingImage[]; title: string }) {
  const [idx, setIdx] = useState(0);
  // Portrait photos (e.g. 9:16 renders) are shown whole over a blurred fill instead of cropped to a strip.
  const [tall, setTall] = useState<Record<number, boolean>>({});
  const track = useRef<HTMLDivElement>(null);

  if (images.length === 0) return <NoPhoto title={title} className="aspect-[16/10]" />;

  const goTo = (i: number) => {
    const n = (i + images.length) % images.length;
    setIdx(n);
    const el = track.current;
    if (el) el.scrollTo({ left: n * el.clientWidth, behavior: "smooth" });
  };

  return (
    <div>
      <div className="relative">
        <div
          ref={track}
          onScroll={(e) => {
            const el = e.currentTarget;
            const i = Math.round(el.scrollLeft / el.clientWidth);
            if (i !== idx) setIdx(i);
          }}
          className="flex aspect-[16/10] snap-x snap-mandatory overflow-x-auto bg-sand [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          aria-roledescription="carousel"
          aria-label={`${title} photos`}
        >
          {images.map((im, i) => (
            <div key={im.url + i} className="relative h-full w-full shrink-0 snap-center" aria-roledescription="slide" aria-label={`${i + 1} of ${images.length}`}>
              {tall[i] && (
                <Image src={im.url} alt="" aria-hidden fill sizes="200px" className="scale-110 object-cover blur-2xl brightness-75" />
              )}
              <Image
                src={im.url}
                alt={im.alt || title}
                fill
                priority={i === 0}
                sizes="(min-width:1024px) 66vw, 100vw"
                className={tall[i] ? "object-contain" : "object-cover"}
                onLoad={(e) => {
                  const { naturalWidth: w, naturalHeight: h } = e.currentTarget;
                  if (h > w && !tall[i]) setTall((t) => ({ ...t, [i]: true }));
                }}
              />
            </div>
          ))}
        </div>
        {images.length > 1 && (
          <>
            <button type="button" onClick={() => goTo(idx - 1)} aria-label="Previous photo" className="absolute left-3 top-1/2 hidden size-11 -translate-y-1/2 items-center justify-center bg-parchment/90 hover:bg-parchment md:flex"><ArrowLeft /></button>
            <button type="button" onClick={() => goTo(idx + 1)} aria-label="Next photo" className="absolute right-3 top-1/2 hidden size-11 -translate-y-1/2 items-center justify-center bg-parchment/90 hover:bg-parchment md:flex"><ArrowRight /></button>
            <span className="absolute bottom-3 right-3 bg-ink/70 px-2.5 py-1 text-xs text-parchment">{idx + 1} / {images.length}</span>
          </>
        )}
      </div>
      {images.length > 1 && (
        <div className="mt-3 hidden grid-cols-6 gap-2 md:grid">
          {images.map((im, i) => (
            <button key={im.url + i} type="button" onClick={() => goTo(i)} aria-label={`Show photo ${i + 1}`} className={`relative aspect-[4/3] overflow-hidden ${i === idx ? "ring-2 ring-oxblood ring-offset-2 ring-offset-parchment" : "opacity-70 hover:opacity-100"}`}>
              <Image src={im.url} alt="" fill sizes="120px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
