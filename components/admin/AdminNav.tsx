"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ITEMS = [
  ["/admin", "Dashboard"],
  ["/admin/leads", "Leads"],
  ["/admin/listings", "Listings"],
  ["/admin/areas", "Areas"],
  ["/admin/events", "Events"],
  ["/admin/testimonials", "Testimonials"],
  ["/admin/settings", "Business details"],
  ["/admin/instagram", "Instagram"],
] as const;

export function AdminNav() {
  const p = usePathname();
  return (
    <nav aria-label="Admin" className="-mx-4 overflow-x-auto px-4 lg:mx-0 lg:overflow-visible lg:px-0">
      <ul className="flex gap-1 lg:flex-col">
        {ITEMS.map(([href, label]) => {
          const active = href === "/admin" ? p === href : p.startsWith(href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`block whitespace-nowrap px-3 py-2 text-sm ${active ? "bg-oxblood text-parchment" : "text-parchment/80 hover:bg-parchment/10"}`}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
