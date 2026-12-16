import type { ReactNode } from "react";

export function PageTitle({ title, children, sub }: { title: string; sub?: string; children?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-4xl sm:text-5xl">{title}</h1>
        {sub && <p className="mt-1 text-sm text-muted">{sub}</p>}
      </div>
      {children}
    </div>
  );
}

export function Card({ title, children, className = "" }: { title?: string; children: ReactNode; className?: string }) {
  return (
    <section className={`border border-hairline bg-parchment-glow p-5 sm:p-6 ${className}`}>
      {title && <h2 className="mb-5 font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-brass-text">{title}</h2>}
      {children}
    </section>
  );
}

export function F({ label, hint, children, full }: { label: string; hint?: string; children: ReactNode; full?: boolean }) {
  return (
    <label className={`block ${full ? "sm:col-span-2" : ""}`}>
      <span className="field-label">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-muted">{hint}</span>}
    </label>
  );
}

export function Notice({ sp }: { sp: Record<string, string | undefined> }) {
  if (sp.saved) return <p role="status" className="mb-6 border-l-2 border-forest bg-forest/10 px-4 py-3 text-sm">Saved. The website is updated.</p>;
  if (sp.deleted) return <p role="status" className="mb-6 border-l-2 border-forest bg-forest/10 px-4 py-3 text-sm">Deleted.</p>;
  if (sp.error) return <p role="alert" className="mb-6 border-l-2 border-danger bg-danger/5 px-4 py-3 text-sm">{sp.error}</p>;
  return null;
}

export function Badge({ children, tone = "default" }: { children: ReactNode; tone?: "default" | "green" | "red" | "brass" }) {
  const t = {
    default: "border-hairline text-muted",
    green: "border-forest/40 bg-forest/10 text-forest",
    red: "border-oxblood/30 bg-oxblood/5 text-oxblood",
    brass: "border-brass bg-brass/15 text-oxblood-deep",
  }[tone];
  return <span className={`inline-block border px-2 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-[0.1em] ${t}`}>{children}</span>;
}
