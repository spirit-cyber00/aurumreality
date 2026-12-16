import type { Metadata } from "next";

export const metadata: Metadata = { title: { absolute: "Admin | Aurum Reality" }, robots: { index: false, follow: false } };

export default function AdminRoot({ children }: { children: React.ReactNode }) {
  return <div className="min-h-dvh bg-parchment">{children}</div>;
}
