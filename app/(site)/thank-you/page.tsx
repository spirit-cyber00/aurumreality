import Link from "next/link";
import { ArrowRight, Check, Instagram, WhatsApp } from "@/components/site/icons";
import { ListingCard } from "@/components/site/ListingCard";
import { TrackLead } from "@/components/site/TrackLead";
import { getListings, getSettings } from "@/lib/data";
import { defaultWhatsappText, instagramUrl, whatsappHref } from "@/lib/format";
import { pageMeta } from "@/lib/seo";
import { isAvailable } from "@/lib/types";

export const metadata = pageMeta({ title: "Thank you", description: "We've received your enquiry.", path: "/thank-you", noindex: true });

type SP = Promise<Record<string, string | undefined>>;

export default async function ThankYou({ searchParams }: { searchParams: SP }) {
  const { intent = "buy", property } = await searchParams;
  const [s, listings] = await Promise.all([getSettings(), getListings()]);
  const picks = listings.filter((l) => isAvailable(l.status) && l.slug !== property).slice(0, 3);
  const selling = intent === "sell";
  const steps = selling
    ? ["We review your property details", `${s.founder_name} calls you to arrange a visit and valuation`, "You receive a written price recommendation"]
    : ["We review your brief", `${s.founder_name} contacts you ${s.response_time}`, "You receive a tailored shortlist, including off-market options"];

  return (
    <>
      <TrackLead intent={intent} />
      <section className="py-16 lg:py-24">
        <div className="container-x max-w-3xl">
          <span className="flex size-14 items-center justify-center bg-oxblood text-parchment"><Check width={26} height={26} /></span>
          <p className="eyebrow mt-8">Enquiry received</p>
          <h1 className="display-lg mt-4">Thank you. We&apos;ll be in touch shortly.</h1>
          <p className="mt-5 text-lg text-muted">A confirmation is on its way to your inbox. Here&apos;s what happens next:</p>
          <ol className="mt-8 divide-y divide-hairline border-y border-hairline">
            {steps.map((t, i) => (
              <li key={t} className="flex items-baseline gap-5 py-4"><span className="eyebrow w-7 shrink-0 tabular-nums">{String(i + 1).padStart(2, "0")}</span><span>{t}</span></li>
            ))}
          </ol>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href={whatsappHref(s, defaultWhatsappText(s))} target="_blank" rel="noopener" className="btn btn-primary"><WhatsApp /> Can&apos;t wait? WhatsApp us</a>
            <a href={instagramUrl(s.instagram_handle)} target="_blank" rel="noopener" className="btn btn-outline"><Instagram /> Follow @{s.instagram_handle}</a>
          </div>
        </div>
      </section>
      {!selling && picks.length > 0 && (
        <section className="border-t border-hairline py-16">
          <div className="container-x">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="display-md">While you wait</h2>
              <Link href="/properties" className="btn btn-outline self-start">All properties <ArrowRight /></Link>
            </div>
            <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {picks.map((l) => <ListingCard key={l.slug} l={l} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
