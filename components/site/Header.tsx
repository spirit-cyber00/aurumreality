"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Close, Menu, Phone, WhatsApp } from "./icons";

export const NAV = [
  { href: "/properties", label: "Properties" },
  { href: "/buy", label: "Buy" },
  { href: "/sell", label: "Sell" },
  { href: "/nri", label: "NRI" },
  { href: "/areas", label: "Areas" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

/** Routes whose first section is a dark hero; the header sits transparent over it until scrolled. */
const DARK_HERO = /^\/(?:$|buy$|sell$|nri$|areas\/[^/]+$)/;

export function Header({
  phone,
  telHref,
  waHref,
}: {
  phone: string;
  telHref: string;
  waHref: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const overHero = DARK_HERO.test(pathname) && !scrolled && !open;
  const active = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,color] duration-300 ${
          overHero
            ? "border-parchment/10 bg-transparent text-parchment"
            : `bg-parchment/95 text-ink backdrop-blur supports-[backdrop-filter]:bg-parchment/85 ${scrolled ? "border-hairline" : "border-transparent"}`
        }`}
      >
        <div className="container-x flex h-16 items-center justify-between gap-6 lg:h-20">
          <Link href="/" aria-label="Aurum Reality, home" className="shrink-0">
            <Image
              src={overHero ? "/brand/logo-light.svg" : "/brand/logo-dark.svg"}
              alt="Aurum Reality"
              width={150}
              height={43}
              priority
              className="h-9 w-auto lg:h-10"
            />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-7 text-[0.8125rem] font-medium">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={active(n.href) ? "page" : undefined}
                    className={`relative py-2 transition-colors ${overHero ? "hover:text-brass-soft" : "hover:text-oxblood"} ${
                      active(n.href)
                        ? `${overHero ? "text-brass-soft" : "text-oxblood"} after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-brass`
                        : ""
                    }`}
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={telHref}
              className={`hidden items-center gap-2 px-3 text-sm font-medium xl:inline-flex ${overHero ? "hover:text-brass-soft" : "hover:text-oxblood"}`}
            >
              <Phone className={overHero ? "text-brass" : "text-brass-text"} />{" "}
              {phone}
            </a>
            <Link
              href="/contact#enquire"
              className={`btn hidden sm:inline-flex ${overHero ? "btn-brass" : "btn-primary"}`}
            >
              Enquire
            </Link>
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? (
                <Close width={22} height={22} />
              ) : (
                <Menu width={22} height={22} />
              )}
            </button>
          </div>
        </div>
      </header>
      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-parchment lg:hidden"
        >
          <nav
            aria-label="Mobile"
            className="container-x flex min-h-full flex-col py-6"
          >
            <ul className="divide-y divide-hairline border-y border-hairline">
              {NAV.map((n, i) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className="flex items-baseline gap-4 py-4 font-display text-3xl font-medium"
                  >
                    <span className="eyebrow w-8 font-sans">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className={active(n.href) ? "text-oxblood" : ""}>
                      {n.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-auto grid gap-3 pt-8 pb-safe">
              <Link href="/contact#enquire" className="btn btn-primary">
                Send an enquiry
              </Link>
              <div className="grid grid-cols-2 gap-3">
                <a href={telHref} className="btn btn-outline">
                  <Phone /> Call
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener"
                  className="btn btn-outline"
                >
                  <WhatsApp /> WhatsApp
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
