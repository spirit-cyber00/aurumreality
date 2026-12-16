import Link from "next/link";
import { saveListing, deleteListing } from "@/app/admin/(panel)/listings/actions";
import { Card, F } from "./ui";
import { ImageManager } from "./ImageManager";
import { LISTING_STATUSES, PROPERTY_TYPES, STATUS_LABEL, type Area, type Listing } from "@/lib/types";

export function ListingForm({ l, areas }: { l?: Listing; areas: Area[] }) {
  return (
    <>
      <form action={saveListing} className="grid gap-6 xl:grid-cols-3">
        {l && <input type="hidden" name="id" value={l.id} />}
        <div className="grid content-start gap-6 xl:col-span-2">
          <Card title="Basics">
            <div className="grid gap-4 sm:grid-cols-2">
              <F label="Title" hint='Without the area, e.g. "4 BHK Villa with Private Pool"' full>
                <input name="title" defaultValue={l?.title} required className="field" />
              </F>
              <F label="Property type">
                <select name="property_type" defaultValue={l?.property_type ?? "Villa"} className="field">
                  {PROPERTY_TYPES.map((t) => <option key={t}>{t}</option>)}
                </select>
              </F>
              <F label="Area">
                <select name="area_slug" defaultValue={l?.area_slug ?? areas[0]?.slug} className="field">
                  {areas.map((a) => <option key={a.slug} value={a.slug}>{a.name}, {a.city ?? "Hyderabad"}</option>)}
                </select>
              </F>
              <F label="Bedrooms (BHK)" hint="Leave empty for plots and commercial">
                <input name="bhk" type="number" min={0} max={20} defaultValue={l?.bhk ?? ""} className="field" />
              </F>
              <div className="grid grid-cols-[1fr_auto] gap-2">
                <F label="Size"><input name="size_value" type="number" step="any" min={0} defaultValue={l?.size_value ?? undefined} placeholder="Leave blank if not published" className="field" /></F>
                <F label="Unit">
                  <select name="size_unit" defaultValue={l?.size_unit ?? "sq ft"} className="field">
                    <option>sq ft</option><option>sq yd</option><option>acres</option>
                  </select>
                </F>
              </div>
              <F label="Description" full>
                <textarea name="description" rows={6} defaultValue={l?.description} className="field" />
              </F>
              <F label="Highlights" hint="One per line" full>
                <textarea name="highlights" rows={4} defaultValue={l?.highlights.join("\n")} className="field" />
              </F>
            </div>
          </Card>
          <Card title="Photos">
            <p className="mb-4 text-sm text-muted">The first photo is the cover. Landscape photos at least 1600px wide look best.</p>
            <ImageManager initial={l?.images.map((i) => ({ url: i.url, alt: i.alt })) ?? []} folder={l?.slug || "new"} />
          </Card>
          <Card title="Search engines (optional)">
            <div className="grid gap-4">
              <F label="Page web address (slug)" hint="Lowercase words and dashes. Changing it breaks old links, so set it once.">
                <input name="slug" defaultValue={l?.slug} className="field" />
              </F>
              <F label="Google title" hint="Leave empty to generate one automatically."><input name="seo_title" defaultValue={l?.seo_title ?? ""} maxLength={70} className="field" /></F>
              <F label="Google description" hint="About 150 characters."><textarea name="seo_description" rows={2} defaultValue={l?.seo_description ?? ""} maxLength={170} className="field" /></F>
            </div>
          </Card>
        </div>
        <div className="grid content-start gap-6">
          <Card title="Status">
            <div className="grid gap-4">
              <F label="Availability">
                <select name="status" defaultValue={l?.status ?? "available"} className="field">
                  {LISTING_STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
                </select>
              </F>
              <label className="flex items-center gap-3 text-sm"><input type="checkbox" name="published" defaultChecked={l?.published ?? true} className="size-5 accent-oxblood" /> Show on website</label>
              <label className="flex items-center gap-3 text-sm"><input type="checkbox" name="featured" defaultChecked={l?.featured} className="size-5 accent-oxblood" /> Feature on home page</label>
              <F label="Order" hint="Lower numbers show first"><input name="sort_order" type="number" defaultValue={l?.sort_order ?? 0} className="field" /></F>
            </div>
          </Card>
          <Card title="Price">
            <div className="grid gap-4">
              <F label="Price" hint='e.g. "₹8.5 Cr"'><input name="price_display" defaultValue={l?.price_display ?? ""} className="field" /></F>
              <label className="flex items-center gap-3 text-sm"><input type="checkbox" name="show_price" defaultChecked={l?.show_price} className="size-5 accent-oxblood" /> Show price publicly</label>
              <p className="text-xs text-muted">Unticked, the site shows &quot;Price on request&quot;.</p>
            </div>
          </Card>
          <Card title="Key facts">
            <div className="grid gap-4">
              <F label="Facing"><input name="facing" defaultValue={l?.facing ?? ""} placeholder="East" className="field" /></F>
              <F label="Possession"><input name="possession" defaultValue={l?.possession ?? ""} placeholder="Ready to move" className="field" /></F>
              <F label="RERA number" hint="Only shown if filled in. Double-check it on rerait.telangana.gov.in."><input name="rera_number" defaultValue={l?.rera_number ?? ""} className="field" /></F>
            </div>
          </Card>
          <div className="flex gap-2">
            <button className="btn btn-primary flex-1">Save listing</button>
            {l && <Link href={`/properties/${l.slug}`} target="_blank" className="btn btn-outline">View ↗</Link>}
          </div>
        </div>
      </form>
      {l && (
        <form action={deleteListing} className="mt-10 border-t border-hairline pt-6">
          <input type="hidden" name="id" value={l.id} />
          <p className="text-sm text-muted">Prefer marking a listing as Sold or unticking &quot;Show on website&quot;. Deleting removes it permanently.</p>
          <button className="mt-2 text-sm text-danger underline">Delete listing permanently</button>
        </form>
      )}
    </>
  );
}
