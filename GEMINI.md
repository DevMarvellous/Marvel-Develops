# GEMINI.md — Marvel Develops Project Context & Handover

This file gives Gemini (and any developer) instant, accurate context on **Marvel Develops** so every session can pick up smoothly without confusion or regressions.

---

## 🚀 Live Production & Brand Identity

- **Brand Positioning:** Personal software engineering & automation brand of **Marvellous Adepoju** (not a registered company named "Marvel" to avoid Marvel Studios trademark conflict).
- **Official Live Domain:** https://marveldevelops.com (Cloudflare DNS + Vercel)
- **Vercel Mirror:** https://marveldevelops.vercel.app
- **Admin Email:** marveldevelops@gmail.com
- **WhatsApp Direct Line:** +2349030891731
- **Social Profiles:**
  - LinkedIn: https://www.linkedin.com/in/marveldevelops
  - X: https://x.com/marveldevelops_
  - Instagram: https://instagram.com/marvel.develops
  - Substack: https://marveldevelops.substack.com
  - GitHub: https://github.com/DevMarvellous

---

## 🛠️ Tech Stack & Zero-Database Architecture

- **Framework:** Next.js 16 (App Router, Turbopack), React 19, TypeScript
- **Styling:** Tailwind CSS v4 (Plus Jakarta Sans / Inter / JetBrains Mono)
- **Zero-Database Rationale:** No external SQL database — sub-second performance, zero database bills, clean static generation for SEO.
- **AI Integrations:** Google Gemini (`@google/genai`) powers:
  - Global Assistant Chatbot (`/api/chat` + `components/chatbot/AssistantChat.tsx` — manual open only, no desktop auto-open)
  - AI Project Planner (`/api/planner` + `components/planner/ProjectPlanner.tsx`)
- **Email Delivery:** Nodemailer via Brevo SMTP (`smtp-relay.brevo.com:587`) for contact leads, AI planner summaries, and checklist lead magnet delivery.

---

## 🛡️ Cybersecurity Posture (Fully Hardened)

1. **Admin Authentication & Sessions (`lib/server/admin-auth.ts`):**
   - Constant-time password verification (`crypto.timingSafeEqual`).
   - HMAC-SHA256 signed `admin-session` cookies (`httpOnly`, `secure`, `sameSite: 'strict'`, 7-day maxAge).
   - `requireAdminAuth()` fails closed on all protected admin routes & server actions.
2. **Anti-Brute Force & Form Anti-Spam:**
   - IP rate limiting on `/admin/login` (5 attempts / 15 min) and all form/AI endpoints (`lib/server/rate-limit.ts`).
   - Universal HTML sanitization (`sanitizeText`) + honeypot fields across all forms.
3. **Enterprise HTTP Security Headers (`next.config.mjs`):**
   - `X-Frame-Options: DENY`, `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `X-XSS-Protection`, `X-DNS-Prefetch-Control`.

---

## 📚 Core Modules & Routes

### 1. Blog Engine (`/blog` & `/blog/[slug]`)
- **10 Curated Flagship Business Guides** (4 full sections each, plain English for paying business owners, realistic metrics, zero raw markdown asterisks):
  - Core 6 in `lib/blog.ts` + Extra 4 in `lib/blog-flagship-extra.ts`.
  - Thin draft batches (`blog-articles-catalog.ts`, `batch2–4`) are archived and excluded from `allStoredBlogPosts` & `sitemap.xml` to protect domain SEO authority.
- **Covers:** Real product screenshots (`/work/fraogo.png`, `/work/faadey.png`) + 8 bespoke non-AI branded SVG editorial covers (`public/blog/editorial-*.svg`). OG social previews safely use raster PNG/JPG.
- **Lead Magnet & Interactive Checklist (`/checklist`):** Free 15-point interactive Operations Audit with live score + Print/Save as PDF, wired into `BlogLeadMagnet.tsx` + Brevo email delivery + Substack cross-link.

### 2. SEO, Bing IndexNow & AI Search (GEO)
- **Bing IndexNow:** Verification key hosted at `public/aa4d1693aeb1428e92adb404d1b9113f.txt`; server engine in `lib/server/indexnow.ts`; admin trigger at `/api/admin/indexnow` + 1-click **"Ping Bing / IndexNow Now"** card in `/admin`.
- **AI Search (GEO):** `public/llms.txt` (`https://marveldevelops.com/llms.txt`) + `FAQPage` JSON-LD in `components/sections/FAQ.tsx` + AI crawlers (`Bingbot`, `OAI-SearchBot`, `GPTBot`, `PerplexityBot`, `ClaudeBot`) explicitly welcomed in `app/robots.ts`.
- **Retired `/news`:** Permanently 301-redirected (`/news` & `/news/*` → `/blog`) in `next.config.mjs`, removed from `Navbar`, `Footer`, `sitemap.ts`, and `/admin`.

### 3. Meta Ads Readiness & Dedicated Ad Landing Page (`/start`)
- **Zero-Overhead Meta Pixel (`components/analytics/MetaPixel.tsx` + `lib/analytics.ts`):** Loads 0 KB until `NEXT_PUBLIC_META_PIXEL_ID` is added in Vercel. Fires `PageView`, `Contact`, `Schedule`, and `Lead` events across WhatsApp, Consultation, Contact, Checklist, and `/start` (also synced to GA4 today).
- **Dedicated Ad Landing Page (`/start`):** Distraction-free mobile-first page (`noindex`, disallowed in `robots.txt`) on `marveldevelops.com/start` for cold Instagram/Facebook ad campaigns.
- **Live Events & Webinars Hub (`/events`):** Config-driven page (`lib/events-config.ts`) that switches seamlessly between `'waitlist'` and `'upcoming'` live workshop mode with Brevo lead delivery, WhatsApp VIP reminder, and Meta/GA4 `Lead` tracking.

### 4. Academy (`/academy`) & Portfolio (`/work`)
- **Academy:** Rolling admissions, direct Selar checkout + WhatsApp Course Consultant (`lib/academy-config.ts`).
- **Portfolio (`lib/portfolio.ts`):** `fraogo-operations-platform`, `faadey-couture-fashion-platform`, `brandsor-brand-identity-platform`, `harvester-church-website`, `automated-business-workflows-n8n` (live); `rael-real-estate-tech` (`published: false` until ready).

---

## 🔑 Environment Variables (Vercel → Settings → Environment Variables)

| Variable | Description |
|---|---|
| `ADMIN_PASSWORD` | Password for `/admin/login` |
| `ADMIN_AUTH_SECRET` | Optional HMAC salt for admin session cookies |
| `GEMINI_API_KEY` | Google Gemini API key for chatbot & planner |
| `BREVO_SMTP_USER` / `BREVO_SMTP_KEY` | Brevo SMTP credentials |
| `ADMIN_NOTIFICATION_EMAIL` | Lead destination (`marveldevelops@gmail.com`) |
| `NEXT_PUBLIC_CALENDLY_URL` | Free consultation Calendly link |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 ID |
| `NEXT_PUBLIC_META_PIXEL_ID` | *(Add when launching Meta Ads)* Activates Meta Pixel + event tracking |
| `NEXT_PUBLIC_META_DOMAIN_VERIFICATION` | *(Optional)* Meta Business Manager domain verification code |
| `NEXT_PUBLIC_BING_SITE_VERIFICATION` | *(Optional)* Bing `msvalidate.01` verification code |
| `INDEXNOW_KEY` | *(Optional override)* Defaults to `aa4d1693aeb1428e92adb404d1b9113f` |

---

## ⚠️ Core Agent Guidelines (Safety Rules)

- **CRITICAL:** NEVER install new npm packages (`npm install` / `npx`) without explicitly asking the user for permission first.
- **CRITICAL:** NEVER commit or push to git (`git commit` / `git push`) without explicitly telling the user first and getting their permission.
- Keep copy plain-English and business-owner focused — avoid heavy developer jargon or exaggerated metrics.
