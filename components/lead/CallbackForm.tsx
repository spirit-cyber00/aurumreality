"use client";

import Link from "next/link";
import { startTransition, useActionState, useEffect, useState } from "react";
import { submitLead } from "@/app/actions/lead";
import type { LeadFormState } from "@/lib/leads";
import { getAttribution } from "@/lib/track";
import { COUNTRY_CODES } from "./LeadForm";

/** Low-friction "call me back" form: name + phone only. */
export function CallbackForm({ listingSlug, area, title = "Request a callback" }: { listingSlug?: string; area?: string; title?: string }) {
  const [state, action, pending] = useActionState<LeadFormState, FormData>(submitLead, { ok: false });
  const [code, setCode] = useState("+91");
  const [local, setLocal] = useState("");
  const [attr, setAttr] = useState<Record<string, string | null>>({});
  useEffect(() => setAttr(getAttribution()), []);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        startTransition(() => action(fd));
      }}
      noValidate
      className="border border-hairline bg-parchment-glow p-5"
    >
      <p className="font-medium">{title}</p>
      <p className="mt-1 text-sm text-muted">Leave your number and we&apos;ll call you back, usually within a few hours.</p>
      <input type="hidden" name="intent" value="callback" />
      {listingSlug && <input type="hidden" name="listing_slug" value={listingSlug} />}
      {area && <input type="hidden" name="area" value={area} />}
      <input type="hidden" name="phone" value={`${code}${local.replace(/\D/g, "").replace(/^0+/, "")}`} />
      {Object.entries(attr).map(([k, v]) => v && <input key={k} type="hidden" name={k} value={v} />)}
      <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <input type="text" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="mt-4 grid gap-3">
        <label className="block">
          <span className="sr-only">Your name</span>
          <input name="name" autoComplete="name" placeholder="Your name" className="field" required />
        </label>
        {state.errors?.name && <p className="-mt-1 text-sm text-danger">{state.errors.name}</p>}
        <div className="flex">
          <label className="sr-only" htmlFor="cb-code">Country code</label>
          <select id="cb-code" value={code} onChange={(e) => setCode(e.target.value)} className="field w-auto shrink-0 border-r-0 pr-2">
            {COUNTRY_CODES.map((c) => <option key={c.country} value={c.code}>{c.code}</option>)}
          </select>
          <label className="sr-only" htmlFor="cb-phone">Phone number</label>
          <input id="cb-phone" type="tel" inputMode="tel" autoComplete="tel-national" placeholder="Phone number" className="field min-w-0 flex-1" value={local} onChange={(e) => setLocal(e.target.value)} required />
        </div>
        {state.errors?.phone && <p className="-mt-1 text-sm text-danger">{state.errors.phone}</p>}
        <label className="flex items-start gap-2.5 text-xs text-muted">
          <input type="checkbox" name="consent" className="mt-0.5 size-4 shrink-0 accent-oxblood" required />
          <span>I agree to be contacted about this enquiry (<Link href="/privacy" className="underline">privacy</Link>).</span>
        </label>
        {state.errors?.consent && <p className="-mt-1 text-sm text-danger">{state.errors.consent}</p>}
        {state.message && !state.errors && <p role="alert" className="text-sm text-danger">{state.message}</p>}
        <button type="submit" disabled={pending} className="btn btn-primary w-full disabled:opacity-60">
          {pending ? "Sending…" : "Call me back"}
        </button>
      </div>
    </form>
  );
}
