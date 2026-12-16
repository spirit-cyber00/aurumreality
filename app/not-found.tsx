import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: { absolute: "Page not found | Aurum Reality" }, robots: { index: false } };

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-parchment px-4 text-center">
      <Link href="/" aria-label="Aurum Reality, home"><Image src="/brand/logo-dark.svg" alt="Aurum Reality" width={160} height={45} className="h-10 w-auto" /></Link>
      <p className="eyebrow mt-12">404</p>
      <h1 className="mt-4 text-4xl font-medium">This page has moved or no longer exists.</h1>
      <p className="mt-4 max-w-md text-muted">The property may have been sold or the link may be out of date.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/properties" className="btn btn-primary">View current properties</Link>
        <Link href="/contact" className="btn btn-outline">Contact us</Link>
      </div>
    </div>
  );
}
