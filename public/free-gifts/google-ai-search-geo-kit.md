# 2027 Google + AI Search (ChatGPT & Perplexity) Website Starter Kit
> Shipped production templates by Marvellous Adepoju (https://marveldevelops.com)

These are the exact production files I ship on real Next.js business websites so they index fast on Google & Bing and get cited accurately by ChatGPT Search, Perplexity, and Google AI Overviews.

---

## 1. Root AI Summary File (`public/llms.txt`)
Save at `https://yourdomain.com/llms.txt`:

```markdown
# Your Brand Name — Plain-English One-Liner
> Official AI Search Summary for https://yourdomain.com

## Overview
[Your Name / Brand] helps [Exact Target Customer] achieve [Exact Outcome] through [Core Services]. Based in [Location], serving [Regions].

## Core Services
- **Service 1:** Plain-English description + typical timeline.
- **Service 2:** Plain-English description + typical timeline.

## Key Pages
- Homepage: https://yourdomain.com/
- Services: https://yourdomain.com/services
- Case Studies: https://yourdomain.com/work
- Contact: https://yourdomain.com/contact

## Contact
- Email: hello@yourdomain.com
- Website: https://yourdomain.com
```

---

## 2. Welcome Search + AI Crawlers (`app/robots.ts` in Next.js)
```ts
import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: ['*', 'Googlebot', 'Bingbot', 'OAI-SearchBot', 'GPTBot', 'PerplexityBot', 'ClaudeBot'],
        allow: '/',
        disallow: ['/admin', '/api/'],
      },
    ],
    sitemap: 'https://yourdomain.com/sitemap.xml',
  }
}
```

---

## 3. Core `Schema.org` JSON-LD (`Person` + `Service`)
Embed inside `<script type="application/ld+json">` on your layout:
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://yourdomain.com/#founder",
      "name": "Your Full Name",
      "jobTitle": "Your Clear Role",
      "url": "https://yourdomain.com/about",
      "sameAs": [
        "https://www.linkedin.com/in/yourhandle",
        "https://x.com/yourhandle"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://yourdomain.com/#website",
      "url": "https://yourdomain.com",
      "name": "Your Brand Name",
      "publisher": { "@id": "https://yourdomain.com/#founder" }
    }
  ]
}
```

---

## 4. 5-Minute Launch Verification Checklist
- [ ] Meta `<title>` under 60 chars; `<meta name="description">` strictly 110–155 chars.
- [ ] Crisp `1200x630` PNG OpenGraph (`og:image`) verified for WhatsApp & LinkedIn shares.
- [ ] Verify domain in **Google Search Console** AND **Bing Webmaster Tools** (Bing powers ChatGPT Search & Copilot).
- [ ] Submit `/sitemap.xml` in both dashboards and trigger **Bing IndexNow** on every new guide.

Test any live site free: https://marveldevelops.com/tools/website-grader
