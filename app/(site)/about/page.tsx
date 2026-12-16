import { CountUp } from "@/components/site/CountUp";
import Image from "next/image";
import Link from "next/link";
import { Enquiry } from "@/components/site/Enquiry";
import { ArrowRight } from "@/components/site/icons";
import { InstagramFeed } from "@/components/site/InstagramFeed";
import { Founder, Testimonials } from "@/components/site/sections";
import { Breadcrumbs, JsonLd, NumberedList, SectionHead } from "@/components/site/ui";
import { getAreas, getSettings } from "@/lib/data";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const revalidate = 3600;
export const metadata = pageMeta({
  title: "About Aurum Reality: Boutique Luxury Real Estate Advisory",
  description:
    "Aurum Reality is a boutique real estate advisory representing buyers and sellers of luxury property across Hyderabad, Bangalore and Chennai, for local and NRI clients.",
  path: "/about",
});

export default async function AboutPage() {
  const [s, areas] = await Promise.all([getSettings(), getAreas()]);
  return (
    <>
      <section className="pb-14 pt-10 lg:pt-14">
        <div className="container-x">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "About", path: "/about" }]} />
          <SectionHead
            as="h1"
            className="mt-8"
            eyebrow="About us"
            title="A boutique advisory for luxury property in Hyderabad, Bangalore and Chennai."
            intro={`${s.brand_name} represents a small number of buyers and sellers at a time, across Kokapet, Neopolis, the Financial District, Jubilee Hills and beyond, for local buyers and NRIs investing from abroad.`}
          />
        </div>
      </section>

      <div className="container-x">
        <div className="relative h-56 w-full overflow-hidden bg-oxblood sm:h-auto sm:aspect-[21/9]">
          <Image src="/images/hero-skyline.jpg" alt="Hyderabad skyline at dusk over Neopolis and the Financial District" fill priority sizes="100vw" className="object-cover" />
        </div>
      </div>

      <section aria-labelledby="story" className="py-16 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="eyebrow">Our story</p>
            <h2 id="story" className="display-md mt-4">Built on direct relationships and quiet results.</h2>
          </div>
          <div className="prose-aurum text-lg leading-relaxed text-muted lg:col-span-8">
            <p>South India&apos;s luxury property markets have grown fast. New towers in Hyderabad&apos;s Neopolis, gated villa communities around Bangalore and premium apartments across Chennai have created real opportunity, but also noise. It&apos;s easy to find listings. It&apos;s harder to find the right property, at the right price, with clear title and a smooth close.</p>
            <p>That&apos;s where we come in. We work with a small roster of clients at any given time and hold direct relationships with owners, developers and landowners in each city&apos;s premium micro-markets. When we shortlist a property for you, it&apos;s because we&apos;ve seen it, understood it, and believe it fits your brief.</p>
            <p>For NRI clients we offer live video viewings, remote documentation support and power of attorney guidance. For local buyers we&apos;re on the ground, arranging viewings and representing you through negotiation and registration.</p>
          </div>
        </div>
      </section>

      <section aria-label="At a glance" className="on-dark grain bg-oxblood py-16 text-parchment lg:py-20">
        <dl className="container-x grid grid-cols-2 gap-y-10 lg:grid-cols-4">
          {s.stats.map((st) => (
            <div key={st.label} className="flex flex-col-reverse border-l border-brass/50 pl-5">
              <dt className="mt-2 text-sm text-parchment/70">{st.label}</dt>
              <dd className={`font-display font-medium leading-none text-brass-soft ${st.value.length > 4 ? "text-4xl sm:text-5xl lg:pt-2" : "text-5xl sm:text-6xl"}`}><CountUp value={st.value} /></dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="approach" className="py-16 lg:py-24">
        <div className="container-x">
          <p className="eyebrow">What we do differently</p>
          <h2 id="approach" className="display-md mt-4 max-w-2xl">A deliberate, personal approach to every transaction.</h2>
          <div className="mt-12">
            <NumberedList
              items={[
                { title: "Small roster, full attention", body: "We work with a limited number of clients at a time. Your brief gets our full focus, not a place in a call-centre queue." },
                { title: "On the ground and on video", body: "In-person viewings for local buyers, live video tours and remote documentation for NRI clients. The same diligence wherever you are." },
                { title: "Quiet, discreet closes", body: "We manage enquiries, negotiation and registration with discretion. Your privacy and your timeline stay protected." },
              ]}
            />
          </div>
        </div>
      </section>

      <Founder s={s} showLink={false} />

      <section aria-labelledby="about-areas" className="border-t border-hairline py-16 lg:py-20">
        <div className="container-x">
          <p className="eyebrow">Areas we cover</p>
          <h2 id="about-areas" className="display-md mt-4">Neighbourhoods we know closely.</h2>
          <ul className="mt-8 flex flex-wrap gap-2">
            {areas.map((a) => (
              <li key={a.slug}><Link href={`/areas/${a.slug}`} className="inline-flex items-center gap-2 border border-hairline px-4 py-2.5 hover:border-oxblood hover:text-oxblood">{a.name} <ArrowRight width={14} height={14} /></Link></li>
            ))}
          </ul>
        </div>
      </section>

      <Testimonials />
      <InstagramFeed />
      <Enquiry title="Whether you're buying, selling or exploring, let's talk." />
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
    </>
  );
}
