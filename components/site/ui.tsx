import Link from "next/link";
import type { ReactNode } from "react";

export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output with "<" escaped so content can't break out of the script tag
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function SectionHead({
  eyebrow,
  title,
  intro,
  as: H = "h2",
  className = "",
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  as?: "h1" | "h2";
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={`flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${className}`}>
      <div className="max-w-2xl">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <H className={`mt-4 ${H === "h1" ? "display-lg" : "display-md"}`}>{title}</H>
        {intro && <div className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{intro}</div>}
      </div>
      {children}
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs text-muted">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((it, i) => (
          <li key={it.path} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden className="text-brass">/</span>}
            {i === items.length - 1 ? (
              <span aria-current="page" className="text-ink">{it.name}</span>
            ) : (
              <Link href={it.path} className="hover:text-oxblood">{it.name}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function NumberedList({ items }: { items: { title: string; body: string }[] }) {
  return (
    <ol className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((it, i) => (
        <li key={it.title} className="relative">
          <span aria-hidden className="num-outline block text-[5.5rem] lg:text-[7rem]">{String(i + 1).padStart(2, "0")}</span>
          <hr className="rule-brass mt-5 opacity-70" />
          <h3 className="mt-6 font-display text-3xl font-medium">{it.title}</h3>
          <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{it.body}</p>
        </li>
      ))}
    </ol>
  );
}

export function Faqs({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-hairline border-y border-hairline">
      {items.map((f) => (
        <details key={f.q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-medium [&::-webkit-details-marker]:hidden">
            {f.q}
            <span aria-hidden className="mt-1 text-brass transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className="mt-3 max-w-3xl leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
