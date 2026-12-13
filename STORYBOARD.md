# Herbal N — Cinematic Homepage & Product Storyboard

> **Central North Star:** *"Wellness begins with understanding."*
> **Signature Visual Journey:** `BOTANICAL ORIGIN → INGREDIENT CONVERGENCE → REAL PRODUCT REVEAL → PRODUCT UNDERSTANDING → HUMAN CONNECTION`

---

## 1. Homepage 10-Scene Storyboard

### Scene 01 — The First Impression (Hero)
- **Purpose:** Stop the scroll and establish calm botanical authority immediately.
- **Visual:** Real, unmodified Natural Slim Care jar (`public/assets/natural-slim-care-call-first.jpg` or composited editorial hero `public/media/hero-editorial.webp`) on warm stone, morning light, subtle botanical shadows, generous negative space on the left.
- **Copy:**
  - Headline: *"Wellness begins with understanding."*
  - Supporting: *"Discover the ingredients, explore the product and make your choice with clarity."*
- **CTAs:** Primary: `Explore Natural Slim Care` · Secondary: `Why HerbalN`
- **Motion:** Gentle image reveal, staggered headline/CTA entrance (`power3.out`), subtle scroll parallax on product visual.

### Scene 02 — The Botanical Origin
- **Purpose:** Build curiosity around the 8 real ingredients before showing any pitch.
- **Headline:** *"Every blend has a beginning."*
- **Supporting:** *"Explore the traditional ingredients that make up the Natural Slim Care formulation."*
- **Visual:** Wide editorial composition (`public/media/ingredient-origin.webp`) of the 8 verified ingredients in handmade ceramic bowls on travertine: *Kadukkai*, *Mudakathan*, *Kuppaimeni*, *Athimadhuram*, *Milagu*, *Thippili*, *Inji*, *Indhuppu*.

### Scene 03 — The Signature Ingredient Convergence (`ScrollVideoExperience.tsx`)
- **Purpose:** The signature scroll-scrubbed visual hook (visual storytelling metaphor—not a manufacturing claim).
- **Scroll Progression (Pinned on Desktop, Lightweight on Mobile):**
  - `0%–30%` → *"Eight listed ingredients."* (Ingredients appear separately on travertine)
  - `30%–70%` → *"One carefully presented formulation."* (Camera pushes in; ingredients glide inward toward central bowl)
  - `70%–100%` → *"Meet Natural Slim Care."* (Unmodified Herbal N jar enters and settles cleanly)
- **Fallback:** High-res poster (`hero-scroll-poster.webp`) + full narrative text if video decode fails or `prefers-reduced-motion: reduce` is active.

### Scene 04 — The Product Reveal
- **Purpose:** Establish unmistakable product recognition without unverified benefit headlines.
- **Headline:** *"Meet Natural Slim Care."* (`100 g` · Traditional Herbal Wellness Powder)
- **Supporting:** *"Explore the formulation, understand the directions and find the product information you need before deciding."*
- **CTA:** `Explore Product Details` → `/products/naturalslimcare`

### Scene 05 — Inside the Blend
- **Purpose:** Signature interactive ingredient transparency.
- **Headline:** *"Know what's inside."*
- **Data:** All 8 verified ingredients (`Kadukkai 25g`, `Mudakathan 15g`, `Kuppaimeni 10g`, `Athimadhuram 10g`, `Milagu 10g`, `Thippili 10g`, `Inji 10g`, `Indhuppu 10g`; Total `100g`).
- **Interaction:** Sticky left narrative on desktop; interactive grid (desktop) / expandable accordion cards (mobile) with quantities always visible.

### Scene 06 — Product Preparation
- **Purpose:** Answer *"How is it used?"* clearly using only verified label instructions.
- **Headline:** *"Simple instructions. Clear information."*
- **Visual:** `public/media/preparation-editorial.webp` (bowl, wooden teaspoon, lukewarm water) + 3-step visual sequence.

### Scene 07 — Why HerbalN
- **Purpose:** Communicate the call-first difference without invented awards or customer counts.
- **Headline:** *"A conversation before a commitment."*
- **Supporting:** *"Because choosing a wellness product should begin with understanding."*
- **5 Pillars:** `01 Understand the ingredients` · `02 Ask questions freely` · `03 Receive product information` · `04 Decide without pressure` · `05 Confirm your order before dispatch`.

### Scene 08 — The Human Connection
- **Purpose:** Frame the pre-order call as a warm, human customer-care service.
- **Headline:** *"Questions? Let's talk."*
- **Supporting:** *"Our team is here to help explain the product and answer your questions before you decide."*
- **CTA:** `Request a Call` · Microcopy: *"Your request is an enquiry, not an order. There's no obligation to purchase."*

### Scene 09 — How Ordering Works
- **Purpose:** Remove uncertainty around enquiry vs. COD order confirmation.
- **Headline:** *"Understand first. Decide with confidence."*
- **5 Steps (Scroll-Scrubbed Progress):** `01 Request a call` → `02 We explain the product` → `03 You ask questions and decide` → `04 We confirm the order details` → `05 Your approved order is dispatched with COD`.

### Scene 10 — Final Conversion
- **Purpose:** One calm, confident next step.
- **Headline:** *"Your questions deserve a conversation."*
- **CTAs:** `Request a Call` + `Explore the Ingredients` + short enquiry form (`Name`, `Phone`, `Product of interest`, optional `Preferred call time`) returning *"Your call request has been received. Our team will contact you."*

---

## 2. Second Product Story — Ortho Pain Relief Oil (`/products/ortho-pain-relief-oil`)
- Separate product identity using `public/assets/ortho-pain-relief-oil-1.jpg` & `ortho-pain-relief-oil-2.jpg` (50 ml topical oil).
- Narrative: *"Explore the product. Understand the ingredients. Talk to our team."*
- Declared ingredients (*Pungam Oil*, *Iluppai Oil*, *Castor Oil*, *Veppalai Oil*, *Veliparuthi*, *Mudakathan*) + external massage directions + patch-test/external-use precautions.
