"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";

export function TrackLead({ intent }: { intent: string }) {
  useEffect(() => {
    window.scrollTo(0, 0);
    track("Lead", { content_category: intent });
    try { sessionStorage.removeItem("aurum_lead_draft"); } catch { /* ignore */ }
  }, [intent]);
  return null;
}
