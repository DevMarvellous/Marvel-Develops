# Marvel Develops — Setup & Progress Checklist

Last Updated: November 2026

## ✅ Completed Updates (Latest Session)

### 1. About Page Clean-up (`/about`)
- [x] **Single Founder Spotlight**: Removed Ebunoluwa's profile, bio, and image. Page now purely highlights Marvellous Adepoju as Lead Architect & Founder.
- [x] **Schema.org JSON-LD `sameAs`**: Updated social handles across all profiles.

### 2. Evergreen Academy Portal (`/academy`)
- [x] **Date Constraints Removed**: Removed hardcoded past dates (August 17, 2026 / September 2026 early bird).
- [x] **Evergreen Cohort Messaging**: Updated badge to *"8 Weeks | Online | Rolling Admissions"* and *"Now Enrolling — Limited Spots"*.
- [x] **Cleaned Configuration**: Disabled outdated early-bird deadline in `lib/academy-config.ts` without breaking pricing calculations.

### 3. Unified Social Media Profiles
- [x] **Instagram**: Updated to `https://instagram.com/marveldevelops_`
- [x] **X (Twitter)**: Updated to `https://x.com/marveldevelops_`
- [x] **LinkedIn**: Confirmed `https://linkedin.com/in/marveldevelops`
- [x] **YouTube**: Added `https://youtube.com/@marveldevelops`
- [x] **TikTok**: Added `https://tiktok.com/@marveldevelops`
- [x] **Facebook**: Updated to `https://facebook.com/marveldevelops`
- [x] Integrated across Footer icons, mobile drawers, and JSON-LD structured data.

### 4. Blog Engine Unlock (`/blog`)
- [x] **Instant Publication**: Enabled `"publishAllAtOnce": true` in `data/blog-schedule.json`. All 60 SEO-engineered articles are now live and indexable.

### 5. Interactive Particle Swarm Background
- [x] **Canvas Animation Component**: Built `components/ui/ParticleSwarm.tsx` featuring interactive mouse reaction, subtle velocity drifting, and glowing constellation lines.
- [x] **Hero Integration**: Embedded in `components/sections/Hero.tsx` with responsive scaling for 60fps on both desktop and mobile.

---

## 🔑 Required Links & Environment Variables (For You to Provide/Set)

Keep this checklist handy to finalize production configs on Vercel:

### 1. External URLs to Provide
- [ ] **NEXT_PUBLIC_CALENDLY_URL**: Your specific Calendly booking link (currently defaults to `https://calendly.com/marvellousadepoju79/30min`).
- [ ] **ACADEMY_SELAR_URL**: Direct Selar product payment URL for the Academy cohort in `lib/academy-config.ts` (currently `https://selar.co`).
- [ ] **ACADEMY_WHATSAPP_GROUP_URL**: WhatsApp cohort community invite link.

### 2. Vercel Production Environment Variables
| Variable Name | Purpose | Status |
| :--- | :--- | :--- |
| `ADMIN_PASSWORD` | Passcode for `/admin` management dashboard | Required |
| `GEMINI_API_KEY` | Powers AI Assistant Chatbot & `/plan` Project Planner | Required |
| `RESEND_API_KEY` | Recommended replacement for Brevo (3,000 free emails/mo) | Recommended |
| `BREVO_SMTP_USER` | Current email transport user (if maintaining Brevo) | In use |
| `BREVO_SMTP_KEY` | Current email transport key (if maintaining Brevo) | In use |
| `ADMIN_NOTIFICATION_EMAIL` | Destination email for leads (`marveldevelops@gmail.com`) | In use |
| `NEXT_PUBLIC_CALENDLY_URL` | Custom Calendly URL | Optional |
