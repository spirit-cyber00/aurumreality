"use client";

type Fbq = (...args: unknown[]) => void;
declare global {
  interface Window { fbq?: Fbq }
}

/** Fires a Meta Pixel standard event, only if the pixel was loaded (i.e. the visitor consented). */
export function track(event: "Lead" | "Contact" | "ViewContent" | "Schedule", params?: Record<string, unknown>) {
  try {
    window.fbq?.("track", event, params);
  } catch {
    /* ignore */
  }
}

const ATTR_KEY = "aurum_attr";
/** Store first-touch attribution (UTM, referrer, landing page) for the session. */
export function captureAttribution() {
  try {
    if (sessionStorage.getItem(ATTR_KEY)) return;
    const u = new URL(window.location.href);
    sessionStorage.setItem(
      ATTR_KEY,
      JSON.stringify({
        utm_source: u.searchParams.get("utm_source"),
        utm_medium: u.searchParams.get("utm_medium"),
        utm_campaign: u.searchParams.get("utm_campaign"),
        referrer: document.referrer || null,
        landing_page: u.pathname + u.search,
      }),
    );
  } catch {
    /* storage unavailable */
  }
}
export function getAttribution(): Record<string, string | null> {
  try {
    return JSON.parse(sessionStorage.getItem(ATTR_KEY) || "{}");
  } catch {
    return {};
  }
}
