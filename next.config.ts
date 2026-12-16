import type { NextConfig } from "next";

const supabaseHost = process.env.NEXT_PUBLIC_SUPABASE_URL ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname : "*.supabase.co";

// Old site URLs → new URLs, so existing Google rankings and shared links keep working.
const oldListingSlugs: Record<string, string> = {
  "apartment-neopolis-nishada-09": "apartment-neopolis-nishada",
};

// Old Lovable sample listings that are no longer on the site: send them to the list rather than a 404.
const retiredListingSlugs = [
  "villa-kokapet-01", "plot-neopolis-02", "penthouse-jubilee-03", "commercial-fd-04", "plot-mokila-05", "apartment-banjara-06", "villa-narsingi-07", "apartment-gachibowli-08",
  "villa-kokapet", "villa-plot-neopolis", "penthouse-jubilee-hills", "office-floor-financial-district", "villa-plot-mokila", "apartment-banjara-hills", "villa-narsingi", "apartment-gachibowli",
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: supabaseHost, pathname: "/storage/v1/object/public/**" },
      { protocol: "https", hostname: "**.cdninstagram.com" },
      { protocol: "https", hostname: "**.fbcdn.net" },
    ],
  },
  async redirects() {
    return [
      ...Object.entries(oldListingSlugs).map(([from, to]) => ({ source: `/inventory/${from}`, destination: `/properties/${to}`, permanent: true })),
      ...retiredListingSlugs.flatMap((slug) => [
        { source: `/inventory/${slug}`, destination: "/properties", permanent: true },
        { source: `/properties/${slug}`, destination: "/properties", permanent: true },
      ]),
      { source: "/inventory", destination: "/properties", permanent: true },
      { source: "/inventory/:slug", destination: "/properties/:slug", permanent: true },
      { source: "/buying", destination: "/buy", permanent: true },
      { source: "/selling", destination: "/sell", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
