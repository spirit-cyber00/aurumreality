import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { SITE_URL } from "@/lib/env";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

// Headline serif. Upright only: the refresh deliberately avoids italics.
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Luxury Real Estate in Hyderabad, Bangalore & Chennai | Aurum Reality",
    template: "%s | Aurum Reality",
  },
  description:
    "Buyer and seller representation for luxury villas, plots, apartments and commercial property in Hyderabad, Bangalore and Chennai. Local and NRI clients.",
  applicationName: "Aurum Reality",
  formatDetection: { telephone: false },
  openGraph: { siteName: "Aurum Reality", locale: "en_IN", type: "website" },
};

export const viewport: Viewport = {
  themeColor: "#6F0111",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${manrope.variable} ${cormorant.variable}`}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
