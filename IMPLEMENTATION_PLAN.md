# Herbal N — Master Implementation Plan (Phases 1–8)

> **Grounded in:** [DESIGN_SYSTEM.md](file:///C:/Users/LENOVO/Desktop/herbaln/DESIGN_SYSTEM.md), [STORYBOARD.md](file:///C:/Users/LENOVO/Desktop/herbaln/STORYBOARD.md), [ANIMATION_GUIDELINES.md](file:///C:/Users/LENOVO/Desktop/herbaln/ANIMATION_GUIDELINES.md), [ASSET_MANIFEST.md](file:///C:/Users/LENOVO/Desktop/herbaln/ASSET_MANIFEST.md), and [CONTENT_VERIFICATION.md](file:///C:/Users/LENOVO/Desktop/herbaln/CONTENT_VERIFICATION.md).

---

## Phase Status Overview

| Phase | Scope | Status |
|---|---|---|
| **Phase 1 — Research & Audit** | Audited repo, `herbaln.md`, `client.md`, `productstory.md`, `3dflow.md`, and `public/` assets. | **Done** |
| **Phase 2 — Creative Direction** | Created `DESIGN_SYSTEM.md`, `STORYBOARD.md`, `ANIMATION_GUIDELINES.md`, `ASSET_MANIFEST.md`, `CONTENT_VERIFICATION.md`, `MEDIA_PROMPTS.md`, `IMPLEMENTATION_PLAN.md`. | **Done** |
| **Phase 3 — Visual Asset Production** | Generate & drop `hero-scroll.mp4`, `hero-scroll-poster.webp`, `hero-editorial.webp`, `ingredient-origin.webp`, `preparation-editorial.webp`, `ortho-editorial.webp`, `coonoor-story.webp` into `public/media/` using [MEDIA_PROMPTS.md](file:///C:/Users/LENOVO/Desktop/herbaln/MEDIA_PROMPTS.md). | **Next (User / Media Pass)** |
| **Phase 4 — Homepage Refactor** | Align [HomeExperience.tsx](file:///C:/Users/LENOVO/Desktop/herbaln/components/HomeExperience.tsx) to exact 10-scene `STORYBOARD.md` order + integrate `ScrollVideoExperience.tsx` when `public/media/hero-scroll.mp4` is ready. | **Planned** |
| **Phase 5 — Natural Slim Care Page** | Modularize `components/product/*` (`ProductHero`, `ProductGallery`, `IngredientCard`, `ProductInformation`, `ProductFAQ`, `CallbackForm`) on `/products/naturalslimcare`. | **Baseline Live · Refinement Planned** |
| **Phase 6 — Ortho Pain Relief Oil** | Separate editorial story & verified external-use experience on `/products/ortho-pain-relief-oil`. | **Baseline Live · Refinement Planned** |
| **Phase 7 — Motion & Responsive Polish** | Tune `ScrollVideoExperience` forward/reverse seek, mobile crops, typography measure, and Core Web Vitals. | **Planned** |
| **Phase 8 — Final QA** | Verify zero cart/checkout, explicit COD confirmation messaging, zero console errors, zero overflow, and reduced-motion fallbacks. | **Planned** |

---

## Target Component & Media Architecture
- `components/experience/`: `HomeExperience.tsx`, `ScrollVideoExperience.tsx`, `IngredientStory.tsx`, `FaqAccordion.tsx`
- `components/product/`: `ProductDetailView.tsx`, `CallbackModal.tsx`
- `components/layout/`: `SiteHeader.tsx`, `SiteFooter.tsx`, `SmoothScrollProvider.tsx`
- `public/assets/`: Locked original `.jpg`/`.png` product & community assets (live)
- `public/media/`: Upcoming scroll-video & editorial stills (`hero-scroll.mp4`, `hero-scroll-poster.webp`, `hero-editorial.webp`, `ingredient-origin.webp`, `preparation-editorial.webp`, `ortho-editorial.webp`, `coonoor-story.webp`)
