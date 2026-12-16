import { ServicePage, type ServiceContent } from "@/components/site/ServicePage";
import { pageMeta } from "@/lib/seo";

export const revalidate = 3600;
export const metadata = pageMeta({
  title: "Sell Luxury Property in Hyderabad, Bangalore & Chennai",
  description:
    "Seller representation for luxury villas, plots, apartments and commercial property in Hyderabad, Bangalore and Chennai. Discreet pricing, positioning to qualified local and NRI buyers, negotiation and registration.",
  path: "/sell",
  image: "/images/site/sell.jpg",
});

const c: ServiceContent = {
  path: "/sell",
  crumb: "Sell",
  intent: "sell",
  eyebrow: "Selling with Aurum",
  h1: "Sell your luxury property, discreetly.",
  lead: "We price your villa, plot or apartment against real transactions, present it to qualified local and NRI buyers, and manage the sale from first viewing to registration, without public noise if you prefer.",
  image: "/images/site/sell.jpg",
  primaryCta: "Get a valuation",
  points: ["Pricing based on recent transactions", "Qualified local and NRI buyers only", "Private, off-market sale if you prefer"],
  stepsTitle: "A considered sale, in three steps.",
  steps: [
    { title: "Tell us about your property", body: "Location, size, documents and your timeline. We visit and assess it in person." },
    { title: "Price and position", body: "We recommend a price, prepare photography and materials, and decide with you how public the sale should be." },
    { title: "Manage and close", body: "We screen enquiries, host viewings, negotiate and coordinate documentation through registration." },
  ],
  whyTitle: "Why owners sell with us",
  why: [
    { title: "Qualified buyers only", body: "We screen every enquiry for budget and intent before anyone walks through your door." },
    { title: "Discretion by default", body: "Many of our sales never appear on a portal. You decide who sees your property." },
    { title: "Reach to NRI buyers", body: "We regularly work with overseas Indians looking for premium property in Hyderabad, Bangalore and Chennai." },
    { title: "Handled end to end", body: "From valuation to registration, one advisor manages the whole process for you." },
  ],
  faqs: [
    { q: "How do you value my property?", a: "We look at recent comparable transactions in your micro-market, the property's condition, approvals and timing, and give you a realistic price range in writing." },
    { q: "Will my property be listed publicly?", a: "Only if you want it to be. We can sell privately to our buyer network first, then go wider if needed." },
    { q: "I live abroad. Can I still sell?", a: "Yes. We coordinate viewings and paperwork on your behalf and guide you on power of attorney so you don't have to travel for every step." },
    { q: "What documents will I need?", a: "Typically the sale deed, link documents, encumbrance certificate, approved plans and tax receipts. We review them early so there are no surprises later." },
  ],
  enquiryTitle: "Tell us about your property.",
};

export default function SellPage() {
  return <ServicePage c={c} />;
}
