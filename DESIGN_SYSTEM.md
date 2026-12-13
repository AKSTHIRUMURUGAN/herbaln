# Herbal N — Design System Specification

> **Role:** Brand-led visual language, perceptual color architecture, typographic psychology, and 8pt spatial system for Herbal N's trust-first, call-assisted wellness platform.

---

## 1. Color Wheel & Perceptual Architecture (OKLCH)

Herbal N intentionally rejects the generic "bright forest green + beige" template palette. Instead, the system is engineered in **OKLCH** perceptual color space using a **Split-Complementary Botanical-Mineral Harmony**:

- **Anchor Hue — `172°` (Cool Botanical Eucalyptus-Pine):** Bridges the Coonoor highland botanical origin with apothecary/clinical credibility. Unlike grass green (`120°–140°`), `172°` reads as calm, measured, and scientifically responsible.
- **Warm Neutral Canvas — `85°` (Warm Mineral Vellum):** Low-chroma paper-like neutral (`C = 0.008`) that eliminates harsh `#FFFFFF` glare and encourages unhurried reading (*"Understand Before You Order"*).
- **Split-Complement Accent — `48°` (Burnished Turmeric-Ochre):** Sits opposite the cool `172°` anchor on the warm side of the wheel, bringing human warmth to **Request a Call** and active storytelling moments without triggering e-commerce urgency or alarm.

---

## 2. Color Psychology & Emotional Mapping

| Token | Hex | OKLCH | Psychological & Emotional Role |
|---|---|---|---|
| `background` | `#F7F5F0` | `oklch(0.968 0.008 85)` | **Warm Mineral Vellum:** Calm, unhurried, editorial transparency; reduces cognitive friction while reading ingredients & precautions. |
| `surface` | `#EFECE5` | `oklch(0.940 0.010 85)` | **Tactile Stone:** Softly grounds secondary bands (How It Works, Ingredient Cards) without heavy drop shadows. |
| `surface-elevated` | `#FFFFFF` | `oklch(1.000 0.000 0)` | **Crisp Paper:** Elevates interactive enquiry forms, product detail panels, and modals cleanly. |
| `foreground` | `#131B1A` | `oklch(0.200 0.015 175)` | **Mineral Obsidian:** Deep botanical charcoal ink; softer and more cohesive than pure `#000000` while maintaining maximum authority. |
| `muted-foreground` | `#4B5855` | `oklch(0.440 0.018 175)` | **Slate Sage:** Calm, legible hierarchy for ingredient quantities, usage notes, and honest disclaimers. |
| `brand.primary` | `#1A3431` | `oklch(0.290 0.045 172)` | **Deep Eucalyptus:** Grounded trust, apothecary rigor, and primary interactive anchor (`Request a Call`). |
| `brand.primary-foreground` | `#F7F5F0` | `oklch(0.968 0.008 85)` | **Warm Vellum Ink:** High-clarity text on Deep Eucalyptus surfaces. |
| `brand.secondary` | `#E4ECE9` | `oklch(0.930 0.016 172)` | **Eucalyptus Mist:** Quiet pill badges, active step highlights, and non-intrusive status tags. |
| `brand.accent` | `#9E5A2B` | `oklch(0.520 0.105 48)` | **Burnished Ochre:** Restrained human warmth for active scroll indicators, key callouts, and focus accents. |
| `brand.accent-text` | `#85481F` | `oklch(0.460 0.100 48)` | **Deep Ochre Ink:** Accessible small-text variant of the warm accent on light surfaces. |
| `border` | `#E3DFD7` | `oklch(0.900 0.010 85)` | **Hairline Stone:** Linear-inspired `1px` structural dividers for precision without visual noise. |
| `success` | `#1F5C3A` | `oklch(0.420 0.085 152)` | **Botanical Confirmation:** Calm confirmation states (e.g., callback request received). |
| `warning` | `#7D4E00` | `oklch(0.440 0.100 70)` | **Measured Caution:** Honest product precautions and expectation notices. |
| `destructive` | `#A62626` | `oklch(0.460 0.155 25)` | **Clear Error:** Accessible form validation errors without neon alarm. |

---

## 3. Verified WCAG 2.2 Contrast Ratios

All foreground/background pairs were mathematically verified against WCAG 2.2 AA (`≥ 4.5:1` normal text, `≥ 3.0:1` large text) and AAA (`≥ 7.0:1`):

| Pair | Contrast Ratio | WCAG 2.2 Level |
|---|---:|---|
| `foreground` (`#131B1A`) on `background` (`#F7F5F0`) | **16.07:1** | AAA |
| `foreground` (`#131B1A`) on `surface` (`#EFECE5`) | **14.84:1** | AAA |
| `brand.primary` (`#1A3431`) on `background` (`#F7F5F0`) | **12.20:1** | AAA |
| `brand.primary-foreground` (`#F7F5F0`) on `brand.primary` (`#1A3431`) | **12.20:1** | AAA |
| `brand.primary` (`#1A3431`) on `brand.secondary` (`#E4ECE9`) | **11.06:1** | AAA |
| `muted-foreground` (`#4B5855`) on `background` (`#F7F5F0`) | **6.82:1** | AA+ (AAA Large) |
| `muted-foreground` (`#4B5855`) on `surface` (`#EFECE5`) | **6.30:1** | AA+ (AAA Large) |
| `brand.accent-text` (`#85481F`) on `background` (`#F7F5F0`) | **6.55:1** | AA+ (AAA Large) |
| `#FFFFFF` on `brand.accent` (`#9E5A2B`) | **5.31:1** | AA |
| `success` (`#1F5C3A`) on `background` (`#F7F5F0`) | **7.27:1** | AAA |
| `warning` (`#7D4E00`) on `background` (`#F7F5F0`) | **6.51:1** | AA+ |
| `destructive` (`#A62626`) on `background` (`#F7F5F0`) | **6.59:1** | AA+ |

---

## 4. Typography Psychology & Scale

### Font Pairing (2 Primary Families + Tabular Mono Accent)
1. **Display & Editorial Headings — `Fraunces` (Variable Optical Serif)**
   - *Psychology:* Organic ink-trap curves and variable optical sizing (`opsz`) convey **craftsmanship, botanical heritage, and calm human warmth**—avoiding the stiff formality of Didone serifs or the generic look of Playfair Display.
2. **Body, UI & Clinical Specs — `Plus Jakarta Sans` (Humanist-Geometric Sans)**
   - *Psychology:* Open counters and generous x-height create **effortless legibility, transparency, and modern Linear-like clarity** across long ingredient explanations, precautions, and callback forms.
3. **Tabular Data & Indices — `JetBrains Mono` (Strict Utility Accent)**
   - *Usage:* Strictly limited to step indices (`01`–`05`), declared ingredient quantities (`100 g`, `50 ml`), and batch/document references (`tabular-nums`).

### Responsive Type Scale & Line Measure
| Role | Family | Desktop Size | Mobile Size | Line Height | Tracking | Weight |
|---|---|---:|---:|---:|---:|---:|
| Display / Hero | `Fraunces` | `clamp(3rem, 5.5vw, 4.5rem)` (48–72px) | `2.5rem` (40px) | `1.04` | `-0.025em` | `500` |
| H1 | `Fraunces` | `3.25rem` (52px) | `2.25rem` (36px) | `1.08` | `-0.02em` | `500` |
| H2 | `Fraunces` | `2.5rem` (40px) | `1.875rem` (30px) | `1.14` | `-0.02em` | `500` |
| H3 | `Fraunces` | `1.75rem` (28px) | `1.5rem` (24px) | `1.22` | `-0.015em` | `500` |
| H4 | `Plus Jakarta Sans` | `1.25rem` (20px) | `1.125rem` (18px) | `1.35` | `-0.01em` | `600` |
| Body Large | `Plus Jakarta Sans` | `1.125rem` (18px) | `1.0625rem` (17px) | `1.65` | `0` | `400` |
| Body Regular | `Plus Jakarta Sans` | `1rem` (16px) | `1rem` (16px) | `1.65` | `0` | `400` |
| Body Small / Caption | `Plus Jakarta Sans` | `0.875rem` (14px) | `0.875rem` (14px) | `1.5` | `0.005em` | `400` |
| Eyebrow / Overline | `Plus Jakarta Sans` | `0.75rem` (12px) | `0.75rem` (12px) | `1.2` | `0.12em` | `600` (Uppercase) |
| Numeric / Spec | `JetBrains Mono` | `0.8125rem` (13px) | `0.8125rem` (13px) | `1.4` | `0.02em` | `500` |

- **Maximum Body Measure:** `62ch`–`68ch` for editorial copy to prevent eye fatigue.

---

## 5. 8pt Spacing, Layout, Radii & Elevation

- **8pt Spatial Scale:** `8px` (`0.5rem`), `16px` (`1rem`), `24px` (`1.5rem`), `32px` (`2rem`), `48px` (`3rem`), `64px` (`4rem`), `96px` (`6rem`), `128px` (`8rem`).
- **Container Widths:** `1280px` max content width (`80rem`), `24px` mobile / `48px` desktop horizontal gutters.
- **Breakpoints:** Mobile `< 640px`, Tablet `768px`, Laptop `1024px`, Desktop `1280px`, Large `1536px`.
- **Border & Radius:**
  - Structural hairline: `1px solid var(--border)` (`#E3DFD7`)
  - Radii: `8px` (inputs/small controls), `12px` (cards/containers), `9999px` (primary pill CTAs & status pills)
- **Elevation:** Prefer surface tonal shifts (`background` → `surface` → `surface-elevated`) + `1px` hairlines over heavy shadows. Subtle ambient shadow only on floating modals/drawers: `0 12px 32px -12px rgba(19, 27, 26, 0.08)`.
- **Interaction States:**
  - Focus ring: `2px solid #9E5A2B` with `2px` offset (`--ring`).
  - Hover lift: `-2px` translateY with `200ms cubic-bezier(0.22, 1, 0.36, 1)` transition.
  - Reduced motion: All non-essential transitions and scroll animations disable cleanly under `@media (prefers-reduced-motion: reduce)`.
