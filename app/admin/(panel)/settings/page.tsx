import { ImageManager } from "@/components/admin/ImageManager";
import { Card, F, Notice, PageTitle } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin";
import { seedSettings } from "@/lib/seed";
import type { SiteSettings } from "@/lib/types";
import { saveSettings } from "../content-actions";

export default async function Settings({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("site_settings").select("data").eq("id", 1).maybeSingle();
  const s: SiteSettings = { ...seedSettings, ...((data?.data as Partial<SiteSettings>) ?? {}) };
  const t = (name: keyof SiteSettings, label: string, hint?: string, full?: boolean) => (
    <F label={label} hint={hint} full={full}><input name={name} defaultValue={String(s[name] ?? "")} className="field" /></F>
  );
  return (
    <>
      <PageTitle title="Business details" sub="Used everywhere on the site: header, footer, contact page, emails and Google listings." />
      <Notice sp={sp} />
      <form action={saveSettings} className="grid max-w-4xl gap-6">
        <Card title="Contact">
          <div className="grid gap-4 sm:grid-cols-2">
            {t("phone", "Phone (as displayed)", "e.g. +91 91006 10064")}
            {t("whatsapp", "WhatsApp number", "Digits with country code, e.g. 919100610064")}
            {t("email", "Email")}
            {t("hours", "Opening hours")}
            {t("instagram_handle", "Instagram handle", "Without @")}
            {t("whatsapp_channel_url", "WhatsApp channel link")}
            {t("response_time", "Promised response time", 'Completes "we reply …", e.g. "within one business day"', true)}
          </div>
        </Card>
        <Card title="Office address">
          <p className="mb-4 text-sm text-muted">This is your business address for Google. Use your actual office, not a property you&apos;re listing.</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {t("office_address", "Building / street", undefined, true)}
            {t("office_locality", "Locality")}
            {t("office_city", "City")}
            {t("office_region", "State")}
            {t("office_postcode", "PIN code")}
            {t("map_url", "Google Maps link", "Share link from Google Maps", true)}
          </div>
        </Card>
        <Card title="Business">
          <div className="grid gap-4 sm:grid-cols-2">
            {t("brand_name", "Brand name")}
            {t("legal_name", "Legal name (footer ©)")}
            {t("rera_agent_number", "TS-RERA agent registration number", "Shown in the footer and About page only when filled in.", true)}
          </div>
        </Card>
        <Card title="Founder">
          <div className="grid gap-4 sm:grid-cols-2">
            {t("founder_name", "Name")}
            {t("founder_title", "Title")}
            <F label="Short bio" full><textarea name="founder_bio" rows={4} defaultValue={s.founder_bio} className="field" /></F>
            <div className="sm:col-span-2">
              <span className="field-label">Photo</span>
              <ImageManager single name="founder_photo_url" folder="founder" initial={s.founder_photo_url ? [{ url: s.founder_photo_url, alt: s.founder_name }] : []} />
            </div>
          </div>
        </Card>
        <Card title="Home page">
          <div className="grid gap-4">
            {t("hero_eyebrow", "Small heading above the title")}
            <F label="Main heading"><textarea name="hero_title" rows={2} defaultValue={s.hero_title} className="field" /></F>
            <F label="Subheading"><textarea name="hero_subtitle" rows={3} defaultValue={s.hero_subtitle} className="field" /></F>
            {t("tagline", "Tagline")}
          </div>
        </Card>
        <Card title="Figures on the About page">
          <p className="mb-4 text-sm text-muted">Only use figures you can stand behind. Leave a row empty to hide it.</p>
          <div className="grid gap-3">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="grid grid-cols-[8rem_1fr] gap-2">
                <input name={`stat_value_${i}`} defaultValue={s.stats[i]?.value ?? ""} placeholder="Figure" aria-label={`Figure ${i + 1}`} className="field" />
                <input name={`stat_label_${i}`} defaultValue={s.stats[i]?.label ?? ""} placeholder="Label" aria-label={`Label ${i + 1}`} className="field" />
              </div>
            ))}
          </div>
        </Card>
        <div className="sticky bottom-0 -mx-4 border-t border-hairline bg-parchment/95 px-4 py-3 backdrop-blur sm:mx-0 sm:px-0">
          <button className="btn btn-primary">Save business details</button>
        </div>
      </form>
    </>
  );
}
