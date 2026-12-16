# Aurum Reality

The website for **Aurum Reality**, a luxury real-estate advisory working across Hyderabad, Bangalore and Chennai.

Live at **[www.aurumreality.com](https://www.aurumreality.com)**.

Built with Next.js 15 (App Router), React 19, Tailwind CSS v4 and Supabase (database, admin login and photo storage), hosted on Vercel.

---

## What the site has

### Public pages

| Page | What it does |
|---|---|
| **Home** (`/`) | Oxblood hero with the city skyline, the services (Buy, Sell, NRI, Advisory), featured properties, areas, key figures, founder note, testimonials, any upcoming event, the Instagram feed and an enquiry form. |
| **Properties** (`/properties`) | Every published listing, with filters for city, area, property type and status (Available, Ready to move, EOI, Under offer, Sold). Filters are built from the live data, so empty options never show. |
| **Property page** (`/properties/[slug]`) | Photo gallery (portrait brochure images display whole over a blurred backdrop), key facts (configuration, size, possession, RERA number when set), description, highlights, a "Book a viewing" enquiry pre-filled with the property, a quick call-back form, a WhatsApp message pre-filled with the property name, related listings, and a social share image generated for each listing. |
| **Areas** (`/areas`) | An index of the micro-markets grouped by city: Neopolis, Financial District, Jubilee Hills, Narsingi and Kompally (Hyderabad), Whitefield (Bangalore), Sholinganallur and the East Coast Road (Chennai). Only areas with listings appear. |
| **Area page** (`/areas/[slug]`) | An introduction to the neighbourhood, highlights, the properties there, FAQs and an enquiry form pre-filled with the area. Photos carry a credit line where needed. |
| **Buy, Sell, NRI** (`/buy`, `/sell`, `/nri`) | Service pages covering the process, what Aurum checks (approvals, RERA, title), FAQs, and an enquiry form already set to that intent. |
| **About** (`/about`) | Founder, approach, figures and the TS-RERA agent registration number. |
| **Contact** (`/contact`) | Phone, WhatsApp, email, office, hours, map link and the full enquiry form. |
| **Thank you** (`/thank-you`) | Shown after an enquiry: next steps, response time, a WhatsApp shortcut and related listings. |
| **Privacy and Terms** (`/privacy`, `/terms`) | Covers analytics and the Meta Pixel, cookie consent and rights under India's DPDP Act 2023. |

### Enquiries and sales funnel

- **Step-by-step enquiry form.** Visitors choose an intent (Buy, Sell, Invest from abroad, Advisory), answer a few questions tailored to it (area, type, budget, timeline, country), then leave their contact details and how and when they'd like to be reached. Progress is kept if they leave the page part-way.
- **Context everywhere.** Forms on property, area and service pages are pre-filled, so the lead arrives with the right property, area or intent attached.
- **Quick call-back** form (name and phone) on property pages.
- **WhatsApp** links with a pre-written message naming the page or property.
- **Mobile action bar** (Call, WhatsApp, Enquire) fixed to the bottom of the screen on phones.
- **Lead delivery.** Every enquiry is saved to the database, emailed to the team (Resend) with one-tap reply links, acknowledged by email to the visitor, and added as a row in a Google Sheet. The campaign (UTM), referrer and landing page are recorded with each lead.
- **Spam protection.** A hidden honeypot field, Cloudflare Turnstile and rate limiting.

### Admin panel (`/admin`)

Sign-in is by email and password, and only allowlisted emails get access.

- **Dashboard.** New leads and listings by status.
- **Leads.** An inbox with filters by status and intent, notes, one-click call, WhatsApp or email, and CSV export.
- **Listings.** Create, edit, publish or unpublish, feature, reorder, set status, upload and arrange photos, and add SEO titles and descriptions.
- **Areas.** Introduction, body, highlights, photo and photo credit for each area.
- **Testimonials and Events.** Events hide themselves automatically once their end date passes.
- **Business details.** Phone, WhatsApp, email, office, hours, RERA number, founder details, social links, hero text and the home-page figures, all used across the site.
- **Instagram.** A one-time "Connect Instagram" button. After that the latest posts sync daily and the access token renews itself.

Every save in the admin updates the live site straight away.

### SEO

- Every page is rendered on the server, with its own title, description and canonical URL on `www.aurumreality.com`.
- Structured data (JSON-LD) for the business (real-estate agent, with the RERA number), website, breadcrumbs, listings, FAQs and the founder.
- `sitemap.xml` and `robots.txt` are generated automatically; the admin and API are excluded from search.
- Share images are generated for the home page and each listing.
- Old URLs from the previous site (`/inventory/...` and retired listings) redirect to the right new pages, so existing search rankings carry over.
- Fast by design: optimised images (AVIF and WebP), self-hosted fonts and very little JavaScript.

### Design

- The original oxblood, brass and parchment palette, with Manrope for text and Cormorant Garamond (upright) for display headings. Colour tokens are in `app/globals.css`.
- Responsive from small phones to large desktops, with a mobile menu, swipeable galleries and large touch targets.
- Light scroll animations only, and they respect the visitor's reduced-motion setting.
- Cookie consent banner; the Meta Pixel loads only after consent.

---

## Project structure

| Path | What it is |
|---|---|
| `app/(site)/` | Public pages |
| `app/admin/` | Admin panel |
| `app/actions/lead.ts` | Enquiry handling: validation, spam checks, saving, email and Google Sheet |
| `app/api/instagram/`, `app/api/cron/instagram/` | Instagram connection and the daily sync |
| `app/sitemap.ts`, `app/robots.ts`, `app/manifest.ts` | Search engine and app metadata |
| `components/site/` | Public page sections and UI |
| `components/lead/` | Enquiry and call-back forms |
| `components/admin/` | Admin forms and photo manager |
| `lib/data.ts` | All public data reads (cached, refreshed when the admin saves) |
| `lib/seo.ts` | Page metadata and structured data |
| `lib/format.ts` | Prices, sizes, headings and WhatsApp text |
| `lib/cities.ts` | Cities served and their states |
| `lib/seed.ts` | Starting content, used for local preview without a database and by `scripts/seed.mts` |
| `supabase/migrations/` | Database schema, security rules and storage, applied in number order |
| `public/images/` | Optimised hero, listing, area and service images |
| `next.config.ts` | Image settings and old-URL redirects |
| `vercel.json` | Daily Instagram sync schedule |

## Running locally

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:3000. Without Supabase keys the public site runs on the content in `lib/seed.ts`, and enquiries are printed to the terminal instead of being saved. The admin panel needs Supabase.

## Configuration

Copy `.env.example` to `.env.local` and fill in the values. Never commit `.env.local`.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | The canonical site address (`https://www.aurumreality.com`) |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase publishable key (`sb_publishable_…`) |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase secret key (`sb_secret_…`), server only, never expose |
| `RESEND_API_KEY`, `LEAD_EMAIL_FROM`, `LEAD_EMAIL_TO` | Lead emails through Resend (verify the sending domain first) |
| `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY`, `GOOGLE_SHEET_ID`, `GOOGLE_SHEET_RANGE` | Google Sheet for leads; share the sheet with the service account as Editor |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile spam protection (recommended) |
| `IP_HASH_SALT` | Any random string, used to rate-limit without storing IP addresses |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta Pixel, loaded only after cookie consent |
| `INSTAGRAM_APP_ID`, `INSTAGRAM_APP_SECRET` | Meta app with "Instagram API with Instagram Login" |
| `CRON_SECRET` | Random string that protects the daily Instagram sync |

## Setting up from scratch

1. **Supabase.** Create a project (Mumbai, `ap-south-1` region) and run the files in `supabase/migrations/` in number order. Add admin emails with `insert into public.admin_emails (email) values ('name@example.com');`.
2. **First admin and content.** In Supabase, go to Authentication, then Users, and add the admin's email with a password. Then load the starting content:
   ```bash
   ADMIN_EMAIL=name@example.com node --env-file=.env.local scripts/seed.mts
   ```
3. **Lead emails.** Create a Resend account, verify the domain and set the three email variables.
4. **Google Sheet.** In Google Cloud, enable the Sheets API, create a service account and a key, create a sheet with a tab named `Leads` and share it with the service account email.
5. **Instagram.** The account must be a Business or Creator account. Create a Meta app, add Instagram with "API setup with Instagram login", and add the redirect URL `https://www.aurumreality.com/api/instagram/callback`. Then click **Admin → Instagram → Connect Instagram**.
6. **Vercel.** Import the project, add the environment variables and deploy. Under Domains, make `www.aurumreality.com` primary and redirect `aurumreality.com` to it.
7. **Google Search Console.** Verify the domain and submit `https://www.aurumreality.com/sitemap.xml`.

## Credits

Some area photos are from Wikimedia Commons under Creative Commons licences. Each is credited on its area page. Project images are based on the developers' brochures.

© Aurum Reality. All rights reserved.
