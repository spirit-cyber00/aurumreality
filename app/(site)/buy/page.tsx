import { ServicePage, type ServiceContent } from "@/components/site/ServicePage";
import { pageMeta } from "@/lib/seo";

export const revalidate = 3600;
export const metadata = pageMeta({
  title: "Buy Luxury Property in Hyderabad, Bangalore & Chennai",
  description:
    "Buyer representation for luxury villas, HMDA plots, apartments and penthouses in Hyderabad, Bangalore and Chennai. Shortlisting, title checks, negotiation and registration.",
  path: "/buy",
  image: "/images/site/buy.jpg",
});

const c: ServiceContent = {
  path: "/buy",
  crumb: "Buy",
  intent: "buy",
  eyebrow: "Buying with Aurum",
  h1: "Buy luxury property in Hyderabad, Bangalore or Chennai, represented end to end.",
  lead: "Villas, HMDA plots, ready-to-move apartments, penthouses and commercial space. We shortlist what genuinely fits, check it properly, and represent you through negotiation and registration.",
  image: "/images/site/buy.jpg",
  primaryCta: "Share your brief",
  points: ["Shortlists matched to your brief", "Title and approval checks before you commit", "Negotiation and registration handled"],
  stepsTitle: "Three steps from brief to keys.",
  steps: [
    { title: "Share your brief", body: "Area, budget, property type, must-haves and timeline. Ten minutes on a call or WhatsApp is enough." },
    { title: "Shortlist and view", body: "We bring you a short list, public and off-market, and arrange viewings in person or on live video." },
    { title: "Negotiate and close", body: "We negotiate on your behalf and coordinate documentation, loans if needed, and registration." },
  ],
  whyTitle: "Why buyers work with us",
  why: [
    { title: "Fewer, better options", body: "We only show you properties we've seen and believe fit, not every listing on the market." },
    { title: "Access beyond portals", body: "Direct relationships with owners and developers mean you see opportunities before they're advertised." },
    { title: "Diligence first", body: "We check planning approvals (HMDA/GHMC, BBMP/BDA or CMDA), RERA registration and title documents before you commit." },
    { title: "One point of contact", body: "You work with the founder directly, from the first call to the day you collect the keys." },
  ],
  showListings: true,
  faqs: [
    { q: "Which cities and areas do you cover?", a: "Hyderabad, Bangalore and Chennai. In Hyderabad that includes Neopolis and Kokapet, the Financial District, Narsingi, Jubilee Hills and Kompally. In Bangalore we cover Whitefield and East Bengaluru, and in Chennai Sholinganallur and the East Coast Road. If you have another neighbourhood in mind, tell us and we'll tell you what's available, including off-market options." },
    { q: "Do you charge buyers a fee?", a: "Our fee depends on the property and the scope of work. We agree it with you in writing before we start, so there are no surprises." },
    { q: "Can you help with home loans?", a: "Yes. We can introduce you to banks and coordinate the paperwork so the loan timeline matches the purchase." },
    { q: "Do you only show your own listings?", a: "No. We represent you, so we shortlist across our own inventory, developer projects and off-market options that fit your brief." },
  ],
  enquiryTitle: "Tell us what you're looking for.",
};

export default function BuyPage() {
  return <ServicePage c={c} />;
}
