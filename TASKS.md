# Marvel Develops — Setup, SEO & Growth Checklist

Last Updated: December 2026

---

## ✅ Completed Updates

### 1. Blog Overhaul, Editorial Covers & Real Lead Magnet (`/blog`, `/checklist`)
- [x] **Curated 10 High-Converting Flagship Guides**: Archived 51 thin draft stubs to protect Google/Bing domain authority; all 10 live guides have 4 complete plain-English sections, realistic metrics, and zero raw markdown asterisks.
- [x] **Unique Non-AI Editorial Covers**: Real client screenshots (`/work/fraogo.png`, `/work/faadey.png`) + 8 bespoke SVG editorial covers (`public/blog/editorial-*.svg`), with raster PNG/JPG fallback for WhatsApp/X/LinkedIn social previews.
- [x] **Interactive Audit Checklist (`/checklist`)**: Built the 15-point live-scoring Business Systems & Automation Audit with **Print / Save as PDF**, wired into `BlogLeadMagnet` and Brevo delivery email + Substack cross-link.
- [x] **Mobile Polish**: Single-row horizontally scrollable category pills on `/blog`.

### 2. SEO, Bing IndexNow & AI Search (GEO)
- [x] **Bing IndexNow Live**: Key hosted at `public/aa4d1693aeb1428e92adb404d1b9113f.txt` + 1-click **"Ping Bing / IndexNow Now"** card in `/admin` (verified `HTTP 202` + indexed cleanly on Bing).
- [x] **AI Search Boost Pack**: Added `public/llms.txt` (`https://marveldevelops.com/llms.txt`), `FAQPage` JSON-LD structured data in `components/sections/FAQ.tsx`, and welcomed `Bingbot`, `OAI-SearchBot`, `GPTBot`, `PerplexityBot`, and `ClaudeBot` in `app/robots.ts`.
- [x] **Meta Description Audit**: Tightened `/about`, `/academy`, `/work/[slug]`, and `/privacy` into Google & Bing's 120–160 character sweet spot.
- [x] **Retired `/news`**: Removed from Navbar, Footer, Sitemap, and `/admin`, with permanent 301 redirects (`/news` & `/news/*` → `/blog`).

### 3. Meta Ads Readiness, `/start` & Live Events (`/events`)
- [x] **Zero-Overhead Meta Pixel (`components/analytics/MetaPixel.tsx` + `lib/analytics.ts`)**: Loads 0 KB today; activates automatically when `NEXT_PUBLIC_META_PIXEL_ID` is added in Vercel. Tracks `PageView`, `Contact`, `Schedule`, and `Lead` (already tracking in GA4).
- [x] **Dedicated Ad Landing Page (`/start`)**: Distraction-free mobile-first landing page (`noindex`, disallowed in `robots.txt`) on `marveldevelops.com/start` for cold Instagram/Facebook ad campaigns.
- [x] **Reusable Live Events & Webinars Hub (`/events`)**: Controlled by `lib/events-config.ts` (`mode: 'waitlist'` now → flip to `'upcoming'` when date is locked). Captures leads via Brevo + 1-tap WhatsApp reminder.

### 4. Unified Social Profiles & Brand Positioning
- [x] **Personal Brand Positioning**: Positioned clearly as **Marvellous Adepoju (Marvel Develops)** across `GEMINI.md`, `llms.txt`, and metadata.
- [x] **Instagram**: `https://instagram.com/marvel.develops`
- [x] **X (Twitter)**: `https://x.com/marveldevelops_`
- [x] **LinkedIn**: `https://www.linkedin.com/in/marveldevelops`
- [x] **Substack**: `https://marveldevelops.substack.com`
- [x] **YouTube / TikTok / Facebook**: `@marveldevelops` / `marveldevelops`

---

## 🌍 Free SEO & Authority Registration Checklist (Do Manually)

You already have **Google Search Console** + **Bing Webmaster Tools + IndexNow** done. Register on these next for free high-authority backlinks, local visibility, and AI Search trust:

### Tier 1 — Search Engines & Maps (Highest Priority)
- [ ] **Google Business Profile** (`https://business.google.com`) — Set as a *Service-Area Business* (no public home address needed), link `https://marveldevelops.com`, and ask past clients (Fraogo, Faadey, Brandsor) for 5-star Google reviews.
- [ ] **Yandex Webmaster** (`https://webmaster.yandex.com`) — Verify `marveldevelops.com` and submit `https://marveldevelops.com/sitemap.xml` (already receives IndexNow pings).
- [ ] **Apple Business Connect** (`https://businessconnect.apple.com`) — Feeds Siri, Apple Maps, and Safari Spotlight search (especially strong for UK/US/diaspora iPhone users).

### Tier 2 — High-Authority Directories & Backlinks (Free)
- [ ] **Clutch.co** (`https://clutch.co`) — Create a free developer/consultant profile linking to `https://marveldevelops.com`.
- [ ] **GoodFirms.co** (`https://www.goodfirms.co`) — Free software developer profile & backlink.
- [ ] **Product Hunt** (`https://www.producthunt.com`) — Create your Maker profile linking to `marveldevelops.com`; later launch `/plan` (AI Project Planner) or `/checklist` as a free tool launch.
- [ ] **GitHub Profile (`github.com/DevMarvellous`)** — Set website URL to `https://marveldevelops.com` and add a clean profile README linking your portfolio and case studies.
- [ ] **LinkedIn Services & Featured Section** — Enable "Providing Services" on `linkedin.com/in/marveldevelops` and pin `marveldevelops.com`, `/checklist`, and `/plan` in Featured.
- [ ] **Cross-Post Blog Guides with Canonical URLs** — Repost your 10 flagship guides on **Substack**, **Medium**, and **Dev.to** with the Canonical URL pointing back to `https://marveldevelops.com/blog/<slug>`.
- [ ] **Direct Domain in Every Bio** — Put `https://marveldevelops.com` (or `/events` / `/start` during campaigns) directly in TikTok, Instagram, X, YouTube, and Substack bios (skip Linktree so authority flows straight to your domain).

---

## 🚀 Upcoming Website, Content & Marketing Tasks

### Next 1 Month — Trust, Proof & First Live Workshop
- [ ] **Ping Bing IndexNow After Deploy**: Open `https://marveldevelops.com/admin` and click **"Ping Bing / IndexNow Now"** so `/events` is indexed immediately.
- [ ] **Collect 2–3 Real Client Testimonials**: Short text or video quotes (with real name, role & business) from Fraogo, Faadey, Brandsor, or Harvester to add to the homepage and `/start`.
- [ ] **Personal-Brand Copy Polish**: Tighten remaining corporate "agency/we" phrasing on the Homepage & Work pages into confident founder-led copy where appropriate.
- [ ] **Transparent "Starting From" Pricing Guide Section**: Add a clean investment range section on the homepage to pre-qualify serious buyers.
- [ ] **Full Mobile Responsiveness Walkthrough**: Check `/`, `/work`, `/about`, `/academy`, `/plan`, `/events`, and `/start` at `375px` mobile width.
- [ ] **Launch First Free Live Workshop on `/events`**: Lock date/time & Zoom/YouTube Live link, then flip `mode: 'upcoming'` in `lib/events-config.ts`.
- [ ] **Pending Portfolio Assets**: Add `public/work/rael.png` and publish `rael-real-estate-tech` in `lib/portfolio.ts` when ready.

### In ~2 Months — Meta Ads Launch (Instagram & Facebook)
- [ ] **Verify Domain in Meta Business Manager**: Copy verification code and set `NEXT_PUBLIC_META_DOMAIN_VERIFICATION` in Vercel.
- [ ] **Activate Meta Pixel**: Paste your Pixel ID into `NEXT_PUBLIC_META_PIXEL_ID` in Vercel and redeploy (automatic `PageView`, `Lead`, `Contact`, and `Schedule` events activate immediately).
- [ ] **Point Cold Ads to `https://marveldevelops.com/start`**: Use `/start` for cold Instagram/Facebook campaigns and retarget website/blog visitors with Fraogo & Faadey proof videos.

---

## 🔑 Environment Variables & External Links Checklist

### External Links to Confirm
- [ ] **ACADEMY_SELAR_URL**: Confirm live Selar checkout URL in `lib/academy-config.ts`.
- [ ] **ACADEMY_WHATSAPP_GROUP_URL**: Confirm WhatsApp cohort community link.

### Vercel Production Environment Variables
| Variable Name | Purpose | Status |
| :--- | :--- | :--- |
| `ADMIN_PASSWORD` | Password for `/admin` (consider rotating to a strong secret in Vercel) | Required |
| `ADMIN_AUTH_SECRET` | Optional HMAC salt for admin session cookies | Recommended |
| `GEMINI_API_KEY` | Powers AI Assistant Chatbot & `/plan` Project Planner | Required |
| `BREVO_SMTP_USER` / `BREVO_SMTP_KEY` | Brevo SMTP email delivery | In use |
| `ADMIN_NOTIFICATION_EMAIL` | Destination email for leads (`marveldevelops@gmail.com`) | In use |
| `NEXT_PUBLIC_CALENDLY_URL` | Free consultation Calendly URL | In use |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 tag | In use |
| `NEXT_PUBLIC_META_PIXEL_ID` | Activates Meta Pixel + conversion events when ready for Meta Ads | Ready (set in ~2 mo) |
| `NEXT_PUBLIC_META_DOMAIN_VERIFICATION` | Meta Business Manager domain verification meta tag | Optional |
| `NEXT_PUBLIC_BING_SITE_VERIFICATION` | Optional Bing `msvalidate.01` meta tag | Optional |
| `INDEXNOW_KEY` | Optional override (defaults to `aa4d1693aeb1428e92adb404d1b9113f`) | Active |
