"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Area } from "@/lib/types";
import { ArrowRight } from "./icons";

/**
 * Areas list. Desktop: an editorial index where the hovered area's photo follows the cursor
 * (one transform per animation frame, nothing else). Mobile/tablet: image cards.
 */
export function AreaIndex({ areas }: { areas: Area[] }) {
  const listRef = useRef<HTMLDivElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);

  useEffect(() => {
    const list = listRef.current;
    const el = floatRef.current;
    if (!list || !el) return;
    let x = 0,
      y = 0,
      tx = 0,
      ty = 0,
      raf = 0;
    const tick = () => {
      // Ease towards the pointer; stop the loop once it has settled.
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf =
        Math.abs(tx - x) + Math.abs(ty - y) > 0.5
          ? requestAnimationFrame(tick)
          : 0;
    };
    const onMove = (e: PointerEvent) => {
      const r = list.getBoundingClientRect();
      tx = e.clientX - r.left;
      ty = e.clientY - r.top;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onEnter = (e: PointerEvent) => {
      const r = list.getBoundingClientRect();
      x = tx = e.clientX - r.left;
      y = ty = e.clientY - r.top;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    list.addEventListener("pointermove", onMove);
    list.addEventListener("pointerenter", onEnter);
    return () => {
      list.removeEventListener("pointermove", onMove);
      list.removeEventListener("pointerenter", onEnter);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      {/* Desktop index */}
      <div
        ref={listRef}
        className="relative mt-14 hidden lg:block"
        onPointerLeave={() => setHovered(null)}
      >
        <ul className="border-t border-hairline">
          {areas.map((a, i) => (
            <li
              key={a.slug}
              onPointerEnter={() => setHovered(i)}
              className="border-b border-hairline"
            >
              <Link
                href={`/areas/${a.slug}`}
                className={`group grid grid-cols-12 items-baseline gap-6 py-7 transition-colors ${hovered !== null && hovered !== i ? "text-ink/35" : ""}`}
              >
                <span className="col-span-1 text-xs font-semibold tracking-[0.2em] text-brass-text">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="col-span-5 font-display text-5xl font-medium leading-none tracking-[-0.01em] transition-colors group-hover:text-oxblood">
                  {a.name}
                </span>
                <span className="col-span-5 text-[0.9375rem] leading-relaxed text-muted">
                  {a.tagline}
                </span>
                <span className="col-span-1 flex justify-end">
                  <ArrowRight className="text-brass-text transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div
          ref={floatRef}
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 z-10 will-change-transform"
        >
          <div
            className={`relative -ml-36 -mt-48 h-64 w-72 overflow-hidden bg-oxblood shadow-2xl shadow-oxblood-deep/30 transition-opacity duration-200 ${
              hovered === null ? "opacity-0" : "opacity-100"
            }`}
          >
            {areas.map((a, i) =>
              a.image_url ? (
                <Image
                  key={a.slug}
                  src={a.image_url}
                  alt=""
                  fill
                  sizes="288px"
                  className={`object-cover transition-opacity duration-200 ${hovered === i ? "opacity-100" : "opacity-0"}`}
                />
              ) : null,
            )}
          </div>
        </div>
      </div>

      {/* Mobile and tablet cards */}
      <ul className="mt-12 grid grid-cols-2 gap-2 sm:gap-3 lg:hidden">
        {areas.map((a, i) => (
          <li key={a.slug}>
            <Link
              href={`/areas/${a.slug}`}
              className="group relative block aspect-[4/5] overflow-hidden bg-oxblood sm:aspect-[4/3]"
            >
              {a.image_url && (
                <Image
                  src={a.image_url}
                  alt=""
                  fill
                  sizes="50vw"
                  className="object-cover opacity-65"
                />
              )}
              <span className="absolute inset-0 bg-gradient-to-t from-oxblood-deep/90 via-oxblood-deep/20 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 p-4 text-parchment sm:p-5">
                <span className="block text-[0.6875rem] font-semibold tracking-[0.2em] text-brass">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="mt-1 block font-display text-2xl font-medium leading-tight sm:text-3xl">
                  {a.name}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
