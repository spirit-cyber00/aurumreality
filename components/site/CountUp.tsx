"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Counts a leading number up from zero the first time it scrolls into view ("24h" → 0h … 24h).
 * Server HTML always holds the final value; values that aren't a plain number + suffix render as-is.
 */
export function CountUp({ value }: { value: string }) {
  const m = /^(\d+)(\D*)$/.exec(value.trim());
  const target = m ? Number(m[1]) : null;
  const suffix = m ? m[2] : "";
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || target === null || target === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Only animate numbers that start off-screen, so nothing visible ever jumps back to zero.
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    setN(0);
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1100;
        const step = (t: number) => {
          const p = Math.min(1, (t - start) / dur);
          setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      {n === null ? value : `${n}${suffix}`}
    </span>
  );
}
