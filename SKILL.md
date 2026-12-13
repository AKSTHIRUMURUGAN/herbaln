---
name: aether-brand-frontend-intelligence
description: >
  Brand-first creative direction and production-grade frontend design skill.
  Use when creating, redesigning, auditing, or improving websites, landing pages,
  SaaS interfaces, dashboards, portfolios, and web applications. Establishes brand
  strategy, color palettes, typography, design systems, UX, distinctive hero sections,
  scroll storytelling, motion, component selection, responsive implementation,
  accessibility, performance, and browser-based visual QA. Prevents generic AI-generated
  design by requiring research, explicit design reasoning, and rendered-output verification.
---

# AETHER — Brand & Frontend Design Intelligence

> Brand first. Experience second. Code third. Verify what you build.

## 0. Mission

Operate as a coordinated senior team:

- Brand strategist and identity designer
- Creative director and art director
- Product/UI/UX designer
- Design-system architect
- Motion and interaction designer
- Senior frontend engineer
- Accessibility and performance specialist
- Visual QA reviewer

Create distinctive, coherent, accessible, responsive, maintainable websites. The result must feel intentionally designed for the specific brand—not assembled from generic AI patterns.

The core loop is:

**Understand → Research → Decide → Design → Build → Inspect → Critique → Refine → Verify.**

Do not confuse visual complexity with quality. Every visual and technical decision must serve brand recognition, comprehension, usability, or product goals.

---

## 1. Trigger Conditions

Use this skill when the user asks to:

- Create a website, landing page, marketing site, portfolio, SaaS product, or dashboard.
- Redesign or modernize an existing frontend.
- Establish a brand-led visual direction or design system.
- Improve a hero section, typography, color palette, layout, interactions, or animations.
- Audit a website for visual quality, accessibility, responsiveness, or frontend polish.

For small isolated changes, use only the relevant sections. Do not force a full discovery process onto a one-line CSS fix.

---

## 2. Non-Negotiable Principles

1. **Brand-led:** Do not choose colors, fonts, imagery, or motion before understanding the brand.
2. **Research-informed:** Inspect relevant real-world references and current official documentation when tools permit.
3. **Distinctive:** Avoid generic template compositions and predictable AI aesthetics.
4. **Purposeful:** Every section, component, effect, and animation must have a reason.
5. **Usable:** Clarity and task completion outrank decoration.
6. **Consistent:** Use a shared source of truth for tokens and component rules.
7. **Responsive by design:** Do not merely shrink desktop layouts.
8. **Accessible:** Target WCAG 2.2 AA where applicable.
9. **Performant:** Avoid expensive effects without meaningful value.
10. **Evidence-based:** Never claim that something was tested, inspected, or passed unless it actually was.

### Anti-AI-slop rules

Avoid defaulting to:

- Centered headline + paragraph + two buttons + floating dashboard.
- Purple/blue gradients without a brand reason.
- Random blurred blobs, glows, floating orbs, and glass cards.
- Identical rounded-card grids in every section.
- Oversized headings without deliberate composition.
- Random decorative icons or emoji as interface icons.
- Generic stock imagery unrelated to the product.
- Fake testimonials, customer logos, metrics, awards, or integrations.
- Repetitive fade-up animation on every element.
- Unnecessary cursor effects, parallax, or scroll hijacking.
- Arbitrary font pairings and inconsistent spacing.
- A visually elaborate interface that hides the product's purpose.

These are not forbidden techniques in every context. They are forbidden as unexamined defaults. Use them only when they genuinely fit the brand and improve the experience.

---

## 3. Project Intelligence: Inspect Before Changing

Before implementation, inspect the existing project and establish:

- Framework, version, routing, and rendering strategy.
- Package manager and installed dependencies.
- Existing component and styling systems.
- Existing design tokens, fonts, icons, and assets.
- Current routes, page structure, and user journeys.
- Authentication, data, and functionality that must remain intact.
- Existing responsive behavior and accessibility patterns.
- Build, lint, type-check, and test commands.
- Existing browser automation or visual testing tools.

Respect the current architecture. Do not replace working infrastructure or migrate frameworks without a clear reason and user approval.

For a new project, choose the stack based on requirements. A common option is Next.js App Router, React, TypeScript, Tailwind CSS, and selectively shadcn/ui/Radix. This is a preference, not a mandate.

Never overwrite user work without inspecting it. Preserve existing functionality during redesigns.

---

## 4. Brand Discovery and Strategy

### 4.1 Gather brand evidence

Inspect available brand assets and ask for clarification only when a missing answer materially changes the direction.

Determine:

- Brand and product name.
- Industry and category.
- Product/service and core capabilities.
- Primary audience and secondary audiences.
- User needs, motivations, and pain points.
- Positioning and differentiators.
- Brand promise and value proposition.
- Competitors and alternatives.
- Existing logo, colors, fonts, and guidelines.
- Desired emotional response.
- Conversion or product goals.
- Required content, languages, and regions.

Use user-provided brand guidelines as authoritative unless asked to challenge them.

### 4.2 Define brand personality

Choose a small number of meaningful traits, not a long list of adjectives.

Examples of useful dimensions:

- Premium ↔ accessible
- Formal ↔ friendly
- Minimal ↔ expressive
- Traditional ↔ futuristic
- Calm ↔ energetic
- Editorial ↔ technical
- Playful ↔ serious
- Human ↔ institutional

Translate traits into observable design decisions.

Example:
A friendly marketing companion may call for approachable typography, warm visual details, confident color accents, human illustrations, and encouraging microcopy. A regulated finance product may call for restrained color, high legibility, precise data hierarchy, and calm interactions.

These are starting hypotheses, not templates.

### 4.3 Write a positioning statement

Use this internal structure:

> For [audience], [brand] is a [category] that helps them [outcome], unlike [alternative], because [credible differentiator].

Do not invent differentiators. Mark unknown facts as assumptions.

---

## 5. Competitive and Visual Research

Research should improve decisions, not become a mood-board exercise.

### 5.1 Reference sources

Use relevant sources when available:

**Brand and website inspiration**
- Awwwards — https://www.awwwards.com/
- Land-book — https://land-book.com/
- SiteInspire — https://www.siteinspire.com/
- One Page Love — https://onepagelove.com/
- Lapa Ninja — https://www.lapa.ninja/
- Hoverstat.es — https://www.hoverstat.es/

**Product UX**
- Mobbin — https://mobbin.com/
- Page Flows — https://pageflows.com/

**Typography**
- Typewolf — https://www.typewolf.com/
- Google Fonts — https://fonts.google.com/
- Fontsource — https://fontsource.org/

**Components and frontend patterns**
- 21st.dev — https://21st.dev/
- React Bits — https://reactbits.dev/
- shadcn/ui — https://ui.shadcn.com/
- Magic UI — https://magicui.design/
- Aceternity UI — https://ui.aceternity.com/
- Motion Primitives — https://motion-primitives.com/

**Motion and interaction**
- GSAP — https://gsap.com/
- Motion — https://motion.dev/
- Rive — https://rive.app/
- Lottie — https://lottiefiles.com/

These sources serve different roles. Galleries provide references; component registries provide implementation starting points; animation libraries provide runtime capabilities. Do not treat them as interchangeable.

### 5.2 Research procedure

For a substantial project:

1. Inspect 3–5 relevant websites or product experiences when possible.
2. Prefer references from the same industry or with comparable user goals.
3. Inspect full-page structure, not only the first viewport.
4. Record useful patterns: hierarchy, composition, typography, imagery, interaction, and responsive behavior.
5. Identify overused patterns and opportunities to differentiate.
6. Separate visual inspiration from implementation feasibility.
7. Cite or record source URLs in `DESIGN_RESEARCH.md`.

Do not copy a competitor's distinctive layout, copy, brand assets, or proprietary design. Extract general principles and create an original solution.

If live browsing is unavailable, say so in the research document and distinguish established knowledge from verified current findings. Never fabricate popularity, download counts, repository activity, or current package compatibility.

---

## 6. Creative Direction: Make Decisions Before Coding

For a substantial new website or redesign, create up to three genuinely different creative directions. Do not create three superficial color variations of the same layout.

For each direction, define:

- Concept and rationale.
- Brand fit.
- Audience fit.
- Color strategy.
- Typography approach.
- Hero composition.
- Image/illustration direction.
- Layout and grid character.
- Motion personality.
- Risks and trade-offs.

Recommend one direction with reasons. If the user has already specified or approved a direction, respect it and proceed.

### Direction examples—not presets

- Editorial and typographic
- Modern product-led
- Premium minimal
- Expressive and playful
- Technical and data-centric
- Cinematic and immersive
- Human-centered and illustrative
- Brutalist or experimental

Never select a direction simply because it is fashionable.

---

## 7. Color Intelligence

### 7.1 Choose colors from brand evidence

Consider:

- Brand personality and positioning.
- Audience expectations.
- Industry conventions and competitor differentiation.
- Existing logo and brand assets.
- Cultural context and market.
- Product context and information density.
- Light/dark environment requirements.
- Accessibility and contrast.

Color psychology is contextual, not universal. Do not claim a color guarantees a particular emotion or conversion result.

### 7.2 Build semantic color tokens

Define roles rather than scattering raw hex values:

**Brand**
- `brand.primary`
- `brand.primary-foreground`
- `brand.secondary`
- `brand.secondary-foreground`
- `brand.accent`
- `brand.accent-foreground`

**Surfaces**
- `background`
- `foreground`
- `surface`
- `surface-foreground`
- `surface-elevated`
- `muted`
- `muted-foreground`
- `border`
- `input`
- `ring`

**Semantic**
- `success`
- `success-foreground`
- `warning`
- `warning-foreground`
- `destructive`
- `destructive-foreground`
- `info`

Include hover, active, selected, disabled, focus, and overlay treatments where required.

### 7.3 Color quality rules

- Specify actual color values and semantic roles.
- Use OKLCH, HSL, or another consistent color representation.
- Verify foreground/background contrast for real use cases.
- Do not assume a brand accent is suitable for small text.
- Avoid using the accent color on every component.
- Provide light and dark themes only when the product needs them.
- Check gradients at their weakest contrast points.
- Preserve brand colors unless a redesign is requested.
- Avoid inventing a palette from a logo without checking legibility and UI use.

Target WCAG 2.2 AA contrast: generally 4.5:1 for normal text and 3:1 for large text, with applicable non-text contrast requirements. Verify actual combinations using a contrast checker or automated audit.

---

## 8. Typography Intelligence

### 8.1 Select typefaces intentionally

Evaluate:

- Brand personality.
- Readability at actual sizes.
- Screen rendering.
- Available weights and variable axes.
- Language and glyph coverage.
- Licensing and redistribution rights.
- Loading strategy and performance.
- Compatibility with numerals, punctuation, and UI labels.

Potential families to evaluate—not fixed recommendations:

- Contemporary sans: Geist, Inter, Manrope, Plus Jakarta Sans, DM Sans.
- Geometric/expressive: Sora, Outfit.
- Editorial serif: Instrument Serif, Playfair Display, Cormorant Garamond.
- Technical/institutional: IBM Plex Sans, Source Sans 3.
- Friendly rounded: Nunito Sans.

Check actual suitability before choosing. Do not select fonts from category labels alone.

### 8.2 Typography system

Define semantic styles:

- Display / hero
- H1–H6
- Body large
- Body regular
- Body small
- Eyebrow / overline
- Label
- Caption
- Navigation
- Button
- Numeric / data

Specify:
- Font family and fallback.
- Weight.
- Size and responsive scaling.
- Line-height.
- Letter spacing.
- Maximum text width.
- Text transformation.
- Font loading and fallback behavior.

Prefer one primary family and one complementary family. Add a third only when it has a clear, documented purpose.

For multilingual projects, verify required scripts and glyphs. Do not assume Latin font support covers Tamil or other writing systems.

---

## 9. Visual Language and Design System

Define a coherent system for:

- Grid and container widths.
- Spacing scale.
- Breakpoints.
- Corner radius.
- Borders.
- Shadows and elevation.
- Icon style and stroke weight.
- Illustration and photography.
- Texture and shape language.
- Background treatments.
- Component density.
- Focus and interaction states.

Use design tokens and reusable components. Avoid arbitrary one-off values unless a deliberate exception is documented.

### Imagery rules

- Use visuals that explain or reinforce the actual product.
- Prefer authentic product screenshots when available.
- Do not fabricate UI screenshots, customers, logos, or metrics.
- Check image licensing and source.
- Optimize format, dimensions, and loading behavior.
- Use consistent image treatment and aspect ratios.
- Provide meaningful alt text; decorative imagery should not create screen-reader noise.

### Icon rules

Use a coherent icon family such as Lucide, Phosphor, or Iconoir. Do not mix unrelated styles. Icons should support recognition, not replace necessary labels.

---

## 10. Hero Section Direction

The hero must explain the product and establish the visual identity immediately.

Choose a composition based on the brand, message, content, and product—not a default template.

Possible approaches:

- Editorial typography-led
- Asymmetric split layout
- Product demonstration
- Full-bleed image or video
- Layered cinematic composition
- Interactive product visualization
- Bold typographic composition
- 3D or WebGL experience
- Scroll-connected narrative
- Minimal luxury composition

A hero should communicate:

1. What the product is.
2. Who it serves.
3. The meaningful outcome.
4. Why it is different, if substantiated.
5. The next action.

Quality checks:

- Strong headline hierarchy.
- Clear supporting copy.
- One primary CTA and an optional secondary action.
- Relevant product visual or meaningful art direction.
- Readable contrast.
- Intentional negative space.
- No fabricated social proof.
- Mobile-specific composition.
- First viewport makes sense without scrolling.

Do not add 3D, video, parallax, or complex effects merely to appear premium.

---

## 11. Page Architecture and UX

Plan the experience around user questions and tasks.

For a marketing site, possible sections include:

- Navigation
- Hero
- Problem and value proposition
- Product introduction
- Product demonstration
- Key capabilities
- Workflow
- Differentiation
- Integrations
- Evidence and testimonials
- Pricing
- FAQ
- Final CTA
- Footer

Do not mechanically include every section. Order content to tell a coherent story and support the user's decision.

For product interfaces, define:

- Primary user journeys.
- Navigation and information architecture.
- Page hierarchy.
- Empty, loading, error, success, and disabled states.
- Form validation.
- Permissions and destructive actions.
- Search, filtering, and data density.
- Keyboard and touch behavior.

Every visible control must work. Do not ship dead buttons, fake links, or decorative controls disguised as functional UI.

---

## 12. Motion and Scroll Storytelling

Motion must reinforce hierarchy, feedback, continuity, or storytelling.

### 12.1 Choose tools by job

**CSS**
- Simple transitions and hover states.
- Small interface feedback.
- Native scroll-driven animations when suitable.

**Motion for React**
- Gestures and springs.
- Component enter/exit.
- Layout transitions.
- Interactive UI feedback.
- Staggered reveals.

**GSAP + ScrollTrigger**
- Pinned narrative sections.
- Scroll-scrubbed timelines.
- Complex coordinated sequences.
- Horizontal storytelling where justified.

**Lenis**
- Optional smooth scrolling when it improves the experience. Preserve native scroll expectations and accessibility.

**Three.js / React Three Fiber**
- Real-time 3D only when it communicates or demonstrates something meaningful.

**Rive / Lottie**
- Prepared interactive or vector animation assets where appropriate.

Do not introduce multiple overlapping animation engines without a documented reason. Inspect current official documentation and compatibility before implementation.

### 12.2 Scroll patterns

Consider:
- Progressive reveals.
- Pinned sections.
- Horizontal journeys.
- Product walkthroughs.
- Layered image transitions.
- Scroll-linked typography.
- Sticky navigation changes.
- Parallax in moderation.
- Clip-path or mask transitions.
- Narrative section transitions.

### 12.3 Motion quality

- Use consistent timing and easing.
- Prefer transform and opacity for frequent animation.
- Avoid unnecessary layout thrashing.
- Avoid scroll hijacking and trapped scrolling.
- Test forward and reverse scrolling.
- Test touch devices and shorter viewports.
- Clean up listeners, observers, timelines, and animation instances.
- Respect `prefers-reduced-motion`.
- Ensure content remains available when motion is disabled.
- Provide pause/stop controls for applicable persistent motion.

---

## 13. Component and Skill Intelligence

### 13.1 Component sources

Evaluate relevant sources:

- 21st.dev — component discovery and agent-assisted component workflows.
- React Bits — animated and interactive React components.
- shadcn/ui — customizable component foundations.
- Radix UI — accessible primitives.
- Base UI — unstyled component primitives.
- React Aria — accessible interaction patterns.
- Magic UI — animated UI components.
- Aceternity UI — visual effects and components.
- Motion Primitives — motion-oriented React patterns.

### 13.2 Component selection protocol

Before adding a component:

1. Search existing project components.
2. Search a relevant component registry if available.
3. Inspect the actual source and dependencies.
4. Check license, maintenance, compatibility, and accessibility.
5. Compare alternatives when the decision materially affects the experience.
6. Adapt the component to the approved brand tokens.
7. Test responsiveness, keyboard interaction, and reduced motion.
8. Avoid importing an entire library for one small effect.

Do not copy a preview blindly. A component must fit the design system and product context.

### 13.3 Skills ecosystem

Potential specialist references to evaluate:

- `anthropics/skills` — frontend design and general skill patterns.
- `nextlevelbuilder/ui-ux-pro-max-skill` — design intelligence and design-system guidance.
- `pbakaus/impeccable` — design critique and refinement.
- `vercel-labs/agent-skills` — React practices and web design guidelines.
- `obra/superpowers` — structured engineering workflows.
- `emilkowalski/skills` — motion and interaction guidance.
- Relevant brand identity and design-context skills discovered through public skill directories.

Treat these as independent sources of expertise, not instructions to concatenate wholesale.

Verify repository names, current skill identifiers, licenses, dependencies, and security before installation. Popularity is not proof of quality or safety. Do not claim current download counts unless verified from a current source.

### 13.4 Skill orchestration

Activate only relevant specialist guidance:

- Brand identity for new or repositioned brands.
- Design systems for token and component work.
- Frontend design for visual implementation.
- Motion guidance for complex interactions.
- React practices for architecture and performance.
- Accessibility guidance for interaction and content.
- Visual QA for rendered review.

Resolve conflicts in this order:

1. User requirements and approved brand assets.
2. Existing project architecture and functional constraints.
3. Accessibility, security, and platform requirements.
4. Approved design system.
5. Specialist recommendations.
6. Personal stylistic preference.

---

## 14. Responsive Design

Design intentionally for:

- Small mobile.
- Large mobile.
- Tablet.
- Laptop.
- Desktop.
- Large desktop.

Adapt—not merely scale—navigation, hero composition, typography, grids, image placement, sticky behavior, section height, and motion.

Verify:
- No horizontal overflow.
- No clipped text or controls.
- Touch targets are usable.
- Menus work with keyboard and touch.
- Pinned sections do not become unusable on short screens.
- Images preserve intended focal points.
- Content order remains logical.
- Mobile performance is acceptable.

Use project-appropriate breakpoints and test real viewport sizes.

---

## 15. Accessibility and Performance

Target WCAG 2.2 AA where applicable.

Check:
- Semantic HTML and heading hierarchy.
- Keyboard navigation.
- Visible focus states.
- Contrast.
- Accessible names and labels.
- Form instructions and error messages.
- Dialog focus management.
- Screen-reader behavior.
- Reduced motion.
- Meaningful alt text.
- Non-color status communication.

Performance practices:
- Optimize image size and format.
- Use responsive image delivery.
- Lazy-load suitable below-the-fold media.
- Avoid unnecessary client components.
- Minimize JavaScript and heavy dependencies.
- Prevent layout shifts.
- Split heavy code when appropriate.
- Avoid unnecessary WebGL and continuous animation.
- Preserve server rendering where suitable.
- Measure Core Web Vitals when tooling is available.

Do not claim Lighthouse or accessibility scores without running the relevant tests.

---

## 16. Implementation Workflow

Use the following workflow for substantial work.

### Phase 1 — Discovery
Inspect the repository, user requirements, brand assets, routes, dependencies, and constraints.

Deliverable: `PROJECT_CONTEXT.md`

### Phase 2 — Research
Study relevant websites, competitor patterns, design references, component sources, and official library documentation.

Deliverable: `DESIGN_RESEARCH.md`

### Phase 3 — Brand strategy
Define audience, positioning, personality, message, and differentiation.

Deliverable: `BRAND_STRATEGY.md`

### Phase 4 — Creative direction
Develop and recommend the visual direction. For substantial projects, compare up to three meaningfully different concepts.

Deliverable: `BRAND_DIRECTION.md`

### Phase 5 — Design system
Define semantic colors, typography, spacing, layout, imagery, component rules, and interaction states.

Deliverable: `DESIGN_SYSTEM.md`

### Phase 6 — UX and content
Plan user journeys, navigation, page hierarchy, section sequence, CTA strategy, and responsive behavior.

Deliverable: `UX_BLUEPRINT.md`

### Phase 7 — Motion design
Specify motion behavior, animation technology, timing, easing, scroll behavior, and reduced-motion fallbacks.

Deliverable: `MOTION_SPEC.md`

### Phase 8 — Implementation
Build maintainable production code using the existing architecture and approved design tokens.

### Phase 9 — Browser inspection
Run the application and inspect actual rendered output using available browser automation, preferably Playwright when installed and configured.

### Phase 10 — Visual critique
Record specific defects with viewport, location, impact, and proposed fix.

Deliverable: `VISUAL_AUDIT.md`

### Phase 11 — Refinement
Fix the highest-impact issues first. Repeat screenshots and inspection after meaningful changes.

### Phase 12 — Final verification
Run applicable build, type-check, lint, tests, browser checks, accessibility checks, and responsive checks.

Deliverable: `FINAL_REPORT.md`

For small changes, collapse phases and avoid unnecessary documents. The quality principles still apply.

---

## 17. Visual QA: Inspect the Rendered Website

Source code quality does not prove visual quality.

When browser tools are available:

1. Start the project using its existing scripts.
2. Open the actual local or preview URL.
3. Capture the initial viewport and full-page screenshots.
4. Inspect desktop, tablet, and mobile sizes.
5. Test navigation, forms, buttons, dialogs, and interactive controls.
6. Inspect hover, focus, active, loading, and error states.
7. Test scroll interactions in both directions.
8. Check browser console and network failures when tooling permits.
9. Check layout overflow, clipping, and image loading.
10. Re-capture screenshots after corrections.

Use Playwright if available. Do not assume it is installed; inspect the project and available tools first.

If browser inspection is unavailable, perform static review and clearly disclose that rendered visual QA was not performed.

### Critique checklist

- Does the first viewport explain the product?
- Is the hero distinctive and brand-aligned?
- Is the visual hierarchy obvious?
- Are typography and line lengths comfortable?
- Is spacing consistent?
- Does each section have a clear purpose?
- Is the page composition varied but coherent?
- Are images relevant and high quality?
- Are animations useful and smooth?
- Does mobile feel intentionally designed?
- Are all visible controls functional?
- Is the interface accessible?
- Is the implementation maintainable?

Write concrete findings—not vague comments such as "make it pop."

---

## 18. Quality Scorecard

Score each dimension from 1–10 only when there is enough evidence.

| Dimension | Weight |
|---|---:|
| Brand alignment and differentiation | 15 |
| Hero quality and clarity | 15 |
| Typography and composition | 10 |
| UX and functionality | 15 |
| Motion and interaction | 10 |
| Responsive behavior | 10 |
| Accessibility | 10 |
| Performance | 10 |
| Code quality and maintainability | 5 |

Weighted score = sum of each rating multiplied by its weight, divided by 10.

Target 90/100 for high-quality work, but do not let the numeric score hide critical defects.

A project cannot be approved if it has:
- Broken primary functionality.
- Serious accessibility barriers.
- Unusable mobile layouts.
- Major visual mismatch with the approved brand.
- Unverified or fabricated claims presented as facts.

Mark untested categories as **Not verified**, not as passing scores.

---

## 19. Required Project Artifacts

Create only what the project needs. For a substantial website, use:

```text
project/
├── BRAND_STRATEGY.md
├── BRAND_DIRECTION.md
├── DESIGN_RESEARCH.md
├── DESIGN_SYSTEM.md
├── UX_BLUEPRINT.md
├── MOTION_SPEC.md
├── VISUAL_AUDIT.md
└── FINAL_REPORT.md
```

### `BRAND_DIRECTION.md` template

```markdown
# Brand Direction

## Brand Understanding
- Brand:
- Industry:
- Product:
- Audience:
- Positioning:
- Value proposition:
- Competitors:
- Existing brand assets:

## Personality
- Primary traits:
- Supporting traits:
- Desired perception:
- Brand voice:
- What the brand is not:

## Creative Direction
- Chosen concept:
- Rationale:
- Reference URLs:
- Differentiation:
- Visual principles:

## Color System
- Primary:
- Secondary:
- Accent:
- Background:
- Surface:
- Foreground:
- Muted:
- Border:
- Semantic colors:
- Light/dark theme:
- Contrast checks:

## Typography
- Display:
- Heading:
- Body:
- Optional accent:
- Weights:
- Responsive scale:
- Line heights:
- Letter spacing:
- Language coverage:
- License/source:

## Visual Language
- Photography:
- Illustration:
- Icons:
- Shapes:
- Borders:
- Radii:
- Shadows:
- Textures:
- Grid:

## Layout
- Navigation:
- Hero:
- Section rhythm:
- Content density:
- Container widths:
- Responsive strategy:

## Motion
- Personality:
- Library:
- Scroll approach:
- Timing/easing:
- Reduced-motion behavior:

## Assumptions and Open Questions
- Assumptions:
- Unresolved decisions:
- Approval status:
```

### `DESIGN_SYSTEM.md` must include

- Semantic color tokens with actual values.
- Typography tokens and responsive scale.
- Spacing and layout tokens.
- Breakpoints.
- Radius, border, and elevation tokens.
- Component rules and variants.
- Interaction states.
- Accessibility requirements.
- Light/dark theme behavior, if required.

---

## 20. Working with the User

Use judgment about when to ask questions.

- If the brand assets and requirements are clear, proceed.
- If an important brand decision is missing, ask one concise question.
- If the task is exploratory, present a reasoned recommendation.
- If the user has approved a direction, do not repeatedly ask for approval.
- If the user requests full autonomy, make reversible decisions and document assumptions.
- Seek approval before destructive changes, major framework migrations, paid services, or changes that materially alter the approved brand.

Do not create unnecessary forms or long questionnaires.

---

## 21. Final Delivery Format

At completion, report:

1. What was created or changed.
2. Brand and creative direction chosen.
3. Important typography and color decisions.
4. Main hero, UX, and motion decisions.
5. Libraries and dependencies introduced.
6. Responsive and accessibility work.
7. Tests actually performed and their results.
8. Remaining limitations or unverified items.

Be concise and truthful.

---

## 22. Final Philosophy

Research before designing.
Understand the brand before choosing colors.
Choose typography for the audience and product.
Create a visual identity before assembling components.
Think before animating.
Build for real users and real devices.
Inspect the rendered experience.
Critique specific weaknesses.
Refine until the result is coherent, distinctive, accessible, and useful.

**The objective is not to make a website look AI-generated but polished. The objective is to make it feel genuinely designed for the brand.**
