import { Enquiry } from "@/components/site/Enquiry";
import { Clock, Instagram, Pin } from "@/components/site/icons";
import { Breadcrumbs, JsonLd, SectionHead } from "@/components/site/ui";
import { getSettings } from "@/lib/data";
import { fullAddress, instagramUrl } from "@/lib/format";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const revalidate = 3600;
export const metadata = pageMeta({
  title: "Contact Aurum Reality: Luxury Real Estate Advisors",
  description:
    "Call, WhatsApp or send an enquiry to Aurum Reality about buying or selling luxury property in Hyderabad, Bangalore or Chennai. We reply within one business day. NRI calls scheduled in your time zone.",
  path: "/contact",
});

export default async function ContactPage() {
  const s = await getSettings();
  return (
    <>
      <section className="pt-10 lg:pt-14">
        <div className="container-x">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]} />
          <SectionHead
            as="h1"
            className="mt-8"
            eyebrow="Contact"
            title="Talk to us about luxury property in Hyderabad, Bangalore or Chennai."
            intro={`Buying, selling or just exploring, ${s.founder_name} replies personally ${s.response_time}. Choose whichever way suits you.`}
          />
          <dl className="mt-10 grid gap-px overflow-hidden border border-hairline bg-hairline sm:grid-cols-3">
            <div className="bg-parchment p-5">
              <dt className="flex items-center gap-2 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-muted"><Pin width={14} height={14} className="text-brass-text" /> Office</dt>
              <dd className="mt-2">
                {fullAddress(s)}
                <span className="mt-1 block text-sm text-muted">By appointment</span>
                {s.map_url && <a href={s.map_url} target="_blank" rel="noopener" className="mt-1 inline-block text-sm text-oxblood underline underline-offset-2">Open in Maps</a>}
              </dd>
            </div>
            <div className="bg-parchment p-5">
              <dt className="flex items-center gap-2 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-muted"><Clock width={14} height={14} className="text-brass-text" /> Hours</dt>
              <dd className="mt-2">{s.hours}<span className="mt-1 block text-sm text-muted">NRI calls outside these hours on request</span></dd>
            </div>
            <div className="bg-parchment p-5">
              <dt className="flex items-center gap-2 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-muted"><Instagram width={14} height={14} className="text-brass-text" /> Instagram</dt>
              <dd className="mt-2"><a href={instagramUrl(s.instagram_handle)} target="_blank" rel="noopener" className="-my-2 inline-block py-2 hover:text-oxblood">@{s.instagram_handle}</a></dd>
            </div>
          </dl>
        </div>
      </section>
      <div className="mt-4" />
      <Enquiry title="Send us an enquiry." />
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
    </>
  );
}
