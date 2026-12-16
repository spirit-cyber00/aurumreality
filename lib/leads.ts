import { z } from "zod";
import { LEAD_INTENTS } from "./types";
import { BUDGETS, CONTACT_METHODS, CONTACT_TIMES, TIMELINES } from "./lead-options";

export { BUDGETS, CONTACT_METHODS, CONTACT_TIMES, TIMELINES };


export const INTENT_LABEL: Record<(typeof LEAD_INTENTS)[number], string> = {
  buy: "Buying",
  sell: "Selling",
  nri: "NRI investing",
  advisory: "Advisory",
  callback: "Callback request",
};

const opt = z
  .string()
  .trim()
  .max(500)
  .optional()
  .transform((v) => (v ? v : null));

export const leadSchema = z
  .object({
    intent: z.enum(LEAD_INTENTS),
    listing_slug: opt,
    property_type: opt,
    area: opt,
    budget: opt,
    timeline: opt,
    country: opt,
    name: z.string().trim().min(2, "Please enter your name").max(120),
    email: z
      .string()
      .trim()
      .max(200)
      .optional()
      .transform((v) => (v ? v : null))
      .refine((v) => !v || z.email().safeParse(v).success, "Please enter a valid email"),
    phone: z
      .string()
      .trim()
      .transform((v) => v.replace(/[^\d+]/g, ""))
      .refine((v) => /^\+?\d{8,15}$/.test(v), "Please enter a valid phone number with country code"),
    preferred_contact: opt,
    preferred_time: opt,
    message: z
      .string()
      .trim()
      .max(3000)
      .optional()
      .transform((v) => (v ? v : null)),
    consent: z.literal("on", { error: "Please agree so we can contact you" }).transform(() => true),
    utm_source: opt,
    utm_medium: opt,
    utm_campaign: opt,
    referrer: opt,
    landing_page: opt,
  })
  .superRefine((v, ctx) => {
    if (v.intent !== "callback" && !v.email) {
      ctx.addIssue({ code: "custom", path: ["email"], message: "Please enter your email" });
    }
  });

export type LeadInput = z.output<typeof leadSchema>;

export type LeadFormState = {
  ok: boolean;
  errors?: Partial<Record<string, string>>;
  message?: string;
};
