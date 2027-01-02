# The "Unvibe" Anti-AI-Slop Frontend Engineering Spec

> **By Marvellous Adepoju — Marvel Develops** (`https://marveldevelops.com`)  
> Use this spec directly inside your coding agent (`GEMINI.md`, `SKILL.md`, or system prompt) to force AI-built websites and web apps to stop looking like generic templates.

---

## Pre-Build Gate (Run Before Writing Any CSS or JSX)

1. Write **one sentence** defining visual quality for this exact project (e.g., *"Reads like an architectural monograph and operates one-handed on mobile data."*). Every layout tradeoff is settled against that line.
2. List the concrete jobs the page must perform for its real visitor. Delete, merge, or rename sections until every block has exactly one job.
3. Derive typography, surface contrast, density, corner radii, and motion curve from the **subject matter** — never reuse the last project's shell.

---

## The 11 Strict Anti-Template House Rules

| # | Rule | What to Ban | What to Ship Instead |
|---|---|---|---|
| 1 | **No middot pills** | `Design · Code · AI` badge rows joined by `·` or `•` | Put metadata in running prose, figure captions, table rows, or margin notes |
| 2 | **No eyebrow labels** | Small uppercase letter-spaced labels above headings (`OUR MISSION`, `FEATURES`) | Let the heading stand alone; move context into the heading or opening sentence |
| 3 | **Purposeful in-text highlighting** | Random bolding, yellow marker spans, colored keywords, gradient text | Tie one subtle highlight mechanism to the domain (typeface shift, proof mark, underline rule) |
| 4 | **No decorative thick left borders** | `border-l-4` stripes on random cards, alerts, quotes, or list items | Use typographic scale, hanging quotes, indentation, or tonal surface shift |
| 5 | **Cut redundant horizontal rules** | `<hr>` or `border-b` between every section and every list item | Separate blocks with vertical rhythm, scale contrast, and background shifts; keep lines for tables/forms |
| 6 | **No overused grotesque or serif fonts** | Inter, Roboto, Poppins, Montserrat, Open Sans, Lato, Archivo, DM Sans, Manrope, Plus Jakarta Sans, Space Grotesk, Geist, Funnel, Instrument Serif, Playfair Display, Fraunces | Pick subject-appropriate faces, self-host or load with `font-display: swap`, and preload the display face |
| 7 | **Verified WCAG 2.2 AA contrast** | Warm beige/cream/terracotta defaults and eyeballed low-contrast grey text | Body text **≥ 4.5:1**, large text (24px+ or 18.66px+ bold) **≥ 3:1**, UI borders/focus rings **≥ 3:1** — compute ratios |
| 8 | **No gradients or glow blobs** | `linear-gradient` backgrounds/text, blurred orb blobs, neon borders | Flat color fields, photography, surface texture, and strong typographic hierarchy (flat scrims over photos) |
| 9 | **Subtle, reduced-motion-safe animation** | Bouncing icons, endless pulsing dots, heavy parallax, >16px slides | **150–400ms**, eased, `transform` and `opacity` only, `≤ 16px` travel, full `prefers-reduced-motion: reduce` support |
| 10 | **No decorative numbering** | Floating `01 / 02 / 03` badges on feature cards and marketing sections | Let grid position and hierarchy communicate order; reserve numbers for real sequences (steps, clauses) |
| 11 | **Restrained single primary color** | Painting headings, icons, links, borders, and badges all in brand accent | Keep 85–90% of the viewport neutral; spend the primary accent on the one action or focus that matters |

### Additional AI Tells to Strip Immediately
- Identical centered hero → 2 buttons → logo strip → 3 equal icon cards → testimonial carousel → 3-tier pricing grid (`"Most Popular"`).
- Emojis as UI icons, sparkle icons on every "AI" button, glassmorphism cards over blobs, heavy soft drop shadows, `rounded-2xl` on every element.

---

## Minimal CSS Design Token Starter (Flat, AA-Safe, Reduced-Motion Ready)

```css
:root {
  /* Neutrals (approx 90% of UI) */
  --surface-page: #f8fafc;
  --surface-card: #ffffff;
  --ink-primary: #0f172a;   /* 17.4:1 on #ffffff */
  --ink-secondary: #334155; /* 10.3:1 on #ffffff */
  --ink-muted: #475569;     /*  7.5:1 on #ffffff (passes AA) */
  --rule-hairline: #cbd5e1;

  /* Single restrained primary accent */
  --accent: #1d4ed8;        /*  6.7:1 on #ffffff (passes AA) */
  --accent-ink: #ffffff;

  /* Motion constraints */
  --ease-ui: cubic-bezier(0.22, 1, 0.36, 1);
  --dur-fast: 160ms;
  --dur-base: 260ms;
}

.interactive-control {
  transition: transform var(--dur-fast) var(--ease-ui),
              opacity var(--dur-fast) var(--ease-ui),
              background-color var(--dur-fast) var(--ease-ui);
}

.interactive-control:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

---

## Audit Mode Prompt (Paste Into Any Coding Agent)

```text
Audit this page against the 11 Unvibe anti-template rules and WCAG 2.2 AA contrast.
Do NOT rewrite the whole file blindly.
Return a strict table of concrete defects using the format:
  where (file + line/selector) — rule violated — exact change to make
Flag any:
- middot pills, uppercase eyebrow labels, decorative 01/02/03 numbering
- gradients, glow blobs, glassmorphism, or border-l-4 decorative stripes
- overused fonts (Inter, Poppins, Space Grotesk, Geist, Instrument Serif, Playfair, Fraunces)
- text/background pairs failing 4.5:1 (body) or 3:1 (large text & UI controls)
- animations exceeding 400ms, moving >16px, or missing prefers-reduced-motion
```

---

## Drop-In `GEMINI.md` / `SKILL.md` Rules Block

```markdown
## Frontend Anti-Slop Rules (Unvibe)
- No middot pills (`A · B · C`), no uppercase eyebrow labels above headings, no decorative `01/02/03` numbering.
- No CSS gradients, glowing blur blobs, glassmorphism cards, emoji UI icons, or decorative thick left borders.
- Avoid Inter, Roboto, Poppins, Montserrat, Space Grotesk, DM Sans, Geist, Playfair Display, and Fraunces.
- Enforce WCAG 2.2 AA contrast (>= 4.5:1 body, >= 3:1 large text & UI controls) and compute ratios before shipping.
- Motion stays 150–400ms, transform/opacity only, <= 16px displacement, honoring `prefers-reduced-motion: reduce`.
- Reserve the single primary brand color for the main CTA/state; keep 85%+ of the screen neutral.
```
