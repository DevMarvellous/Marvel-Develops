# Marvel Develops — Project Context & Session Handover

This file gives any AI agent or developer instant, complete context on this project so any new session can pick up without confusion or loss of state.

---

## 🚀 Live Production Details

- **Official Live Domain:** https://marveldevelops.com (connected via Cloudflare DNS + Vercel)
- **Vercel Mirror:** https://marveldevelops.vercel.app
- **Admin Email:** marveldevelops@gmail.com
- **WhatsApp Direct Line:** +2349030891731
- **GitHub Repository:** DevMarvellous/Marvel-Develops
- **Primary Founder & Author:** Marvellous Adepoju

---

## 🛠️ Tech Stack & Zero-Database Architecture

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS v4 (with Clash Display for headings, Inter for body)
- **Zero-Database Rationale:** Supabase was completely removed. There is NO external SQL database.
  - Sub-second performance for global crawlers and SEO.
  - Zero database downtime, zero connection pooling limits, zero monthly database bills.
- **Data Persistence Strategy:**
  - **Blog Stack Queue:** `data/blog-schedule.json` + `lib/blog-scheduler.ts` (manages automated daily drip & admin overrides).
  - **Custom Newsroom Articles:** `data/custom-news.json` + `lib/server/news-store.ts` (manages breaking/trending stories published via `/admin`).
  - **Media Uploads:** `/public/blog/`, `/public/news/`, `/public/work/` via `app/api/admin/upload-image/route.ts`.
- **AI Integrations:** Google Gemini (`@google/genai`) powers:
  - Global Assistant Chatbot (`/api/chat` + `components/chatbot/AssistantChat.tsx`)
  - AI Project Planner (`/api/planner` + `components/planner/ProjectPlanner.tsx`)
- **Email Delivery:** Nodemailer via Brevo SMTP (`smtp-relay.brevo.com:587`) for contact leads, AI planner summaries, and lead magnet captures.

---

## 🛡️ Cybersecurity Posture (Fully Hardened)

1. **Admin Authentication & Sessions:**
   - Handled in `lib/server/admin-auth.ts`.
   - Uses `crypto.timingSafeEqual` constant-time verification to prevent timing attack enumeration.
   - Generates cryptographic HMAC-SHA256 session signatures (`generateAdminSessionToken`) stored in `admin-session` cookies with `httpOnly: true`, `secure: true`, `sameSite: 'strict'`, `maxAge: 7 days`.
   - Password is NEVER stored in cookies.
   - `requireAdminAuth()` fails closed on all server actions and protected API endpoints.
2. **Anti-Brute Force Protection:**
   - 5 attempts per 15 minutes IP-based rate limiting on `/admin/login` (`app/admin/login/actions.ts`).
3. **Admin Media Uploader Defense:**
   - `app/api/admin/upload-image/route.ts` enforces HMAC auth, 10MB size limit, MIME/extension whitelisting (`.png`, `.jpg`, `.jpeg`, `.webp`, `.svg`), target folder whitelisting (`blog`, `news`, `work`), and path traversal neutralization with `path.basename` + regex character stripping.
4. **Denial-of-Wallet & Token Drain Defense:**
   - `/api/chat` and `/api/planner` protected by Zod character caps (1500–2000 chars), max history length limits (25–30 items), and dedicated rate-limiting buckets (20–25 requests per 2 mins).
5. **Universal Form Sanitization & Anti-Spam:**
   - `sanitizeText` exported from `lib/server/rate-limit.ts` strips HTML tags and brackets across all form submissions (`/contact`, `/lead-magnet`, `/planner/submit`, `/academy-register`).
   - Isolated rate-limit buckets (5 submissions / 10–15 min per IP) + bot honeypot fields.
6. **Enterprise HTTP Security Headers:**
   - Enforced in `next.config.mjs` for all routes:
     - `X-Frame-Options: DENY` (anti-clickjacking)
     - `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
     - `X-Content-Type-Options: nosniff`
     - `Referrer-Policy: strict-origin-when-cross-origin`
     - `Permissions-Policy: camera=(), microphone=(), geolocation=(), browsing-topics=()`
     - `X-XSS-Protection: 1; mode=block`
     - `X-DNS-Prefetch-Control: on`

---

## 📚 Core Modules & Features

### 1. Academy (`/academy`)
- Testimonials removed completely from UI.
- Direct checkout mounted with **"Enroll & Pay via Selar"** and **"Chat with Course Consultant"** on WhatsApp.
- Configured in `lib/academy-config.ts` (`ACADEMY_SELAR_URL` and `ACADEMY_CONSULTANT_WHATSAPP_URL`).
- Legacy registration form preserved in `components/academy/AcademyRegisterForm.tsx`.

### 2. Blog Engine & Dynamic Queue (`/blog` & `/blog/[slug]`)
- **60 full-length SEO articles** stored in flat catalogs:
  - `lib/blog.ts` (Articles #1–#5)
  - `lib/blog-articles-catalog.ts` (Articles #6–#15)
  - `lib/blog-catalog-batch2.ts` (Articles #16–#30)
  - `lib/blog-catalog-batch3.ts` (Articles #31–#45)
  - `lib/blog-catalog-batch4.ts` (Articles #46–#60)
- **Dynamic Stack Queue Engine (`lib/blog-scheduler.ts`):**
  - Releases 1 article/day automatically starting from anchor date (`2026-11-01`).
  - **"Publish All 60 Articles at Once"** toggle switch in `/admin`.
  - Manual per-article live/draft overrides and search filter in `/admin`.
- In-article lead magnet CTA + dedicated lead checklist page (`/special`).

### 3. Dedicated Newsroom Portal (`/news` & `/news/[slug]`)
- Breaking tech & regulatory news portal covering Nigerian and African tech ecosystems.
- Pulsing red live breaking news ticker (`components/news/BreakingNewsTicker.tsx`).
- Category tabs: All News, Fintech & Banking, Startups & Funding, AI & Innovation, Policy & Telecom, Big Tech.
- High-converting AdSense & sponsor banner slots (`components/news/NewsAdSlot.tsx`).
- Google News Schema.org `NewsArticle` JSON-LD on all story pages.
- Persistent custom news storage in `data/custom-news.json` via `lib/server/news-store.ts`.

### 4. Admin Dashboard (`/admin`)
- Accessible with `ADMIN_PASSWORD`.
- **Media & Cover Image Uploader:** Drag-and-drop cover uploader for `/public/blog`, `/public/news`, and `/public/work`.
- **Newsroom Editorial Desk:** Interactive form to publish breaking news live to `/news` in 3 clicks with zero code.
- **Blog Queue Manager:** Interactive status table, live search, 1-click "Publish All", and per-article overrides.

### 5. Portfolio & Case Studies (`/work` & `/work/[slug]`)
- Defined in `lib/portfolio.ts`.
- **Active Projects:**
  - `fraogo-operations-platform` (`/work/fraogo.png`)
  - `brandsor-brand-identity-platform` (`/work/brandsor.png`)
  - `faadey-couture-fashion-platform` (`/work/faadey.png`)
  - `harvester-church-website` (`/work/harvester.png`)
  - `automated-business-workflows-n8n` (`/blog/cover-n8n-automation.jpg` — published and live)
  - `rael-real-estate-tech` (`published: false` — hidden until client ships)

---

## 🔑 Required Production Environment Variables

Add these to Vercel (Settings → Environment Variables):

| Variable | Description |
|---|---|
| `ADMIN_PASSWORD` | Private password to log in at `/admin/login` |
| `ADMIN_AUTH_SECRET` | HMAC salt for session encryption |
| `GEMINI_API_KEY` | Google Gemini API key for chatbot & planner |
| `BREVO_SMTP_USER` | Brevo SMTP account user / email |
| `BREVO_SMTP_KEY` | Brevo SMTP API master key |
| `ADMIN_NOTIFICATION_EMAIL` | Lead notifications destination (`marveldevelops@gmail.com`) |
| `NEXT_PUBLIC_CALENDLY_URL` | Booking consultation link |
| `NEXT_PUBLIC_GA_ID` | Optional Google Analytics tag |

---

## ⚠️ Core Agent Guidelines (Safety Rules)

- **CRITICAL:** NEVER install new npm packages (e.g. via `npm install` or `npx`) without explicitly asking the user for permission first.
- **CRITICAL:** NEVER commit or push to git (`git commit` or `git push`) without explicitly telling the user first and getting their permission.
- Maintain documentation integrity and preserve all non-conflicting code comments.