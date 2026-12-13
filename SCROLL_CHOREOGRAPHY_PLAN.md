# Herbal N — Scroll Choreography & Motion Implementation Plan

> Grounded in [productstory.md](file:///C:/Users/LENOVO/Desktop/herbaln/productstory.md), [3dflow.md](file:///C:/Users/LENOVO/Desktop/herbaln/3dflow.md), [DESIGN_SYSTEM.md](file:///C:/Users/LENOVO/Desktop/herbaln/DESIGN_SYSTEM.md), and the `choreograph` skill.

---

## 1. Engine & Smooth Scroll Architecture
- **Primary Scroll Engine:** `Lenis` (`duration: 1.15`, exponential ease-out) synchronized to `GSAP ScrollTrigger` via `gsap.ticker`.
- **Conflict Fix:** Remove native `html { scroll-behavior: smooth; }` from `app/globals.css` so Lenis has full, uncontested control over wheel and anchor interpolation.
- **UI Micro-Interactions:** `motion/react` for expandable ingredient cards, FAQ accordions, and modal/drawer transitions.
- **Accessibility:** All GSAP timelines and Lenis smooth scrolling are bypassed when `prefers-reduced-motion: reduce` is active; interactive controls remain immediately clickable at all times.

---

## 2. Section-by-Section Scroll Choreography

| Section | Lead / Support Elements | ScrollTrigger / Motion Behavior | Easing & Timing |
|---|---|---|---|
| **01 — Hero** | Headline (Lead), Subtitle + CTAs (Support), Product Poster (Visual) | On load: Lead rises (`y: 28 → 0`), Support overlaps at `+0.12s`. On scroll: Poster has subtle `scrub` parallax (`y: 0 → -28px`). | `power3.out`, `0.8s` |
| **02 — Philosophy** | Editorial heading, hairline rule, body copy | Hairline draws left-to-right (`scaleX: 0 → 1`) while heading & copy glide up smoothly on scroll entry. | `power3.out`, `0.75s` |
| **03 — Product Spotlight** | Natural Slim Care & Ortho Pain Relief Oil cards | Cards rise (`y: 36 → 0`) with `0.14s` overlap; product images gently settle (`scale: 1.07 → 1`) for an Apple-like lens feel. | `power2.out`, `0.85s` |
| **04 — Inside the Blend** | Sticky left editorial column + right ingredient grid | Desktop `lg:sticky lg:top-28` left narrative stays anchored while ingredient cards reveal in an organic wave as the visitor scrolls. | `power2.out`, `stagger: 0.06s` |
| **05 — Simple Routine** | 3-Step preparation cards + connecting rule | Connecting line draws across (`scaleX: 0 → 1`) as Step `01` → `02` → `03` reveal in reading order. | `power2.out`, `0.7s` |
| **06 — Why Herbal N** | 5 trust pillars | Calm staggered entrance (`y: 24 → 0`) with shrinking stagger gaps. | `power2.out` |
| **07 — Ordering Journey** | 5-Step flow + scrubbed progress bar | Scroll-scrubbed progress bar (`scrub: 0.6`) fills from Step `01` to Step `05` as the user scrolls through the section. | `none` (scrubbed) |
| **07B — Customer Stories** | 5 community photo cards | Subtle scale settle (`1.05 → 1`) + staggered fade-up. | `power2.out` |
| **08–09 — FAQs & Final CTA** | Accordion + high-contrast CTA band | Calm entrance (`y: 20 → 0`) that never blocks immediate clicks. | `power2.out`, `0.65s` |
