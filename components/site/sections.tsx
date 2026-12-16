import Image from "next/image";
import Link from "next/link";
import { getTestimonials } from "@/lib/data";
import type { SiteSettings } from "@/lib/types";
import { ArrowRight } from "./icons";

export function Founder({ s, showLink = true }: { s: SiteSettings; showLink?: boolean }) {
  const initial = s.founder_name.trim().charAt(0) || "A";
  return (
    <section aria-labelledby="founder-title" className="border-t border-hairline py-16 lg:py-24">
      <div className="container-x grid items-center gap-10 md:grid-cols-12 lg:gap-16">
        <div className="md:col-span-5">
          <div className="relative aspect-[4/5] max-w-md overflow-hidden bg-oxblood">
            {s.founder_photo_url ? (
              <Image src={s.founder_photo_url} alt={`${s.founder_name}, ${s.founder_title}, Aurum Reality`} fill sizes="(min-width:768px) 40vw, 100vw" className="object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center text-brass">
                <span className="font-display text-8xl font-medium">{initial}</span>
              </div>
            )}
          </div>
        </div>
        <div className="md:col-span-7">
          <p className="eyebrow">Who you&apos;ll work with</p>
          <h2 id="founder-title" className="mt-4 display-md">{s.founder_name}</h2>
          <p className="mt-1 text-muted">{s.founder_title}, {s.brand_name}</p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed">{s.founder_bio}</p>
          {s.rera_agent_number && <p className="mt-4 text-sm text-muted">TS-RERA agent registration: {s.rera_agent_number}</p>}
          {showLink && (
            <Link href="/about" className="btn btn-outline mt-8">About Aurum Reality <ArrowRight /></Link>
          )}
        </div>
      </div>
    </section>
  );
}

export async function Testimonials() {
  const items = await getTestimonials();
  if (items.length === 0) return null;
  return (
    <section aria-labelledby="testimonials-title" className="on-dark bg-oxblood py-16 text-parchment lg:py-24">
      <div className="container-x">
        <p className="eyebrow">Clients</p>
        <h2 id="testimonials-title" className="mt-4 display-md">In their words.</h2>
        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((t) => (
            <li key={t.id} className="flex flex-col border border-parchment/15 p-7">
              <span aria-hidden className="text-4xl leading-none text-brass">“</span>
              <blockquote className="mt-2 flex-1 leading-relaxed text-parchment/90">{t.quote}</blockquote>
              <p className="mt-6 text-sm font-medium">{t.name}</p>
              {t.location && <p className="text-xs text-parchment/60">{t.location}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
