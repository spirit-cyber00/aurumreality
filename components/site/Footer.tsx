import Image from "next/image";
import Link from "next/link";
import { fullAddress, instagramUrl, telHref, whatsappHref, defaultWhatsappText } from "@/lib/format";
import type { Area, SiteSettings } from "@/lib/types";
import { Instagram, Mail, Phone, Pin, WhatsApp } from "./icons";

export function Footer({ s, areas }: { s: SiteSettings; areas: Area[] }) {
  return (
    <footer className="on-dark grain overflow-hidden bg-oxblood text-parchment">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <Image src="/brand/logo-light.svg" alt="Aurum Reality" width={170} height={48} className="h-11 w-auto" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-parchment/75">
            Buyer and seller representation for luxury villas, HMDA plots, apartments and commercial property in
            Hyderabad, Bangalore and Chennai. For local and NRI clients.
          </p>
          {s.rera_agent_number && (
            <p className="mt-4 text-xs text-parchment/60">TS-RERA agent registration: {s.rera_agent_number}</p>
          )}
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <p className="eyebrow">Explore</p>
          <ul className="mt-5 space-y-3 text-sm">
            {[
              ["/properties", "Properties"],
              ["/buy", "Buy with Aurum"],
              ["/sell", "Sell with Aurum"],
              ["/nri", "NRI services"],
              ["/about", "About"],
              ["/contact", "Contact"],
            ].map(([h, l]) => (
              <li key={h}><Link href={h} className="text-parchment/80 hover:text-brass">{l}</Link></li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-2">
          <p className="eyebrow">Areas</p>
          <ul className="mt-5 space-y-3 text-sm">
            {areas.map((a) => (
              <li key={a.slug}><Link href={`/areas/${a.slug}`} className="text-parchment/80 hover:text-brass">{a.name}</Link></li>
            ))}
          </ul>
        </div>

        <address className="not-italic lg:col-span-4">
          <p className="eyebrow">Contact</p>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3"><Pin className="mt-0.5 shrink-0 text-brass" /><span className="text-parchment/80">{fullAddress(s)}</span></li>
            <li><a href={telHref(s.phone)} className="flex gap-3 text-parchment/80 hover:text-brass"><Phone className="shrink-0 text-brass" />{s.phone}</a></li>
            <li><a href={whatsappHref(s, defaultWhatsappText(s))} target="_blank" rel="noopener" className="flex gap-3 text-parchment/80 hover:text-brass"><WhatsApp className="shrink-0 text-brass" />WhatsApp {s.founder_name}</a></li>
            <li><a href={`mailto:${s.email}`} className="flex gap-3 text-parchment/80 hover:text-brass"><Mail className="shrink-0 text-brass" />{s.email}</a></li>
            <li><a href={instagramUrl(s.instagram_handle)} target="_blank" rel="noopener" className="flex gap-3 text-parchment/80 hover:text-brass"><Instagram className="shrink-0 text-brass" />@{s.instagram_handle}</a></li>
          </ul>
        </address>
      </div>
      <div className="border-t border-parchment/15">
        <div className="container-x flex flex-col gap-3 py-6 pb-24 text-xs text-parchment/60 sm:flex-row sm:items-center sm:justify-between md:pb-6">
          <p>© {new Date().getFullYear()} {s.legal_name}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-brass">Privacy</Link>
            <Link href="/terms" className="hover:text-brass">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
