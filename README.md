# Marvel Develops

Marvel Develops is the software development and digital solutions brand of Marvellous Adepoju. This repository contains the production website at [marveldevelops.com](https://marveldevelops.com).

The site presents development services, selected work, resources, the Marvel Develops Academy, and tools that help prospective clients understand and plan digital projects.

## What the website includes

- Marketing pages for web development, custom software, automation, and AI integration services
- Portfolio and individual project case studies
- Blog, events, and educational resources
- Contact and enquiry flows
- AI-assisted project planning and on-site chat experiences
- Marvel Develops Academy information and enrolment links
- Administrative content tools

## Technology

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Radix UI / shadcn-style UI primitives
- Google Gemini integrations
- Brevo-powered email workflows (where configured)
- Vercel deployment

For the exact dependency versions and available scripts, see `package.json`.

## Local development

Requirements: a current Node.js LTS release and npm.

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Environment configuration

Copy `.env.example` to `.env.local` and provide the values required by the integrations you intend to run. Do not commit secrets or production credentials.

Some features depend on external services and will not work locally until their credentials and provider-side permissions are configured. Check the relevant integration code and environment variable names before setting them up.

## Quality checks

Run the scripts defined in `package.json` before submitting changes. At minimum, verify the production build and address TypeScript or lint errors rather than suppressing them.

## Deployment

The production site is deployed on Vercel from the repository's main branch. Changes should be reviewed and validated before they are merged into `main`.

## Ownership

© 2026 Marvel Develops. All rights reserved.
