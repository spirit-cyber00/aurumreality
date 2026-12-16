"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useState } from "react";
import { captureAttribution } from "@/lib/track";

const KEY = "aurum_consent";

/** Cookie consent. The Meta Pixel only loads after the visitor accepts. */
export function Consent({ pixelId }: { pixelId: string }) {
  const [state, setState] = useState<"unknown" | "granted" | "denied" | "loading">("loading");

  useEffect(() => {
    captureAttribution();
    try {
      const v = localStorage.getItem(KEY);
      setState(v === "granted" || v === "denied" ? v : "unknown");
    } catch {
      setState("unknown");
    }
  }, []);

  const choose = (v: "granted" | "denied") => {
    try { localStorage.setItem(KEY, v); } catch { /* ignore */ }
    setState(v);
  };

  return (
    <>
      {state === "granted" && pixelId && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${pixelId}');fbq('track','PageView');`}
        </Script>
      )}
      {state === "unknown" && pixelId && (
        <div role="dialog" aria-label="Cookie preferences" className="fixed inset-x-3 bottom-[4.5rem] z-50 border border-hairline bg-parchment-glow p-5 shadow-xl md:inset-x-auto md:bottom-6 md:left-6 md:max-w-md">
          <p className="text-sm leading-relaxed text-ink">
            We use cookies to measure our advertising and improve the site. Essential cookies are always on.{" "}
            <Link href="/privacy#cookies" className="text-oxblood underline underline-offset-2">Learn more</Link>
          </p>
          <div className="mt-4 flex gap-3">
            <button type="button" onClick={() => choose("granted")} className="btn btn-primary flex-1">Accept</button>
            <button type="button" onClick={() => choose("denied")} className="btn btn-outline flex-1">Essential only</button>
          </div>
        </div>
      )}
    </>
  );
}
