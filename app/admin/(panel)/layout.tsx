import Image from "next/image";
import Link from "next/link";
import { AdminNav } from "@/components/admin/AdminNav";
import { requireAdmin } from "@/lib/admin";
import { signOut } from "../login/actions";

export const dynamic = "force-dynamic";

export default async function Panel({ children }: { children: React.ReactNode }) {
  const { user } = await requireAdmin();
  return (
    <div className="lg:flex">
      <aside className="on-dark bg-oxblood-deep text-parchment lg:sticky lg:top-0 lg:flex lg:h-dvh lg:w-60 lg:shrink-0 lg:flex-col">
        <div className="flex items-center justify-between px-4 py-4 lg:block lg:px-5 lg:py-6">
          <Link href="/admin"><Image src="/brand/logo-light.svg" alt="Aurum Reality admin" width={130} height={37} className="h-8 w-auto" /></Link>
          <Link href="/" target="_blank" className="text-xs text-brass underline underline-offset-2 lg:mt-3 lg:block">View website ↗</Link>
        </div>
        <div className="px-4 pb-3 lg:flex-1 lg:px-3">
          <AdminNav />
        </div>
        <form action={signOut} className="hidden border-t border-parchment/10 px-5 py-4 text-xs text-parchment/60 lg:block">
          <p className="truncate">{user.email}</p>
          <button className="mt-2 text-brass underline underline-offset-2">Sign out</button>
        </form>
      </aside>
      <div className="min-w-0 flex-1 px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
        {children}
        <form action={signOut} className="mt-16 text-xs text-muted lg:hidden">
          Signed in as {user.email} · <button className="text-oxblood underline">Sign out</button>
        </form>
      </div>
    </div>
  );
}
