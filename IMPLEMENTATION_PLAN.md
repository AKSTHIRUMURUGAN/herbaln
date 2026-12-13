# Herbal N — Implementation Plan

> Grounded in [DESIGN_SYSTEM.md](file:///C:/Users/LENOVO/Desktop/herbaln/DESIGN_SYSTEM.md), [client.md](file:///C:/Users/LENOVO/Desktop/herbaln/client.md), [herbaln.md](file:///C:/Users/LENOVO/Desktop/herbaln/herbaln.md), [productstory.md](file:///C:/Users/LENOVO/Desktop/herbaln/productstory.md), and [3dflow.md](file:///C:/Users/LENOVO/Desktop/herbaln/3dflow.md).

---

## 1. Non-Negotiable Architecture Rules
- **Business Model:** Trust-first, call-assisted, **COD-only** workflow. Zero cart, zero instant checkout, zero "Buy Now" / "Add to Cart", and **no public prices** on product cards or product pages.
- **Primary Conversion:** `Request a Call` (callback enquiry form with `Name`, `Phone`, `Product of interest`, optional `Preferred call time`, optional `Question/message`) + optional WhatsApp enquiry (`+91 9940422897`).
- **Content Integrity:** Exact declared ingredients and quantities only; no fabricated customer counts, reviews, before/afters, discount codes, or disease-cure claims.

---

## 2. Visual & Motion Architecture
- **Tokens & Typography:** Split-Complementary Botanical-Mineral palette (`#F7F5F0` Warm Mineral Vellum, `#1A3431` Deep Eucalyptus, `#9E5A2B` Burnished Ochre, `#131B1A` Mineral Obsidian) + `Fraunces` (Display/Headings), `Plus Jakarta Sans` (Body/UI), `JetBrains Mono` (Tabular quantities/indices).
- **Smooth Scroll:** `Lenis` synchronized with `GSAP ScrollTrigger` via a global `SmoothScrollProvider`, disabled cleanly when `prefers-reduced-motion: reduce` is active.
- **Scroll Storytelling (GSAP + ScrollTrigger):**
  - Top scroll-progress hairline bar (`scaleX` linked to scroll).
  - Staggered ingredient grid reveal ("Inside the Blend").
  - Sequential 3-step preparation & 5-step ordering journey reveal.
- **Interactive UI & 3D (Motion + React Three Fiber):**
  - `motion/react` for expandable ingredient cards, FAQ accordions, mobile navigation drawer, and callback modal/drawer.
  - Lightweight, dynamically imported (`ssr: false`) 3D Botanical Apothecary Vessel (`@react-three/fiber` + `@react-three/drei`) for the interactive product presentation, with graceful static fallback on reduced-motion.

---

## 3. Route & Component Map
| Route | Purpose | Legacy Redirects |
|---|---|---|
| `/` | 9-section editorial homepage & scroll story | — |
| `/products` | Product discovery (Natural Slim Care & Ortho Pain Relief Oil) | `/collections/all` |
| `/products/naturalslimcare` | Natural Slim Care (100 g, 8 declared ingredients, 3-step prep) | — |
| `/products/ortho-pain-relief-oil` | Ortho Pain Relief Oil (50 ml, 6 ingredients, 5-step massage) | `/products/aloevera-shampoo-cleans-gently-and-nourishes-hair` |
| `/about` | Optimus Leap, Chennai & Coonoor manufacturing, Mission & Vision | `/pages/about-us` |
| `/lab-reports` | Transparent Quality & Lab Reports hub (no fabricated PDFs) | `/pages/lab-reports` |
| `/contact` | Chennai contact details, hours, WhatsApp & validated enquiry form | `/pages/contact` |
| `/policies/shipping` | Call-first COD dispatch & Tamil Nadu / Pan-India delivery rules | `/policies/shipping-policy` |
| `/policies/refund` | Pre-dispatch cancellation & damaged/wrong item policy | `/policies/refund-policy` |
| `/policies/privacy` | DPDP Act 2023 aligned privacy notice & call-consent scope | `/policies/privacy-policy` |
| `/policies/terms` | Terms of Service (personal use, COD confirmation, Chennai jurisdiction) | `/policies/terms-of-service` |

---

## 4. Verification Plan
1. `npx tsc --noEmit` — zero TypeScript errors.
2. `npm run build` — clean Next.js 16 production build across all routes.
3. Browser Visual QA (Playwright) — inspect desktop (`1440×900`) and mobile (`390×844`) viewports, test callback modal validation & success state, expandable ingredient cards, FAQ accordion, and verify zero horizontal overflow or console errors.
