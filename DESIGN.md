---
version: alpha
name: Courtline Architectural Padel Club
description: Architectural industrial minimalism meets warm athletic hospitality for Courtline Padel Bandung in Cimahi Selatan.
colors:
  primary: "#0B0F0D"
  secondary: "#525C56"
  tertiary: "#0D7D41"
  neutral: "#F5F3EE"
  surface-light: "#FAF9F5"
  surface-stone: "#EAE6DD"
  surface-dark: "#131916"
  ink-on-light: "#121614"
  ink-on-dark: "#F5F3EE"
  accent-bright: "#16C167"
  accent-optic: "#C2F051"
  walnut: "#7C5338"
typography:
  display:
    fontFamily: Plus Jakarta Sans
    fontSize: 4.5rem
    fontWeight: 800
    lineHeight: 1.03
    letterSpacing: "-0.03em"
  h1:
    fontFamily: Plus Jakarta Sans
    fontSize: 3.5rem
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.03em"
  h2:
    fontFamily: Plus Jakarta Sans
    fontSize: 2.5rem
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  h3:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.375rem
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  editorial-accent:
    fontFamily: Instrument Serif
    fontSize: 3rem
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "0em"
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.65
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.65
  mono-label:
    fontFamily: JetBrains Mono
    fontSize: 0.75rem
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.14em"
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 48px
  2xl: 96px
rounded:
  sm: 8px
  md: 12px
  lg: 16px
  pill: 9999px
components:
  button-primary:
    backgroundColor: "{colors.tertiary}"
    textColor: "#FFFFFF"
    typography: "{typography.body-md}"
    rounded: "{rounded.pill}"
    padding: 14px
  button-primary-hover:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.ink-on-dark}"
  button-dark:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.ink-on-dark}"
    rounded: "{rounded.pill}"
    padding: 14px
  button-dark-hover:
    backgroundColor: "{colors.tertiary}"
    textColor: "#FFFFFF"
  button-optic:
    backgroundColor: "{colors.accent-optic}"
    textColor: "{colors.primary}"
    rounded: "{rounded.pill}"
    padding: 14px
  card-light:
    backgroundColor: "{colors.surface-light}"
    textColor: "{colors.ink-on-light}"
    rounded: "{rounded.lg}"
    padding: 24px
  card-stone:
    backgroundColor: "{colors.surface-stone}"
    textColor: "{colors.secondary}"
    rounded: "{rounded.lg}"
    padding: 24px
  card-dark:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.ink-on-dark}"
    rounded: "{rounded.lg}"
    padding: 24px
  badge-court:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.accent-bright}"
    typography: "{typography.mono-label}"
    rounded: "{rounded.pill}"
    padding: 8px
  badge-walnut:
    backgroundColor: "{colors.walnut}"
    textColor: "{colors.surface-light}"
    typography: "{typography.mono-label}"
    rounded: "{rounded.pill}"
    padding: 8px
  surface-canvas:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.ink-on-light}"
---

## Overview

Courtline Architectural Padel Club derives its entire visual system directly from the physical venue at Blue Sky Industrial Estate, Jl. Nanjung No. 2, Cimahi Selatan. Inside the real hall, matte charcoal steel trusses, poured grey concrete, white river pebbles, and panoramic tempered glass frame two green turf courts, while slatted walnut wood walls and veined white marble vanities deliver boutique hospitality comfort.

This digital system translates those exact physical materials into a disciplined, high-contrast web experience. Bold architectural typography, genuine photography, purposeful 60fps GSAP + Lenis motion, and a lazy-loaded interactive 3D court viewer work together without ornamental template clutter.

## Colors

- **Obsidian (`#0B0F0D` — Primary):** Deep charcoal architectural foundation for the hero, courts showcase, cinematic experience band, navigation bar, and footer.
- **Warm Ivory (`#F5F3EE` — Neutral):** Limestone and marble canvas for daylight editorial sections (About, Facilities, Updates, Reviews).
- **Courtline Deep Green (`#0D7D41` — Tertiary):** Verified WCAG AA (>= 5.1:1 with white text) brand green derived from the physical `courtline.` signage underline, reserved for primary conversion CTAs and active confirmation states.
- **Courtline Signal Green (`#16C167` — Accent Bright):** Used strictly on dark obsidian surfaces (`>= 8.5:1` contrast) for the `line.` wordmark, active indicators, and 3D court lighting highlights.
- **Optic Ball Lime (`#C2F051` — Accent Optic):** Restrained high-energy reference to the optic-yellow padel ball (`>= 14:1` contrast on obsidian), used sparingly for status dots, 3D ball accents, and high-visibility dark-surface highlights.
- **Warm Walnut (`#7C5338`) & Architectural Stone (`#EAE6DD`):** Supporting hospitality tones echoing the lounge wood slats and tiered spectator bleachers.

## Typography

- **Plus Jakarta Sans (Display & Body):** Designed for crisp Indonesian readability and tight geometric headlines (`-0.03em` tracking on display headings, `1.65` line height on body copy kept under 72 characters per line).
- **Instrument Serif (Editorial Accent):** Used sparingly on 2–3 key hero/chapter focal moments rather than repeated mechanically on every heading.
- **JetBrains Mono (Technical Spec & Telemetry):** Strictly reserved for real architectural metrics (`20M × 10M`, `-6.9049° S`, `06.00 – 00.00 WIB`) and chronological step numbers.

## Layout

- **Max Container Width:** `1340px` (`px-5` mobile, `px-8` tablet, `px-12` desktop).
- **Vertical Pacing:** Alternating obsidian (`#0B0F0D`) and warm ivory/stone (`#F5F3EE` / `#EAE6DD`) chapters so each section transitions naturally without heavy horizontal dividers.
- **Scroll Safety:** `scroll-padding-top: 88px` ensures sticky navigation never obscures focused controls or anchor targets (WCAG 2.4.11).
- **Responsive Floors:** Tested cleanly from `375px` mobile (with persistent bottom quick-booking dock) through `1440px+` desktop with zero horizontal overflow.

## Elevation & Depth

Instead of harsh single-layer drop shadows or glassmorphism everywhere, depth is communicated through warm optical multi-layer shadows tuned to surface luminance:

- **Surface Light (`--shadow-card`):** `0 1px 2px rgba(11,15,13,0.04), 0 8px 24px -12px rgba(11,15,13,0.08)` paired with a crisp `1px solid rgba(11,15,13,0.09)` border.
- **Elevated Interactive (`--shadow-elevated`):** `0 2px 4px rgba(11,15,13,0.05), 0 18px 42px -14px rgba(11,15,13,0.14)` on hovered media/cards.
- **Dark Stage Floating (`--shadow-dark-float`):** `0 18px 48px -16px rgba(0,0,0,0.65)` with crisp `1px solid rgba(255,255,255,0.10)` hairline edges.

## Shapes

- **Cards & Architectural Frames:** `16px` (`rounded-2xl`) for major panels, `12px` (`rounded-xl`) for nested spec blocks and form fields, `8px` (`rounded-lg`) for compact thumbnails.
- **Interactive Controls & Badges:** Full pill (`9999px`) for primary/secondary buttons, tab switchers, and status tags.

## Components

- **Primary CTA (`button-primary`):** High-contrast `#0D7D41` pill button with white text (WCAG AA `5.2:1`) and subtle magnetic pointer pull on desktop (`gsap.quickTo`).
- **Dark Surface CTA (`button-dark`):** `#0B0F0D` pill on light surfaces transitioning to `#0D7D41` on hover.
- **Interactive Courts Stage:** Dual-mode showcase supporting genuine photography and a lazy-loaded Three.js 3D Panoramic Padel Court viewer with pointer orbit, Vibora/Bandeja lighting presets, and full GPU disposal.
- **Motion Layering Discipline:**
  - **CSS/Tailwind:** Color, border, focus rings, micro-press states.
  - **Lenis + GSAP ScrollTrigger:** Smooth wheel scroll, kinetic masked heading reveals, SVG court blueprint drawing, scrubbed parallax, and magnetic buttons (`gsap.context()` cleanup on unmount).
  - **Motion (`motion/react`):** Stateful UI transitions (`layoutId` pills, modal portals, mobile drawer, FAQ accordion).

## Do's and Don'ts

- **Do** preserve honest business information: defer dynamic pricing to AYO Indonesia, keep empty states truthful when no confirmed promo/event is published, and display real venue photos.
- **Do** honor `prefers-reduced-motion`: bypass Lenis smooth scroll, skip WebGL animation loops in favor of crisp static fallbacks, and render all headings visible immediately without opacity traps.
- **Don't** put tracked-out ALL-CAPS eyebrows and italic serif suffixes mechanically on every single heading.
- **Don't** fabricate discounts, event dates, customer avatars, or fake real-time court availability counters.
- **Don't** animate layout properties (`width`, `height`, `top`, `left`) or leave WebGL/GSAP instances undisposed on unmount.
