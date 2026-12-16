"use client";

import Link from "next/link";
import Script from "next/script";
import { startTransition, useActionState, useEffect, useMemo, useRef, useState } from "react";
import { submitLead } from "@/app/actions/lead";
import { BUDGETS, CONTACT_METHODS, CONTACT_TIMES, TIMELINES } from "@/lib/lead-options";
import type { LeadFormState } from "@/lib/leads";
import { getAttribution } from "@/lib/track";
import { ArrowLeft, ArrowRight, Check, Globe } from "../site/icons";

type Intent = "buy" | "sell" | "nri" | "advisory";

const INTENTS: { id: Intent; title: string; body: string }[] = [
  { id: "buy", title: "Buy a property", body: "Villas, plots, apartments or commercial space in Hyderabad, Bangalore or Chennai." },
  { id: "sell", title: "Sell a property", body: "Price, position and close discreetly with qualified buyers." },
  { id: "nri", title: "Invest from abroad", body: "For NRIs: video viewings and remote paperwork support." },
  { id: "advisory", title: "Get advice", body: "Pricing, timing and which micro-market suits you." },
];

export const COUNTRY_CODES: { code: string; country: string; short?: string }[] = [
  { code: "+91", country: "India" },
  { code: "+1", country: "USA / Canada", short: "US/CA" },
  { code: "+44", country: "United Kingdom", short: "UK" },
  { code: "+971", country: "UAE" },
  { code: "+65", country: "Singapore" },
  { code: "+61", country: "Australia" },
  { code: "+974", country: "Qatar" },
  { code: "+966", country: "Saudi Arabia", short: "KSA" },
  { code: "+965", country: "Kuwait" },
  { code: "+968", country: "Oman" },
  { code: "+973", country: "Bahrain" },
  { code: "+49", country: "Germany" },
  { code: "+353", country: "Ireland" },
  { code: "+64", country: "New Zealand", short: "NZ" },
  { code: "+60", country: "Malaysia" },
  { code: "+852", country: "Hong Kong", short: "HK" },
  { code: "+27", country: "South Africa", short: "SA" },
];

const STEP_FIELDS: Record<number, string[]> = {
  1: ["intent"],
  2: ["property_type", "area", "budget", "timeline", "country"],
  3: ["name", "phone", "email", "preferred_contact", "preferred_time", "message", "consent"],
};
const STORE = "aurum_lead_draft";

export function LeadForm({
  areas,
  propertyTypes,
  defaultIntent,
  defaultArea,
  listing,
  turnstileSiteKey,
  id = "enquire",
}: {
  areas: string[];
  propertyTypes: string[];
  defaultIntent?: Intent;
  defaultArea?: string;
  listing?: { slug: string; title: string };
  turnstileSiteKey?: string;
  id?: string;
}) {
  const [state, action, pending] = useActionState<LeadFormState, FormData>(submitLead, { ok: false });
  const [intent, setIntent] = useState<Intent>(defaultIntent ?? "buy");
  const [step, setStep] = useState(defaultIntent || listing ? 2 : 1);
  const [localErrors, setLocalErrors] = useState<Record<string, string>>({});
  const [code, setCode] = useState("+91");
  const [phoneLocal, setPhoneLocal] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const [attr, setAttr] = useState<Record<string, string | null>>({});

  const errors = { ...state.errors, ...localErrors };

  useEffect(() => setAttr(getAttribution()), []);

  // Restore a draft from this session (contact details only, never consent)
  useEffect(() => {
    try {
      const d = JSON.parse(sessionStorage.getItem(STORE) || "{}") as Record<string, string>;
      const f = formRef.current;
      if (!f) return;
      if (d.phone_local) setPhoneLocal(d.phone_local);
      for (const k of ["name", "email", "message"]) {
        const el = f.elements.namedItem(k) as HTMLInputElement | null;
        if (el && d[k] && !el.value) el.value = d[k];
      }
      if (d.code) setCode(d.code);
    } catch { /* ignore */ }
  }, []);

  // Jump back to the step with the first server-side error
  useEffect(() => {
    if (!state.errors) return;
    const first = Object.keys(state.errors)[0];
    const s = Number(Object.entries(STEP_FIELDS).find(([, f]) => f.includes(first))?.[0] ?? 3);
    setStep(s);
  }, [state]);

  const saveDraft = () => {
    const f = formRef.current;
    if (!f) return;
    const g = (n: string) => (f.elements.namedItem(n) as HTMLInputElement | null)?.value ?? "";
    try {
      sessionStorage.setItem(STORE, JSON.stringify({ name: g("name"), email: g("email"), phone_local: g("phone_local"), message: g("message"), code }));
    } catch { /* ignore */ }
  };

  const go = (n: number) => {
    setStep(n);
    requestAnimationFrame(() => topRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
  };

  const validateStep2 = () => {
    const f = formRef.current!;
    const e: Record<string, string> = {};
    if (intent === "nri" && !(f.elements.namedItem("country") as HTMLSelectElement).value) e.country = "Please choose where you live";
    if (intent === "sell" && !(f.elements.namedItem("property_type") as HTMLSelectElement).value) e.property_type = "Please choose the property type";
    setLocalErrors(e);
    return Object.keys(e).length === 0;
  };

  const onCountry = (country: string) => {
    const c = COUNTRY_CODES.find((x) => x.country.startsWith(country) || country.startsWith(x.country));
    if (c) setCode(c.code);
  };

  const intentMeta = useMemo(() => INTENTS.find((i) => i.id === intent)!, [intent]);
  const showBudget = intent !== "sell";
  const ttl = listing ? `Enquire about this property` : intentMeta.title;

  return (
    <div id={id} ref={topRef} className="scroll-mt-28 border border-hairline bg-parchment-glow">
      <div className="flex items-center justify-between gap-4 border-b border-hairline px-5 py-4 sm:px-7">
        <p className="eyebrow">{listing ? "Property enquiry" : "Enquiry"}</p>
        <div className="flex items-center gap-3">
        <span aria-hidden className="text-xs font-semibold tabular-nums tracking-[0.14em] text-muted">0{step} / 03</span>
        <ol aria-label="Progress" className="flex items-center gap-1.5">
          {[1, 2, 3].map((n) => (
            <li key={n} aria-current={n === step ? "step" : undefined} className={`h-0.5 w-6 transition-colors duration-300 sm:w-9 ${n <= step ? "bg-oxblood" : "bg-hairline"}`}>
              <span className="sr-only">Step {n} of 3</span>
            </li>
          ))}
        </ol>
        </div>
      </div>

      <form
        ref={formRef}
        onSubmit={(e) => {
          // Submit via a transition instead of the form action prop, so React doesn't reset
          // the fields when the server returns a validation error.
          e.preventDefault();
          const fd = new FormData(e.currentTarget);
          startTransition(() => action(fd));
        }}
        onChange={saveDraft}
        noValidate
        className="p-5 sm:p-7"
      >
        {/* hidden context */}
        <input type="hidden" name="intent" value={intent} />
        {listing && <input type="hidden" name="listing_slug" value={listing.slug} />}
        <input type="hidden" name="phone" value={`${code}${phoneLocal.replace(/\D/g, "").replace(/^0+/, "")}`} />
        {Object.entries(attr).map(([k, v]) => v && <input key={k} type="hidden" name={k} value={v} />)}
        <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
          <label>Company <input type="text" name="company" tabIndex={-1} autoComplete="off" /></label>
        </div>

        {/* STEP 1: intent */}
        <fieldset hidden={step !== 1}>
          <legend className="font-display text-3xl font-medium leading-tight sm:text-4xl">How can we help?</legend>
          <p className="mt-2 text-sm text-muted">Takes under a minute. We reply personally.</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {INTENTS.map((it) => (
              <button
                type="button"
                key={it.id}
                onClick={() => { setIntent(it.id); go(2); }}
                className={`group flex flex-col items-start gap-1.5 border p-5 text-left transition-colors hover:border-oxblood hover:bg-parchment ${intent === it.id ? "border-oxblood bg-parchment" : "border-hairline"}`}
              >
                <span className="flex w-full items-center justify-between font-display text-2xl font-medium">{it.title}<ArrowRight className="text-brass-text transition-transform group-hover:translate-x-0.5" /></span>
                <span className="text-sm text-muted">{it.body}</span>
              </button>
            ))}
          </div>
        </fieldset>

        {/* STEP 2: qualifiers */}
        <fieldset hidden={step !== 2}>
          <legend className="font-display text-3xl font-medium leading-tight sm:text-4xl">{ttl}</legend>
          {listing ? (
            <p className="mt-2 text-sm text-muted">{listing.title}</p>
          ) : (
            <button type="button" onClick={() => go(1)} className="inline-flex min-h-11 items-center text-sm text-oxblood underline underline-offset-2">Change</button>
          )}
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {intent === "nri" && (
              <Field label="Where do you live?" name="country" error={errors.country} full>
                <select name="country" className="field" defaultValue="" onChange={(e) => onCountry(e.target.value)}>
                  <option value="" disabled>Choose a country</option>
                  {COUNTRY_CODES.filter((c) => c.code !== "+91").map((c) => <option key={c.country}>{c.country}</option>)}
                  <option>Other</option>
                </select>
              </Field>
            )}
            {!listing && (
              <>
                <Field label={intent === "sell" ? "Property you're selling" : "Property type"} name="property_type" error={errors.property_type}>
                  <select name="property_type" className="field" defaultValue="">
                    <option value="">{intent === "sell" ? "Choose a type" : "Any type"}</option>
                    {propertyTypes.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </Field>
                <Field label={intent === "sell" ? "Where is it?" : "Preferred area"} name="area" error={errors.area}>
                  <select name="area" className="field" defaultValue={defaultArea ?? ""}>
                    <option value="">{intent === "sell" ? "Choose an area" : "Any area"}</option>
                    {areas.map((a) => <option key={a}>{a}</option>)}
                    <option>Elsewhere in Hyderabad</option>
                    <option>Bangalore</option>
                    <option>Chennai</option>
                  </select>
                </Field>
              </>
            )}
            {showBudget && (
              <Field label="Budget" name="budget" error={errors.budget}>
                <select name="budget" className="field" defaultValue="">
                  <option value="">Prefer not to say</option>
                  {BUDGETS.map((b) => <option key={b}>{b}</option>)}
                </select>
              </Field>
            )}
            <Field label={intent === "sell" ? "When do you want to sell?" : "When are you looking to buy?"} name="timeline" error={errors.timeline}>
              <select name="timeline" className="field" defaultValue="">
                <option value="">Not sure yet</option>
                {TIMELINES.map((t) => <option key={t}>{t}</option>)}
              </select>
            </Field>
          </div>
          <div className="mt-7 flex items-center justify-between gap-3">
            {!listing && !defaultIntent ? (
              <button type="button" onClick={() => go(1)} className="btn btn-outline"><ArrowLeft /> Back</button>
            ) : <span />}
            <button type="button" onClick={() => validateStep2() && go(3)} className="btn btn-primary">Continue <ArrowRight /></button>
          </div>
        </fieldset>

        {/* STEP 3: contact */}
        <fieldset hidden={step !== 3}>
          <legend className="font-display text-3xl font-medium leading-tight sm:text-4xl">How should we reach you?</legend>
          <p className="mt-2 text-sm text-muted">Your details go only to our team. No spam, ever.</p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <Field label="Full name" name="name" error={errors.name} required>
              <input name="name" autoComplete="name" className="field" required />
            </Field>
            <Field label="Email" name="email" error={errors.email} required>
              <input name="email" type="email" autoComplete="email" inputMode="email" className="field" required />
            </Field>
            <Field label="Phone or WhatsApp" name="phone" error={errors.phone} required full group>
              <div className="flex">
                <label className="sr-only" htmlFor={`${id}-code`}>Country code</label>
                <select id={`${id}-code`} value={code} onChange={(e) => setCode(e.target.value)} className="field w-auto shrink-0 border-r-0 pr-2">
                  {COUNTRY_CODES.map((c) => <option key={c.country} value={c.code}>{c.code} {c.short ?? c.country}</option>)}
                </select>
                <input
                  id={`${id}-phone`}
                  name="phone_local"
                  type="tel"
                  autoComplete="tel-national"
                  inputMode="tel"
                  aria-label="Phone number"
                  className="field min-w-0 flex-1"
                  required
                  value={phoneLocal}
                  onChange={(e) => setPhoneLocal(e.target.value)}
                />
              </div>
            </Field>
            <Field label="Best way to reach you" name="preferred_contact">
              <select name="preferred_contact" className="field" defaultValue="WhatsApp">
                {CONTACT_METHODS.map((m) => <option key={m}>{m}</option>)}
              </select>
            </Field>
            <Field label="Best time" name="preferred_time">
              <select key={intent} name="preferred_time" className="field" defaultValue={intent === "nri" ? "Evening (IST)" : "Any time"}>
                {CONTACT_TIMES.map((m) => <option key={m}>{m}</option>)}
              </select>
            </Field>
            <Field label="Anything else? (optional)" name="message" full>
              <textarea name="message" rows={3} className="field" placeholder={intent === "sell" ? "Size, project name, expected price…" : "Must-haves, preferred communities…"} />
            </Field>
          </div>

          <label className="mt-6 flex items-start gap-3 text-sm text-muted">
            <input type="checkbox" name="consent" className="mt-0.5 size-5 shrink-0 accent-oxblood" required />
            <span>
              I agree to Aurum Reality contacting me about my enquiry by phone, WhatsApp or email, as described in the{" "}
              <Link href="/privacy" className="text-oxblood underline underline-offset-2">privacy policy</Link>.
            </span>
          </label>
          {errors.consent && <p className="mt-2 text-sm text-danger">{errors.consent}</p>}

          {turnstileSiteKey && (
            <>
              <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />
              <div className="cf-turnstile mt-5" data-sitekey={turnstileSiteKey} data-theme="light" />
            </>
          )}

          {state.message && !state.ok && (
            <p role="alert" className="mt-5 border-l-2 border-danger bg-danger/5 px-4 py-3 text-sm text-ink">{state.message}</p>
          )}

          <div className="mt-7 flex items-center justify-between gap-3">
            <button type="button" onClick={() => go(2)} className="btn btn-outline"><ArrowLeft /> Back</button>
            <button type="submit" disabled={pending} className="btn btn-primary disabled:opacity-60">
              {pending ? "Sending…" : <>Send enquiry <Check /></>}
            </button>
          </div>
          <p className="mt-5 flex items-center gap-2 text-xs text-muted"><Globe width={14} height={14} className="text-brass-text" /> NRI? We schedule calls around your time zone.</p>
        </fieldset>
      </form>
    </div>
  );
}

function Field({
  label,
  name,
  error,
  required,
  full,
  group,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  required?: boolean;
  full?: boolean;
  group?: boolean;
  children: React.ReactNode;
}) {
  const Wrap = group ? "div" : "label";
  return (
    <Wrap className={`block ${full ? "sm:col-span-2" : ""}`} data-field={name} {...(group ? { role: "group", "aria-label": label } : {})}>
      <span className="field-label">
        {label}
        {required && <span className="text-oxblood"> *</span>}
      </span>
      {children}
      {error && <span className="mt-1.5 block text-sm text-danger">{error}</span>}
    </Wrap>
  );
}
