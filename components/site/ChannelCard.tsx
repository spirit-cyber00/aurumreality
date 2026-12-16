"use client";

import { useEffect, useState } from "react";
import { WhatsApp } from "./icons";

const KEY = "aurum_channel_dismissed";

/** Inline (not a popup) invite to the WhatsApp channel. Remembers dismissal. */
export function ChannelCard({ url }: { url: string }) {
  const [hidden, setHidden] = useState(true);
  useEffect(() => {
    try { setHidden(localStorage.getItem(KEY) === "1"); } catch { setHidden(false); }
  }, []);
  if (hidden || !url) return null;
  return (
    <aside className="container-x">
      <div className="flex flex-col gap-4 border border-hairline bg-parchment-glow p-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-start gap-3 text-sm">
          <WhatsApp className="mt-0.5 shrink-0 text-forest" />
          <span><strong className="font-semibold">Off-market listings first.</strong> Join our WhatsApp channel for new inventory and market notes from Hyderabad, Bangalore and Chennai.</span>
        </p>
        <div className="flex shrink-0 gap-2">
          <a href={url} target="_blank" rel="noopener" className="btn btn-primary">Join channel</a>
          <button type="button" className="btn btn-outline" onClick={() => { try { localStorage.setItem(KEY, "1"); } catch {} setHidden(true); }}>
            Not now
          </button>
        </div>
      </div>
    </aside>
  );
}
