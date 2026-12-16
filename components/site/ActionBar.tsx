"use client";

import Link from "next/link";
import { track } from "@/lib/track";
import { Phone, WhatsApp } from "./icons";

/** Phones: sticky Call / WhatsApp / Enquire bar. Desktop: discreet floating WhatsApp button. */
export function ActionBar({ telHref, waHref }: { telHref: string; waHref: string }) {
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-hairline bg-parchment-glow/95 backdrop-blur pb-safe md:hidden">
        <div className="grid grid-cols-3 divide-x divide-hairline">
          <a href={telHref} onClick={() => track("Contact", { method: "call" })} className="flex h-14 items-center justify-center gap-2 text-sm font-semibold">
            <Phone className="text-oxblood" /> Call
          </a>
          <a href={waHref} target="_blank" rel="noopener" onClick={() => track("Contact", { method: "whatsapp" })} className="flex h-14 items-center justify-center gap-2 text-sm font-semibold">
            <WhatsApp className="text-forest" /> WhatsApp
          </a>
          <Link href="/contact#enquire" className="flex h-14 items-center justify-center bg-oxblood text-sm font-semibold uppercase tracking-[0.1em] text-parchment">
            Enquire
          </Link>
        </div>
      </div>
      <a
        href={waHref}
        target="_blank"
        rel="noopener"
        onClick={() => track("Contact", { method: "whatsapp" })}
        aria-label="Message us on WhatsApp"
        className="fixed bottom-6 right-6 z-30 hidden size-14 items-center justify-center rounded-full bg-oxblood text-parchment shadow-lg shadow-oxblood/30 ring-1 ring-brass/40 transition-transform hover:scale-105 md:flex"
      >
        <WhatsApp width={24} height={24} />
      </a>
    </>
  );
}
