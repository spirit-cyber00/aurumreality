// Client-safe lead form options (no zod), shared by the form and server validation.
export const BUDGETS = ["Under ₹3 Cr", "₹3–6 Cr", "₹6–10 Cr", "₹10–20 Cr", "₹20 Cr+"] as const;
export const TIMELINES = ["Immediately", "Within 3 months", "3–6 months", "6–12 months", "Just exploring"] as const;
export const CONTACT_METHODS = ["WhatsApp", "Phone call", "Email", "Video call"] as const;
export const CONTACT_TIMES = ["Morning (IST)", "Afternoon (IST)", "Evening (IST)", "Weekend", "Any time"] as const;
