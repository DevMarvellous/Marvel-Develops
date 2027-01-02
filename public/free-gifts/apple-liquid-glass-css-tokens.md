# Apple Liquid Glass & Modern UI CSS Token Kit

> **By Marvellous Adepoju — Marvel Develops** (`https://marveldevelops.com`)  
> Portable design tokens and copy-paste CSS implementing a crisp macOS-inspired dual-track material system: solid legible content surfaces paired with translucent glass controls, concentric radii, negative display tracking, and interruptible spring motion.

---

## 1. Dual-Track Material Model (Core Principle)

Never put glassmorphism on every card — it destroys legibility and looks dated. Split every interface into **two distinct layers**:

| Layer | Examples | Material |
|---|---|---|
| **Content Layer** | Articles, dashboards, tables, cards, forms | Solid pure `#FFFFFF` surface on a light neutral `#F5F5F7` ground with `1px` hairline dividers |
| **Control Layer** | Sticky nav, floating toolbar, modal, popover, tab pill, FAB | Translucent Liquid Glass (`backdrop-filter: blur(24px) saturate(180%)`) + specular top rim |

---

## 2. Production CSS Custom Properties

```css
:root {
  /* Light ground + solid content track */
  --ground: #f5f5f7;
  --surface: #ffffff;
  --ink: #1d1d1f;
  --ink-secondary: #515154;
  --hairline: rgba(0, 0, 0, 0.08);

  /* Single restrained accent */
  --accent: #0071e3;
  --accent-hover: #0077ed;

  /* Liquid Glass control track */
  --glass-bg: rgba(255, 255, 255, 0.72);
  --glass-bg-active: rgba(255, 255, 255, 0.86);
  --glass-border: rgba(255, 255, 255, 0.65);
  --glass-shadow:
    0 1px 0 0 rgba(255, 255, 255, 0.9) inset,
    0 8px 32px rgba(0, 0, 0, 0.08),
    0 1px 2px rgba(0, 0, 0, 0.06);

  /* Typography tracking scale */
  --tracking-display: -0.032em;
  --tracking-heading: -0.022em;
  --tracking-body: -0.008em;

  /* Interruptible spring-like easing */
  --ease-spring: cubic-bezier(0.22, 1, 0.36, 1);
  --dur-press: 140ms;
  --dur-layer: 280ms;

  /* Concentric radius scale (R_outer = R_inner + padding) */
  --pad-card: 8px;
  --radius-inner: 12px;
  --radius-outer: calc(var(--radius-inner) + var(--pad-card)); /* 20px */
}
```

---

## 3. Copy-Paste Glass Control Surface & Specular Edge

```css
.glass-bar {
  background: var(--glass-bg);
  backdrop-filter: blur(24px) saturate(180%);
  -webkit-backdrop-filter: blur(24px) saturate(180%);
  border: 1px solid var(--glass-border);
  box-shadow: var(--glass-shadow);
  transition:
    background-color var(--dur-layer) var(--ease-spring),
    transform var(--dur-press) var(--ease-spring);
}

.glass-bar:hover {
  background: var(--glass-bg-active);
}

.glass-button {
  background: var(--glass-bg);
  backdrop-filter: blur(18px) saturate(160%);
  -webkit-backdrop-filter: blur(18px) saturate(160%);
  border: 1px solid var(--hairline);
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.85) inset;
  border-radius: 9999px;
  transition: transform var(--dur-press) var(--ease-spring),
              background-color var(--dur-press) var(--ease-spring);
}

.glass-button:active {
  transform: scale(0.97);
}

/* Fallback for browsers without backdrop-filter support */
@supports not (backdrop-filter: blur(1px)) {
  .glass-bar,
  .glass-button {
    background: rgba(255, 255, 255, 0.96);
  }
}
```

---

## 4. Concentric Corner Radius Rule

When nesting a button, image, or inner card inside a padded container, mismatched corner radii look subtly broken. Enforce:

$$R_{\text{outer}} = R_{\text{inner}} + P_{\text{padding}}$$

```css
.outer-frame {
  padding: 8px;
  border-radius: 20px; /* 12px inner + 8px padding */
  background: var(--surface);
  border: 1px solid var(--hairline);
}

.outer-frame > .inner-media {
  border-radius: 12px;
  overflow: hidden;
}
```

---

## 5. Display Typography & Reduced-Motion Safety

```css
.display-headline {
  color: var(--ink);
  letter-spacing: var(--tracking-display);
  line-height: 1.06;
  font-weight: 700;
  text-wrap: balance;
}

@media (prefers-reduced-motion: reduce) {
  .glass-bar,
  .glass-button {
    transition-duration: 0.01ms !important;
    transform: none !important;
  }
}
```

### Quick Self-Check Before Shipping
- Content surfaces stay solid white/opaque — blur lives **only** on floating/overlay controls.
- Every body text pair passes **≥ 4.5:1** contrast against the **worst-case** image/surface scrolling behind glass.
- Outer radius equals inner radius + padding on every nested card.
- All interactive state changes remain interruptible (`transition`, not locked `@keyframes`).
