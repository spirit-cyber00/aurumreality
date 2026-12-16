import Link from "next/link";
import { LeadForm } from "@/components/lead/LeadForm";
import { getAreas, getSettings } from "@/lib/data";
import { TURNSTILE_SITE_KEY } from "@/lib/env";
import { defaultWhatsappText, inPlace, telHref, whatsappHref } from "@/lib/format";
import { PROPERTY_TYPES } from "@/lib/types";
import { Clock, Mail, Phone, WhatsApp } from "./icons";

type Props = {
  intent?: "buy" | "sell" | "nri" | "advisory";
  area?: string;
  listing?: { slug: string; title: string; area_name: string };
  title?: string;
  intro?: string;
  id?: string;
};

/** Enquiry section: multi-step form beside direct contact options. */
export async function Enquiry({ intent, area, listing, title = "Tell us what you're looking for.", intro, id = "enquire" }: Props) {
  const [s, areas] = await Promise.all([getSettings(), getAreas()]);
  const waText = listing
    ? `Hi ${s.founder_name}, I'm interested in ${listing.title} ${inPlace(listing.area_name)}. Could you share more details?`
    : defaultWhatsappText(s);
  return (
    <section aria-labelledby={`${id}-title`} className="border-t border-hairline py-16 lg:py-24">
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="eyebrow">Speak to us</p>
          <h2 id={`${id}-title`} className="mt-4 display-md">{title}</h2>
          <p className="mt-5 leading-relaxed text-muted">
            {intro ?? `${s.founder_name} personally reviews every enquiry and replies ${s.response_time}. Prefer to talk now? Choose whatever suits you.`}
          </p>
          <ul className="mt-8 grid gap-3">
            <li>
              <a href={whatsappHref(s, waText)} target="_blank" rel="noopener" className="flex items-center gap-4 border border-hairline bg-parchment-glow p-4 transition-colors hover:border-oxblood">
                <span className="flex size-10 items-center justify-center bg-forest text-parchment"><WhatsApp /></span>
                <span><span className="block font-medium">WhatsApp {s.founder_name}</span><span className="text-sm text-muted">Fastest reply, also for NRIs</span></span>
              </a>
            </li>
            <li>
              <a href={telHref(s.phone)} className="flex items-center gap-4 border border-hairline bg-parchment-glow p-4 transition-colors hover:border-oxblood">
                <span className="flex size-10 items-center justify-center bg-oxblood text-parchment"><Phone /></span>
                <span><span className="block font-medium">{s.phone}</span><span className="text-sm text-muted">Call us directly</span></span>
              </a>
            </li>
            <li>
              <a href={`mailto:${s.email}`} className="flex items-center gap-4 border border-hairline bg-parchment-glow p-4 transition-colors hover:border-oxblood">
                <span className="flex size-10 items-center justify-center bg-brass text-oxblood-deep"><Mail /></span>
                <span><span className="block font-medium">{s.email}</span><span className="text-sm text-muted">For documents and detailed briefs</span></span>
              </a>
            </li>
          </ul>
          <p className="mt-6 flex items-center gap-2 text-sm text-muted"><Clock className="text-brass-text" /> {s.hours}</p>
          {!listing && <p className="mt-2 text-sm text-muted">Looking at a specific property? <Link href="/properties" className="text-oxblood underline underline-offset-2">Browse current listings</Link>.</p>}
        </div>
        <div className="lg:col-span-7">
          <LeadForm
            id={id}
            areas={areas.map((a) => a.name)}
            propertyTypes={[...PROPERTY_TYPES]}
            defaultIntent={intent}
            defaultArea={area}
            listing={listing ? { slug: listing.slug, title: `${listing.title}, ${listing.area_name}` } : undefined}
            turnstileSiteKey={TURNSTILE_SITE_KEY || undefined}
          />
        </div>
      </div>
    </section>
  );
}
