import Image from "next/image";
import Link from "next/link";
import { Enquiry } from "./Enquiry";
import { ArrowRight, Check } from "./icons";
import { ListingCard } from "./ListingCard";
import { Faqs, JsonLd, NumberedList } from "./ui";
import { getListings } from "@/lib/data";
import { breadcrumbLd, faqLd } from "@/lib/seo";
import { isAvailable, type Faq } from "@/lib/types";

export type ServiceContent = {
  path: string;
  crumb: string;
  intent: "buy" | "sell" | "nri";
  eyebrow: string;
  h1: string;
  lead: string;
  image: string;
  primaryCta: string;
  points: string[];
  stepsTitle: string;
  steps: { title: string; body: string }[];
  whyTitle: string;
  why: { title: string; body: string }[];
  showListings?: boolean;
  faqs: Faq[];
  enquiryTitle: string;
};

export async function ServicePage({ c }: { c: ServiceContent }) {
  const listings = c.showListings ? (await getListings()).filter((l) => isAvailable(l.status)).slice(0, 3) : [];
  const crumbs = [{ name: "Home", path: "/" }, { name: c.crumb, path: c.path }];
  return (
    <>
      <section className="under-header on-dark grain relative isolate overflow-hidden bg-oxblood text-parchment">
        <Image src={c.image} alt="" fill priority sizes="100vw" className="-z-10 object-cover opacity-45" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-oxblood via-oxblood/75 to-oxblood/40" />
        <div className="container-x pb-16 pt-14 lg:pb-24 lg:pt-24">
          <nav aria-label="Breadcrumb" className="text-xs text-parchment/70">
            <Link href="/" className="hover:text-brass">Home</Link> <span className="text-brass">/</span> <span aria-current="page">{c.crumb}</span>
          </nav>
          <p className="eyebrow mt-16">{c.eyebrow}</p>
          <h1 className="display-lg mt-5 max-w-4xl">{c.h1}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-parchment/80">{c.lead}</p>
          <div className="mt-9 flex flex-col gap-3 xs:flex-row">
            <Link href="#enquire" className="btn btn-brass">{c.primaryCta} <ArrowRight /></Link>
            {c.showListings && <Link href="/properties" className="btn btn-outline-light">View properties</Link>}
          </div>
          <ul className="mt-12 grid gap-3 border-t border-parchment/15 pt-6 text-sm text-parchment/80 sm:grid-cols-3">
            {c.points.map((p) => <li key={p} className="flex items-start gap-2"><Check className="mt-0.5 shrink-0 text-brass" /> {p}</li>)}
          </ul>
        </div>
      </section>

      <section aria-labelledby="steps" className="py-16 lg:py-24">
        <div className="container-x">
          <p className="eyebrow">How it works</p>
          <h2 id="steps" className="mt-4 max-w-2xl display-md">{c.stepsTitle}</h2>
          <div className="mt-12"><NumberedList items={c.steps} /></div>
        </div>
      </section>

      <section aria-labelledby="why" className="border-t border-hairline bg-parchment-glow py-16 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
          <h2 id="why" className="display-md lg:col-span-4">{c.whyTitle}</h2>
          <dl className="grid gap-8 sm:grid-cols-2 lg:col-span-8">
            {c.why.map((w) => (
              <div key={w.title} className="border-t border-brass pt-5">
                <dt className="text-lg font-medium">{w.title}</dt>
                <dd className="mt-2 leading-relaxed text-muted">{w.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {listings.length > 0 && (
        <section aria-labelledby="svc-listings" className="border-t border-hairline py-16 lg:py-24">
          <div className="container-x">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <h2 id="svc-listings" className="display-md">Available now</h2>
              <Link href="/properties" className="btn btn-outline self-start">All properties <ArrowRight /></Link>
            </div>
            <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {listings.map((l) => <ListingCard key={l.slug} l={l} />)}
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="faq" className="border-t border-hairline py-16 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <h2 id="faq" className="display-md lg:col-span-4">Frequently asked questions</h2>
          <div className="lg:col-span-8"><Faqs items={c.faqs} /></div>
        </div>
      </section>

      <Enquiry intent={c.intent} title={c.enquiryTitle} />
      <JsonLd data={[breadcrumbLd(crumbs), faqLd(c.faqs)]} />
    </>
  );
}
