import { ServicePage, type ServiceContent } from "@/components/site/ServicePage";
import { pageMeta } from "@/lib/seo";

export const revalidate = 3600;
export const metadata = pageMeta({
  title: "NRI Property in Hyderabad, Bangalore & Chennai",
  description:
    "For NRIs in the US, UK, UAE, Singapore and beyond: buy or sell luxury property in Hyderabad, Bangalore and Chennai with live video viewings, remote documentation and power of attorney guidance.",
  path: "/nri",
  image: "/images/hero-skyline.jpg",
});

const c: ServiceContent = {
  path: "/nri",
  crumb: "NRI services",
  intent: "nri",
  eyebrow: "For NRI clients",
  h1: "Invest in Hyderabad, Bangalore or Chennai property from anywhere in the world.",
  lead: "Live video viewings, remote documentation and clear guidance on power of attorney, repatriation and taxes, so you can buy or sell in India with the same diligence as being here.",
  image: "/images/hero-skyline.jpg",
  primaryCta: "Plan a call in your time zone",
  points: ["Live video viewings and walk-throughs", "Remote documentation support", "Calls scheduled around your time zone"],
  stepsTitle: "Buying from abroad, made straightforward.",
  steps: [
    { title: "Call in your time zone", body: "We understand your goals, budget and timeline on a call scheduled for your morning or evening." },
    { title: "View remotely", body: "We walk you through shortlisted properties on live video and share verified documents for review." },
    { title: "Close without travelling", body: "We coordinate paperwork, guide you on power of attorney and handle registration locally." },
  ],
  whyTitle: "Why NRIs trust us",
  why: [
    { title: "Eyes on the ground", body: "We visit every property ourselves and tell you what photos don't show." },
    { title: "Paperwork handled", body: "We coordinate documentation and registration, and guide you on power of attorney where needed." },
    { title: "Clear on compliance", body: "We point you to the right professionals for FEMA, repatriation and tax questions." },
    { title: "Selling too", body: "Own property in Hyderabad, Bangalore or Chennai already? We can sell it for you while you stay abroad." },
  ],
  showListings: true,
  faqs: [
    { q: "Can NRIs buy property in Hyderabad, Bangalore or Chennai?", a: "Yes. NRIs and OCI cardholders can buy residential and commercial property in India. Agricultural land, plantations and farmhouses have restrictions, which we'll flag up front." },
    { q: "Do I need to travel to India to buy?", a: "Not necessarily. Viewings can be done on live video, and registration can be completed through a power of attorney holder in India. We guide you through the process." },
    { q: "How do I pay for the property?", a: "Payments are made in Indian rupees through your NRE/NRO accounts or inward remittance through normal banking channels. We recommend confirming the details with your bank and a chartered accountant." },
    { q: "Can I get a home loan as an NRI?", a: "Yes, most major Indian banks offer home loans to NRIs. We can introduce you to lenders and coordinate the documentation." },
    { q: "What time zones do you work with?", a: "All of them. We regularly schedule calls for clients in the US, UK, the Gulf, Singapore and Australia at times that suit them." },
  ],
  enquiryTitle: "Let's plan a call in your time zone.",
};

export default function NriPage() {
  return <ServicePage c={c} />;
}
