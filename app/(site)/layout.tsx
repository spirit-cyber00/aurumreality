import { ActionBar } from "@/components/site/ActionBar";
import { Consent } from "@/components/site/Consent";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { JsonLd } from "@/components/site/ui";
import { getAreas, getSettings } from "@/lib/data";
import { META_PIXEL_ID } from "@/lib/env";
import { defaultWhatsappText, telHref, whatsappHref } from "@/lib/format";
import { organizationLd, websiteLd } from "@/lib/seo";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [s, areas] = await Promise.all([getSettings(), getAreas()]);
  const wa = whatsappHref(s, defaultWhatsappText(s));
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-oxblood focus:px-4 focus:py-2 focus:text-parchment">
        Skip to content
      </a>
      <Header phone={s.phone} telHref={telHref(s.phone)} waHref={wa} />
      <main id="main">{children}</main>
      <Footer s={s} areas={areas} />
      <ActionBar telHref={telHref(s.phone)} waHref={wa} />
      <Consent pixelId={META_PIXEL_ID} />
      <JsonLd data={[organizationLd(s, areas), websiteLd(s)]} />
    </>
  );
}
