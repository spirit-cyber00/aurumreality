import Image from "next/image";
import Link from "next/link";
import { AreaIndex } from "@/components/site/AreaIndex";
import { ChannelCard } from "@/components/site/ChannelCard";
import { Enquiry } from "@/components/site/Enquiry";
import { Events } from "@/components/site/Events";
import { ArrowRight, Check } from "@/components/site/icons";
import { InstagramFeed } from "@/components/site/InstagramFeed";
import { ListingCard } from "@/components/site/ListingCard";
import { Founder, Testimonials } from "@/components/site/sections";
import { JsonLd, NumberedList, SectionHead } from "@/components/site/ui";
import { getAreas, getListings, getSettings } from "@/lib/data";
import { itemListLd, pageMeta } from "@/lib/seo";

export const revalidate = 3600;

export const metadata = pageMeta({
  title: "Luxury Real Estate in Hyderabad, Bangalore & Chennai | Aurum Reality",
  description:
    "Buy or sell luxury villas, plots, apartments and commercial property in Hyderabad, Bangalore and Chennai. Personal representation for local and NRI clients.",
  path: "/",
});

export default async function Home() {
  const [s, listings, areas] = await Promise.all([getSettings(), getListings(), getAreas()]);
  const featured = [...listings.filter((l) => l.featured && l.status !== "sold"), ...listings.filter((l) => !l.featured && l.status !== "sold")].slice(0, 6);

  return (
    <>
      {/* HERO */}
      <section className="under-header on-dark grain relative isolate overflow-hidden bg-oxblood-deep text-parchment">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <Image src="/images/hero-skyline.jpg" alt="" fill priority sizes="100vw" className="hero-zoom object-cover opacity-75" />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-oxblood-deep via-oxblood/55 to-oxblood-deep/40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-oxblood-deep/70 to-transparent" />
        <div className="container-x flex min-h-[100svh] flex-col justify-end pb-10 pt-32 sm:pb-14 lg:min-h-[52rem] lg:pb-16">
          <p className="eyebrow">{s.hero_eyebrow}</p>
          <h1 className="display-xl mt-6 max-w-5xl">{s.hero_title}</h1>
          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
            <p className="max-w-xl text-base leading-relaxed text-parchment/85 sm:text-lg lg:col-span-6">{s.hero_subtitle}</p>
            <div className="flex flex-col gap-3 xs:flex-row lg:col-span-6 lg:justify-end">
              <Link href="/properties" className="btn btn-brass">View properties <ArrowRight /></Link>
              <Link href="/contact#enquire" className="btn btn-outline-light">Send an enquiry</Link>
            </div>
          </div>
          <hr className="rule-brass mt-12 opacity-60" />
          <ul className="grid gap-3 pt-6 text-sm text-parchment/80 sm:grid-cols-3">
            {["Buyer and seller representation", "Video viewings for NRI clients", "Direct owner and developer access"].map((t) => (
              <li key={t} className="flex items-center gap-2"><Check className="text-brass" /> {t}</li>
            ))}
          </ul>
        </div>
      </section>

      <Events />

      {/* SERVICES */}
      <section aria-labelledby="services-title" className="py-20 lg:py-32">
        <div className="container-x">
          <SectionHead
            eyebrow="What we do"
            title={<span id="services-title">Personal representation across Hyderabad, Bangalore and Chennai.</span>}
            intro="A short, current list of premium properties and direct relationships with owners, developers and qualified buyers across the premium micro-markets of Hyderabad, Bangalore and Chennai."
          />
          <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:gap-4">
            <Link href="/buy" className="on-dark grain group relative isolate flex min-h-[26rem] flex-col justify-end overflow-hidden bg-oxblood-deep p-7 text-parchment sm:col-span-2 lg:col-span-7 lg:row-span-2 lg:min-h-[36rem] lg:p-10">
              <Image src="/images/site/buy.jpg" alt="" fill sizes="(min-width:1024px) 58vw, 100vw" className="-z-10 object-cover opacity-55 transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]" />
              <span className="absolute inset-0 -z-10 bg-gradient-to-t from-oxblood-deep via-oxblood-deep/50 to-transparent" />
              <span aria-hidden className="num-outline absolute right-6 top-4 text-[7rem] lg:right-10 lg:top-8 lg:text-[10rem]">01</span>
              <h3 className="font-display text-4xl font-medium lg:text-5xl">Buying</h3>
              <p className="mt-4 max-w-md leading-relaxed text-parchment/85">We shortlist villas, plots and apartments against your brief, arrange viewings and negotiate through to registration.</p>
              <span className="mt-7 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-brass">Buy with Aurum <ArrowRight width={14} height={14} className="transition-transform group-hover:translate-x-1" /></span>
            </Link>
            {[
              { href: "/sell", n: "02", t: "Selling", b: "We price and position your property for qualified local and NRI buyers, manage enquiries and close discreetly.", cls: "bg-parchment-glow" },
              { href: "/nri", n: "03", t: "NRI investing", b: "Live video viewings, remote documentation and power of attorney guidance, so you can buy from anywhere.", cls: "bg-sand" },
            ].map((x) => (
              <Link key={x.t} href={x.href} className={`group relative flex min-h-[16rem] flex-col justify-end overflow-hidden border border-hairline p-7 transition-colors hover:border-brass lg:col-span-5 lg:p-9 ${x.cls}`}>
                <span aria-hidden className="num-outline -mr-1 -mt-2 mb-auto self-end pb-6 text-[5.5rem] leading-[0.85]">{x.n}</span>
                <h3 className="font-display text-3xl font-medium lg:text-4xl">{x.t}</h3>
                <p className="mt-3 max-w-sm text-[0.9375rem] leading-relaxed text-muted">{x.b}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] group-hover:text-oxblood">Learn more <ArrowRight width={14} height={14} className="transition-transform group-hover:translate-x-1" /></span>
              </Link>
            ))}
            <Link href="/contact#enquire" className="group flex flex-col gap-5 border border-hairline p-7 transition-colors hover:border-brass sm:col-span-2 sm:flex-row sm:items-center sm:justify-between lg:col-span-12 lg:px-10 lg:py-8">
              <div className="flex items-baseline gap-6">
                <span aria-hidden className="num-outline hidden text-6xl sm:block">04</span>
                <div>
                  <h3 className="font-display text-3xl font-medium">Advisory</h3>
                  <p className="mt-2 max-w-2xl text-[0.9375rem] leading-relaxed text-muted">Independent guidance on pricing, timing and which micro-market fits your goals before you commit.</p>
                </div>
              </div>
              <span className="btn btn-outline shrink-0 group-hover:border-oxblood group-hover:text-oxblood">Ask a question <ArrowRight /></span>
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section aria-labelledby="featured-title" className="border-t border-hairline py-20 lg:py-32">
        <div className="container-x">
          <SectionHead eyebrow="Current listings" title={<span id="featured-title">Featured luxury properties</span>}>
            <Link href="/properties" className="btn btn-outline self-start md:self-auto">All properties <ArrowRight /></Link>
          </SectionHead>
          <div className="-mx-4 mt-14 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-14 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden">
            {featured.map((l) => (
              <div key={l.slug} className="w-[82%] shrink-0 snap-start xs:w-[70%] sm:w-auto">
                <ListingCard l={l} />
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-muted sm:hidden">Swipe to see more</p>
        </div>
      </section>

      <ChannelCard url={s.whatsapp_channel_url} />

      {/* AREAS */}
      <section aria-labelledby="areas-title" className="py-20 lg:py-32">
        <div className="container-x">
          <SectionHead
            eyebrow="Areas we cover"
            title={<span id="areas-title">Neighbourhoods we know closely.</span>}
            intro="We hold direct relationships with owners, developers and buyers in each of these micro-markets."
          >
            <Link href="/areas" className="btn btn-outline self-start md:self-auto">Area guides <ArrowRight /></Link>
          </SectionHead>
          <AreaIndex areas={areas} />
        </div>
      </section>

      {/* PROCESS */}
      <section aria-labelledby="process-title" className="border-t border-hairline bg-parchment-glow py-20 lg:py-32">
        <div className="container-x">
          <SectionHead eyebrow="How it works" title={<span id="process-title">From first brief to registration.</span>} />
          <div className="mt-12">
            <NumberedList
              items={[
                { title: "Share your brief", body: "Area, budget, property type and timeline. A short call or a WhatsApp message is enough to start." },
                { title: "Shortlist and view", body: "We shortlist only what fits, verify title and approvals, and arrange viewings in person or on live video." },
                { title: "Negotiate and close", body: "We represent your interest through negotiation, documentation and registration, start to finish." },
              ]}
            />
          </div>
        </div>
      </section>

      <Founder s={s} />
      <Testimonials />
      <InstagramFeed />
      <Enquiry />
      <JsonLd data={itemListLd(featured, "Featured luxury properties")} />
    </>
  );
}
