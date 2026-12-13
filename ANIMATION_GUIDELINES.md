# Herbal N — Animation & Scroll Video Guidelines

> **Stack:** `GSAP` + `ScrollTrigger` (primary scroll & video-scrubbing engine), `Motion` (`motion/react` for UI transitions/accordions/modals), `Lenis` (desktop smooth wheel, bypassed on reduced motion).

---

## 1. `ScrollVideoExperience.tsx` Architecture

### Core Requirements
1. **Desktop Pinned Scrubbing:** Pin the `#ingredient-convergence` container on desktop (`min-width: 1024px`) using `ScrollTrigger.create({ pin: true, scrub: true })`.
2. **Smooth Seek Scheduling (Zero React Re-Renders):**
   - Map `self.progress` (`0` to `1`) to `targetTime = progress * duration`.
   - Use a `requestAnimationFrame` loop to interpolate `video.currentTime` only when `Math.abs(targetTime - video.currentTime) > 0.016` and `video.readyState >= 2`, avoiding seek flooding.
3. **Synchronized Narrative Overlays:**
   - `0.00 – 0.33`: *"Eight listed ingredients."*
   - `0.33 – 0.68`: *"One carefully presented formulation."*
   - `0.68 – 1.00`: *"Meet Natural Slim Care."*
   - Update active caption state only when the stage index (`0 | 1 | 2`) changes—never on every scroll pixel.
4. **Video Element Configuration:**
   - `muted`, `playsInline`, `preload="metadata"`, `poster="/media/hero-scroll-poster.webp"`.
   - Keep `<video>` mounted while scrubbing; handle `onError` / decode failure by seamlessly revealing the high-res poster + full story text.
5. **Mobile & Reduced-Motion Strategy:**
   - On `< 1024px`: disable pinning (`pin: false`), use lightweight card/image reveal or compact mobile video without blocking native touch scroll.
   - Under `prefers-reduced-motion: reduce`: disable GSAP pinning/scrubbing and Lenis; render static poster + all 3 narrative beats cleanly.
6. **Cleanup:** Always wrap in `gsap.context()` and cancel `requestAnimationFrame` + kill `ScrollTrigger` instances on unmount.

---

## 2. Export & Testing Checklist for `public/media/hero-scroll.mp4`
- Silent MP4 (`-an`), H.264, `yuv420p`, `24` or `30 fps`.
- Test short GOP / all-intra (`-g 1` or `-g 2`) vs. file size (`< 6 MB` desktop) and verify **forward + reverse seek responsiveness** in Desktop Chrome and Mobile Safari/Chrome before finalizing.
