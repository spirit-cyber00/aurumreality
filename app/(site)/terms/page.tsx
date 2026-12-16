import { Legal } from "@/components/site/Legal";
import { getSettings } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const revalidate = 3600;
export const metadata = pageMeta({
  title: "Terms of Service",
  description: "Terms for using the Aurum Reality website, including how listing information, pricing and enquiries are handled.",
  path: "/terms",
});

export default async function Terms() {
  const s = await getSettings();
  return (
    <Legal title="Terms of Service" path="/terms" updated="7 December 2026">
      <h2>Listing information</h2>
      <p>Listings, areas, configurations, approvals, images and availability are shared in good faith from owner and developer sources, and can change without notice. Nothing on this site is an offer, an invitation to offer or a guarantee of availability, title or price. Always verify particulars, approvals and title independently before committing funds.</p>
      <h2>Pricing</h2>
      <p>Where a price is shown, it is indicative. Otherwise, pricing is shared privately on request because it moves with inventory, floor rise, payment plan and negotiation. Any figure we quote is indicative until confirmed in writing by the owner or developer.</p>
      <h2>Our role</h2>
      <p>{s.brand_name} acts as an advisory and representation service. We are not the owner, developer or builder of the properties we present unless stated. We do not provide legal, tax, immigration or investment advice. Please engage your own advocate and chartered accountant for title diligence, taxation and repatriation matters.</p>
      <h2>Enquiries</h2>
      <p>When you submit a form or message us on WhatsApp, you agree that we may contact you by phone, WhatsApp or email about your enquiry. Please provide accurate details, and don&apos;t submit other people&apos;s details without their consent, or automated or bulk submissions.</p>
      <h2>Acceptable use</h2>
      <ul>
        <li>Don&apos;t copy, scrape or republish listing content, photographs or text without written permission.</li>
        <li>Don&apos;t attempt to disrupt, probe or gain unauthorised access to the site or its systems.</li>
        <li>Don&apos;t use the site for any unlawful purpose.</li>
      </ul>
      <h2>Intellectual property</h2>
      <p>The {s.brand_name} name, logo, mark, site design and written content belong to {s.brand_name}. Property photographs may belong to the respective owners or developers and are used to illustrate listings.</p>
      <h2>External links</h2>
      <p>We link to WhatsApp, Instagram and other external services for convenience. We don&apos;t control those services and aren&apos;t responsible for their content or availability.</p>
      <h2>Liability</h2>
      <p>To the extent permitted by law, {s.brand_name} is not liable for indirect or consequential loss arising from use of this website or reliance on information published on it. Transactions are governed by the separate written agreements you sign with us, the owner or the developer.</p>
      <h2>Governing law</h2>
      <p>These terms are governed by the laws of India, and the courts at Hyderabad, Telangana have exclusive jurisdiction.</p>
    </Legal>
  );
}
