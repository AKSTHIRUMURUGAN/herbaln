Absolutely. For HerbalN, I would build the experience like a **premium, editorial natural-wellness brand** — combining Apple's product storytelling, Linear's precision, and high-end skincare/wellness website interactions.

The important distinction: don't make it look like a generic Shopify template or an AI-generated landing page. The animations, product photography, typography, and interactions should communicate **trust, transparency, education, and care**.

Since HerbalN requires a call before order approval and uses COD, the entire experience should guide visitors through:

**Discover → Understand → Request a Call → Decide → Confirm → COD Dispatch**

Below is a master instruction you can give to your Antigravity coding agent. It also tells the agent how to research libraries, use product-specific visual assets, and avoid unnecessary 3D or animation.

## **1. Recommended frontend library stack**

Don't install every popular library. Give each library a specific job.

[99 GSAP animation examples and demos with code (2026) | GSAP Vault](https://images.openai.com/static-rsc-4/tdx9C-PfwBsXha4Ku-hIUJXiJWWb4V5EhBtL0-Usur49a8gvJoSeNv9zNqgS-hLGbC_T0nbBA2Ff5yhK2kkzJmiWJhkzcUysasZEQpQjgkZH2QOuAVjraEvwIsPPvoaKQjzyBXYJFueHLE0fWrzthIkq6UsVIAkt1fuoDxydiyo?purpose=inline)

**GSAP + ScrollTrigger**&#x20;

Primary scroll engine



- Pinned storytelling sections.
- Product bottle rotation and ingredient reveals.
- Scroll-scrubbed video/image sequences.
- Timeline-based transitions and parallax.

  Best for complex, precise scroll choreography.

  [Official documentation](https://gsap.com/docs/v3/Plugins/ScrollTrigger/?utm_source=chatgpt.com) · [GSAP demos](https://gsap.com/demos/?utm_source=chatgpt.com)&#x20;

  [image](https://www.google.com/s2/favicons?domain=https://gsap.com\&sz=32)

  Docs & Learning+1



[Examples: React, JavaScript, and Vue animation snippets | Motion](https://images.openai.com/static-rsc-4/3af02LewEV4HzEo0PfVA3OY76BhbHMwCtZalVuRH8EuVO-N_9boII4r5hpwR-bhxID9AZkIuj8q09K1N2FF-Cvydsgia7_UIE91NYHM7FywpC2hdAYuLhReHmlxgb9KSUzQB1Jh1PtnUQX4uJCX7z_HWbLaxWEyeTKsSNrlL6ZM?purpose=inline)

**Motion for React**&#x20;

Micro-interactions



- Smooth page transitions.
- Button, menu and modal animations.
- Text reveals and card interactions.
- Scroll-linked opacity and transforms.

  [Official documentation](https://motion.dev/?utm_source=chatgpt.com)

[Lenis - Awwwards SOTD](https://images.openai.com/static-rsc-4/9N-EpN4EAxaGNsaoiTedfcnc9fguBR--WmVB2XDH51zqD_ZDriRCGuwA0CyCSBf3NIay4tOXh8LJcwuI9eMhOaNqu0tGOsEBAo_ia3Jcq3FTZqHfpFfpYpZ_wySS9VwM3wMnHqZJl5z65Ao5aLxgsUoDuiyMlcUH-dD7FeK9dug?purpose=inline)

**Lenis**&#x20;

Optional



- Smooth desktop scrolling.
- Integrates with Motion and GSAP.
- Respects reduced-motion preferences in current versions.

  Use only after testing native scrolling, touch behaviour and accessibility. Smooth scrolling must never feel like scroll hijacking.

  [Lenis](https://github.com/darkroomengineering/lenis?utm_source=chatgpt.com) · [Motion integration](https://motion.dev/docs/lenis?utm_source=chatgpt.com)&#x20;

  [image](https://www.google.com/s2/favicons?domain=https://motion.dev\&sz=32)

  Motion



[Oakley Encoder sports glasses - Awwwards Honorable Mention](https://images.openai.com/static-rsc-4/desmAq9Ys09hoPRnmtt2i-ye0-R6Iu29I7SqL0dXdrG5-MrScTn1gbEk4Jza2VGOFVccrvE-JTlCq-aib_emCICdAePNiRr6xWSgfHenP8rx-JVloP55UPsUetB_4hCtExsXxFvUDcF-uPTv1d4bbqvrEmk6EhwZ-LzdqpbAD68?purpose=inline)

**React Three Fiber + Drei**&#x20;

Selective 3D



- Realistic 3D product presentation.
- Rotating product containers.
- Camera movement and interactive scenes.
- Scroll-controlled 3D storytelling.

  Only use when an actual 3D asset adds value. A good product video can be better and faster.

  [React Three Fiber docs](https://r3f.docs.pmnd.rs/?utm_source=chatgpt.com) · [Drei docs](https://drei.docs.pmnd.rs/?utm_source=chatgpt.com)

## **2. Component libraries and design references**

These are worth exploring through your IDE agent. Use them as a component source and inspiration library, not as a reason to make every section look alike.

[20+ Animated Hero Section Components for React & Tailwind | 21st](https://images.openai.com/static-rsc-4/tWhoF6S0FqDR8yb3L3VapwO4suFauESB7rQbvLFJyDSrEcFC444AkHPwifW1bTpo7-9Y1ETubGxPPg1h8nGqEs-ummPZ3vP38gwPv4CahWaq5nJKc9qEqEIsaOHPw8xZUGHvXieJJsyvofUfuCUVeU_tduwoYJQgRBTtoDxzpVU?purpose=inline)

**21st.dev**

Discover high-quality hero sections, shaders, navigation, cards, and community components. Particularly useful for AI coding agents.

[Explore 21st.dev](https://21st.dev/?utm_source=chatgpt.com)&#x20;

[image](https://www.google.com/s2/favicons?domain=https://docs.21st.dev\&sz=32)

21st+1



[React Bits by Davidhdev - A React Template | Built At Lightspeed](https://images.openai.com/static-rsc-4/MiLOET9qu6lO41Lmm1dT_LrvGeKTd192QMOX8piMbxQijB-UHaLvFYHhxuCdPVvmhaG1v72fXN8h0fOmh_iwmHgpd5g_VXu22nKGEPXlMxDJCT-wed3M91sstzV5_l7vM4UJxJaPbPMoOH5yoBmNH-6V5eEHFWf0ez5TZCjR0Ok?purpose=inline)

**React Bits**

Text reveals, image effects, animated backgrounds, carousels, buttons and interactive components. A strong source of individual effects.

[Browse React Bits](https://www.reactbits.dev/?utm_source=chatgpt.com)&#x20;

[image](https://www.google.com/s2/favicons?domain=https://www.reactbits.dev\&sz=32)

Free React Components+1



[Hero Parallax | Aceternity UI](https://images.openai.com/static-rsc-4/buZv0ji6B_I_z-oe0_v3Vdksk4F5ynY1_irbdoAZfEi4PGm0pIOWl9ziioddDbeKJnTDuK_47LFgkAKrV22q8_aEVihOdIPZh_pMhSY-RM0cfAEVItzBSyU9bLGFlACuGq3ZbWdI_muse_mRsAhSlwK7KAoKnrp62iYd-xcTzw4?purpose=inline)

**Aceternity UI**

Sticky scroll reveal, parallax, Apple-style cards, 3D container scroll, animated navigation and hero blocks.

[Browse Aceternity UI](https://ui.aceternity.com/?utm_source=chatgpt.com)&#x20;

[image](https://www.google.com/s2/favicons?domain=https://ui.aceternity.com\&sz=32)

React & Tailwind CSS Component Library+1



[What is the difference between Radix and shadcn-ui? — WorkOS](https://images.openai.com/static-rsc-4/pCGOpZsdKPQEHkX6ON3n6ofh4L7xuQOkvNrKqQD9pXW3HXPONxhDhodAZqD5yzyIp9QoH6R2BGhBLvvxOOS4XOZkP97-VOQoVAaXwzUxBcjWtWU9yW3wUte644qOQ2xcm0ogZlaKmUviPzQGgMyf11bFcZJPVcB7ry17vu_CxZM?purpose=inline)

**shadcn/ui**

Use for reliable foundations: dialogs, forms, accordions, navigation, inputs and accessible primitives.

[Explore shadcn/ui](https://ui.shadcn.com/?utm_source=chatgpt.com)

**My preferred combination for HerbalN:**

| Purpose                  | Library                            |
| ------------------------ | ---------------------------------- |
| Main scroll storytelling | GSAP ScrollTrigger                 |
| UI interactions          | Motion                             |
| Smooth scrolling         | Lenis, optional                    |
| 3D product scenes        | React Three Fiber + Drei           |
| Basic UI                 | shadcn/ui                          |
| Component discovery      | 21st.dev + React Bits + Aceternity |
| Icons                    | Lucide                             |
| Forms and validation     | React Hook Form + Zod              |

Don't combine several animation engines to achieve the same effect. One primary scroll engine and one UI animation engine are enough.

## **3. Visual direction for HerbalN**

Visual inspiration — these are mood references, not templates to copy.

[Ecommerce usability: the ultimate guide • Yoast](https://images.openai.com/static-rsc-4/kvzcWJlSwTbiohLGnhcuewQkFpMQzfA4hQ5W2l2hjOSck0LLrZplVJHXYYnZVpOFacsiCWVaUewNh5iaqmWiBb-iK2yGxSmVvxLuu8r14vJIHu-LOoVK9CwlEohxgu8L6hI8YONKPZNOo4Z9dycEwOwyBW6BjRFtQSMb9fvNxAw?purpose=inline)

**Apple-style product storytelling**

Large product visuals, controlled whitespace, purposeful scroll sequences.

[David Marquez - still life and product photographer in London — Hancock & Handsome photography agency](https://images.openai.com/static-rsc-4/hrWyFqwYJSJkOkEsvRbudVVVAbJ3R8TuG8otgk-qToU_yIBHZ9uAAcIB7awLFV2sTgS4vWff2CczijJdF3Hk1U2KjUhhxT9cOiTZDrkFGoDrw6mgzcmPJAwJ5iqSaTatlK5qstRnWq89HGsit1InN2YWUmDOdY89Wdn9GNgp3f0?purpose=inline)

**Editorial wellness aesthetic**

Ingredient photography, natural materials, sophisticated typography.

[Køb Herbal Recovery Cream 50 ml fra Jurlique - Matas](https://images.openai.com/static-rsc-4/Qj22TyiLPXemXeMOYvmBsh9F_W5iDIDKBGV9rCMFZ_-h8U3wwO-NxQILY23q1y3RKpuduIu4lqrqvOv5dy88TRPGn4o8J0C9f01l6vKnr3fYfBjxcB7Qy0HjnfJiU4T7DiQi4If8lHXaKKx4VpySRolui0ZMmFao3_hCg6g3IKA?purpose=inline)

**Premium natural brand**

Organic colours, tactile packaging, restrained visual effects.

[Estée Lauder - The ANRcade - Awwwards SOTD](https://images.openai.com/static-rsc-4/_reX8PFZkN3UPZwE5SjUR8aEv9J1SsNrI1jBzL9PQq0dq50blX5UOAwTiO2LcWc68slATatNTfAvvWcoYo-xK6SaXtwjsHMsw1R045o9dfM_O32Uw12BtyQuteRveSCRqpLtTWch8u9B4NWwFy8nEzT5YaVppuFjMnlMQBmZQwU?purpose=inline)

**Cinematic product presentation**

Video transitions, macro details and immersive product reveals.

### **Animation ideas mapped to the HerbalN customer journey**

[Jeevi Herbals — Untamed Purity for Healthy Living](https://images.openai.com/static-rsc-4/uOCilwK5kNHnb6Xj9KA7JjuqV2Q7FGJKfun80G-vemMxLSFmABJfo8FylHxcvQG9T22r1DqL4JCeNTXynz7H_YqRe1bIV1-8-sSXRN4WUjC49AC517211OUXA9v5wnlJUaDmth3qNtgmz5xtvTky-6xL4dehCKRHgbpoDJXz4ac?purpose=inline)

**01 — Cinematic hero**

- Product bottle in a natural botanical environment.
- Headline reveals in two or three stages.
- Soft image scale and background parallax.
- CTA: **Understand Before You Order**.

[Organic Cortisol Herbal Tea Bundle](https://images.openai.com/static-rsc-4/gcB-v8T_Cnnm-csX9Ve3FbMa7jR37RFfzWu_2yXxcEJI7Lq_fK1_51Ma4TBYw2FTwDgM9GUOvLg03xXifYncswhdO24k3pQlNZmYstJ4aX3iuTMiRx76JGwCHEQdgT4-_nxR_rRAKX4bUk8AYN09yzd6xqXoWOUhEVDfgqExixo?purpose=inline)

**02 — Ingredient storytelling**

- Sticky left-side headline.
- Ingredients reveal one by one as the user scrolls.
- Macro photography and ingredient details.
- Show only verified ingredients and factual descriptions.

[3d/CGI product renders || VERA :: Behance](https://images.openai.com/static-rsc-4/hdP4xLDMboDrawTrfCofT0Oh-StaZ2ismkKzbv7TRJjmuU0mOB-fhDiegT9LIgWgUdH5rnWmmXCQLieizUD4HAZqMklAEWTsfa0c2cGHTbx9lsgJnA1Xh7z6r-CrVMRVzWTCqgT6FTCAooQoPtKzm-0LxZvE7tBbeTvp5B5tqhs?purpose=inline)

**03 — Product reveal**

- Product packshot moves into the centre.
- Scroll-controlled rotation or image-sequence animation.
- Packaging details and product information appear around it.
- Keep the real packaging accurate.

[About | Eat Nourish Glow](https://images.openai.com/static-rsc-4/daDGT6LryfPi17Bs72QlGi859N9A1zG4WBi5gsFLgeqEjJseQLW1wHE16YTBHlAOpZYrb_FeCBuymgoSSgqU4MaaWTNHVIUaV3u1-BZXqpLL_34Do0BJipJPZxbHw0tf_r4DIPZ7dGT7GbKiYqGqlx7vQgbQcJsXaZ5DoET1JRE?purpose=inline)

**04 — The HerbalN difference**

- A visual five-step process.
- Explore → Request a Call → Understand → Confirm → Dispatch.
- Smooth connecting line and active-step reveal.
- Make it clear that requesting a call is not placing an order.

## **4. Master prompt for Antigravity IDE**

Copy this into your Antigravity agent. It is deliberately written as a project-level instruction, not just a homepage design prompt.

# HERBALN — PREMIUM WEBSITE REDESIGN & FRONTEND EXPERIENCE MASTER BRIEF

Act as a world-class creative director, award-winning digital product designer, senior frontend architect, motion designer, UX strategist, and performance engineer.

Your assignment is to transform the existing HerbalN website ([https://herbaln.com/](https://herbaln.com/)) into a distinctive, premium, high-trust natural wellness brand experience.

Do not create a generic e-commerce template, generic AI-generated landing page, or standard Shopify storefront.

The result should feel like a carefully art-directed digital experience inspired by the product storytelling of Apple, editorial sophistication of premium skincare brands, and precision of Linear-style interfaces.

## 1. FIRST: UNDERSTAND BEFORE IMPLEMENTING

Before modifying code:

1. Inspect the complete existing repository and understand its framework, routing, styling, assets, components, dependencies, backend, and current functionality.
2. Inspect the existing HerbalN website, all accessible pages, product information, product images, policies, and brand identity.
3. Identify existing features that must be preserved.
4. Identify inaccurate, duplicated, outdated, or unnecessary UI.
5. Inspect actual product packaging and photography before creating visual concepts.
6. Research modern frontend design patterns and animation references from 21st.dev, React Bits, Aceternity UI, shadcn/ui, GSAP showcases, and premium brand websites.
7. Select components based on the actual page requirements. Do not blindly copy reference websites.
8. Create a short implementation plan and design direction before coding.

Never invent product details, ingredients, medical benefits, testimonials, certifications, or company claims.

## 2. THE BUSINESS MODEL IS NON-NEGOTIABLE

HerbalN follows an education-first, call-before-order-approval, COD-only customer journey.

The website must NOT behave like a conventional instant-purchase e-commerce store.

Customer journey:

DISCOVER → UNDERSTAND → REQUEST A CALL → PRODUCT EXPLANATION → CUSTOMER DECISION → ORDER CONFIRMATION → COD DISPATCH.

Rules:

- A callback request is an enquiry, not an order.
- A customer must be contacted by the HerbalN team before an order is approved.
- The team explains the product, ingredients, intended use, limitations, directions, and precautions.
- The customer is free to confirm or decline.
- Never pressure a customer to purchase.
- Only after explicit customer confirmation may the order be approved.
- COD is the only payment method unless the business explicitly changes this policy.
- No online payment gateway or instant checkout.
- Never dispatch an unconfirmed enquiry.

Use appropriate CTAs:

- Request a Call
- Talk to Our Team
- Understand the Product
- Ask About This Product
- Explore Ingredients
- WhatsApp Enquiry

Do not use:

- Buy Now
- Instant Checkout
- Add to Cart
- Hurry, Order Now
- Fake scarcity or urgency.

## 3. CREATIVE DIRECTION

Develop an original visual identity based on the existing HerbalN brand and actual products.

Desired attributes:

- Premium.
- Natural.
- Modern.
- Calm.
- Trustworthy.
- Human.
- Editorial.
- Sophisticated.
- Warm and welcoming.
- Scientifically responsible in communication.

Do not blindly use generic green gradients, leaves everywhere, random botanical illustrations, glassmorphism, excessive rounded cards, or repetitive AI-generated design patterns.

Establish:

- Primary and secondary colour palette.
- Neutral surface colours.
- Typography system.
- Heading scale.
- Body typography.
- Spacing scale.
- Container widths.
- Border and radius system.
- Button system.
- Icon system.
- Image treatment.
- Animation principles.

Base the design system on the actual HerbalN logo and brand assets. Explain the design decisions briefly.

Use a maximum of two complementary font families unless a justified brand direction requires otherwise.

## 4. HERO EXPERIENCE

Create a distinctive hero, not a generic heading with a button and a product image.

Explore:

- Cinematic product photography.
- Large editorial typography.
- Layered image composition.
- Subtle botanical depth.
- Controlled parallax.
- Staggered text reveal.
- Product foreground/background separation.
- Carefully timed entrance animations.
- A clear, visible CTA.

Possible brand messaging:

"Before you choose, understand what you're choosing."

"Not a magic fix. A product you should understand first."

"Natural products deserve honest expectations."

"Know what's inside. Understand how to use it. Then decide."

Use only approved messaging and avoid unsupported claims.

The hero must communicate what HerbalN offers and why its pre-order explanation process exists.

## 5. SCROLL-BASED STORYTELLING

Use GSAP + ScrollTrigger as the primary tool for complex scroll-driven animation.

Build meaningful sequences such as:

A. Product reveal:

- Product enters the scene.
- Scale and position change with scroll progress.
- Product details are progressively revealed.
- Ingredient information appears in a coordinated sequence.

B. Ingredient story:

- Sticky visual area.
- Content transitions between ingredients.
- Image changes are synchronised with scroll.
- Text remains readable throughout.

C. Product details:

- Packaging close-ups.
- Ingredient and usage information.
- Scroll-linked image movement.
- Clear transition to product enquiry.

D. Customer journey:

- Animated five-step process.
- A visual progress indicator.
- Each step becomes active as the user scrolls.
- End with a callback CTA.

E. Video or 3D sequence:

- Use an actual product-specific video, optimized image sequence, or authentic 3D model.
- Synchronise the visual sequence with scroll.
- Avoid fake 3D made from unrelated stock imagery.

Animation must serve storytelling. Every animation must have a clear purpose.

Avoid:

- Animation on every single element.
- Excessive pinning.
- Long scroll-jacking experiences.
- Scroll snapping that traps users.
- Unnecessary mouse-following effects.
- Constant animated backgrounds.
- Excessive blur and scaling.
- Unreadable text during transitions.

## 6. MOTION AND INTERACTION LIBRARIES

Evaluate and use the following selectively:

- GSAP + ScrollTrigger: scroll-driven timelines, pinning, scrub animations, product reveals.
- Motion for React: component transitions, buttons, menus, tabs, modals, text and micro-interactions.
- Lenis: optional smooth scrolling only if it improves the actual experience and works correctly on mobile.
- React Three Fiber + Drei: only for genuinely valuable 3D product experiences.
- React Bits: animated components and text effects.
- Aceternity UI: selected scroll, parallax and hero components.
- 21st.dev: discover original component patterns and high-quality implementations.
- shadcn/ui: accessible interface primitives.
- Lucide: consistent icons.

Inspect official documentation and compatibility before installing packages.

Do not install every library. Avoid duplicate animation engines and unnecessary dependencies.

Prefer a maintainable, documented animation architecture with proper cleanup and responsive configurations.

## 7. PRODUCT-SPECIFIC VISUAL ASSETS

Real product accuracy is essential.

Use actual HerbalN product photographs as reference inputs.

When a required image or video is missing:

1. Identify the exact asset required.
2. Determine the product, composition, aspect ratio, intended section, and visual style.
3. Write a professional generation prompt specific to that actual product.
4. Use the real product photograph as a reference image.
5. Generate or request the asset through an appropriate image/video generation tool.
6. Inspect the output for packaging, label, colour, shape, proportions, and brand accuracy.
7. Reject any asset that changes the product identity or introduces fake text.
8. Keep a clear asset manifest with file names, usage, formats, and dimensions.

Do not create random stock-looking product images just to fill empty space.

For product packaging, preserve:

- Actual bottle or container shape.
- Actual cap.
- Actual label.
- Actual logo.
- Actual product name.
- Actual colours.
- Correct proportions.

Do not ask an image generator to invent packaging text. Use the real product image as the visual reference and overlay approved typography separately where needed.

## 8. PRODUCT PAGE EXPERIENCE

Every product page should make it easy to understand:

- What the product is.
- Who it is intended for, based only on approved information.
- Actual ingredients.
- Directions for use.
- Important precautions.
- Limitations and realistic expectations.
- Relevant product documentation.
- Frequently asked questions.
- Price and pack size, where verified.
- Request a Call CTA.
- Optional WhatsApp enquiry.

Do not promise instant, guaranteed, permanent, or overnight results.

Do not imply that natural means automatically risk-free.

## 9. MOBILE-FIRST EXPERIENCE

The mobile experience must be designed independently, not simply shrink the desktop layout.

Requirements:

- Native-feeling touch interactions.
- No hover-dependent functionality.
- No horizontal overflow.
- No forced horizontal scrolling.
- Readable typography.
- Large touch targets.
- Optimised images and videos.
- Responsive product presentation.
- Simplified mobile animation timelines.
- No complex desktop pinning on small screens unless it works perfectly.
- Respect reduced-motion preferences.
- Avoid scroll lag and layout shifts.
- Ensure callback and WhatsApp actions are always easy to access.

Use simpler mobile alternatives for heavy desktop animations.

## 10. PERFORMANCE AND ACCESSIBILITY

Performance is part of design quality.

- Use Next.js image optimisation where compatible with the existing stack.
- Prefer AVIF/WebP images.
- Use responsive image sizes.
- Lazy-load below-the-fold assets.
- Do not lazy-load the primary hero image unnecessarily.
- Use poster frames for videos.
- Compress videos and serve appropriate formats.
- Use transforms and opacity for animation where possible.
- Avoid unnecessary React re-renders.
- Dynamically load expensive 3D scenes.
- Clean up GSAP timelines, observers, and event listeners.
- Respect prefers-reduced-motion.
- Maintain semantic HTML and keyboard navigation.
- Check colour contrast.
- Ensure forms have accessible labels and useful validation.

Test actual performance on mobile and mid-range devices.

## 11. COMPONENT AND DESIGN RESEARCH

Before implementing a complex component, inspect:

- 21st.dev
- React Bits
- Aceternity UI
- shadcn/ui
- GSAP official demos
- Motion official examples
- Premium wellness and skincare brand websites.

Look for:

- Product hero sections.
- Sticky scroll storytelling.
- Cinematic image reveals.
- Product galleries.
- Ingredient storytelling.
- Scroll progress indicators.
- Editorial typography.
- Animated accordions.
- Refined navigation.
- Product enquiry forms.
- Mobile interactions.

Use inspiration to create an original HerbalN design. Do not copy another brand's exact website or visual identity.

## 12. QUALITY CONTROL

After implementation:

- Run the application.
- Inspect every route.
- Test all buttons and links.
- Test the callback form.
- Test mobile and desktop layouts.
- Test animation on actual scroll.
- Test reverse scrolling.
- Test resize behaviour.
- Check for hydration issues.
- Check console errors.
- Check image and video loading.
- Check performance and accessibility.
- Confirm that no legacy cart or checkout flow remains.
- Confirm that COD and call-before-confirmation messaging is consistent.

Do not report a feature as complete until it has actually been tested.

## 13. FINAL EXPECTATION

Deliver a website that feels deliberately art-directed, premium, memorable, fast, responsive, and trustworthy.

The experience should feel like a brand that respects the customer enough to explain before selling.

Do not sacrifice usability for visual effects.

Do not generate generic AI-looking sections.

Do not use animation merely to impress.

Make every visual decision support the HerbalN brand story and customer journey.

Start by auditing the existing repository and preparing the design and implementation plan. Then implement the experience systematically, validating each page and interaction.

## **5. Professional image and video generation prompts**

The agent should not ask for generic "herbal product images". It should create assets around the actual HerbalN product, with the uploaded product photograph as the reference.

Here are reusable prompts for your image/video generation workflow.

**A. Hero product photography**

[The VORÀ Masterpiece Collection | 2-Piece Luxury Hair Oil Set  – Vora](https://images.openai.com/static-rsc-4/GZSXgDbhCXk9gGtMgBHOfArLYZyIAl4i5IbjD2xyFOrDSS7LHB-GqBdcs1uBxdvvf2PV47KF42iLbcsAu_g0XE0euuZ1set837UyDk8UT9lZ1N6pAvQNRPVKrlRAorV8kaayo9_jPdZK1QTAI5BaH2hNcwBoWUwI9S6H-9LamNc?purpose=inline)

[vorahair.com](https://vorahair.com/products/the-solea-masterpiece-collection-2-piece-set?utm_source=chatgpt.com)

Create a premium, photorealistic advertising campaign image using the uploaded HerbalN product photograph as the exact product reference.

Place the real product in a sophisticated natural botanical environment with carefully composed leaves, subtle natural textures, warm directional sunlight, elegant shadows, and realistic depth.

Creative direction: luxury wellness editorial photography, premium skincare advertising, refined cinematic lighting, sophisticated art direction, natural colour grading.

CRITICAL PRODUCT ACCURACY:\
Preserve the exact original product packaging, bottle silhouette, cap, label, brand name, logo, colours, and proportions. Do not redesign or invent packaging. Do not generate new text or fake label details.

Composition: product positioned slightly to the right, with generous clean negative space on the left for website headline and CTA.

Camera: professional commercial product photography, realistic materials, controlled depth of field, high detail.

Output: wide 16:9 website hero composition, premium and realistic, no watermark, no extra products, no text overlays.

**B. Ingredient macro photography**

[About  – SallyZen](https://images.openai.com/static-rsc-4/CSnsIfLfTDYrCtkpatUm2vEX4AVM6WCWR-OgG8ChmT1jLphiv8QcOoW7-8ZiNSp6NkSfqeojA_TELwyMuYkFhREzbVsCV8FgdTgN44XAzO0jdKNKxDebAb4yPfheWh4rdfgC5WR6u-Vk0hrmIirf7dc8EhEXQMz26dE-2FSE2CM?purpose=inline)

[sallyzen.co.kr](https://sallyzen.co.kr/pages/about?utm_source=chatgpt.com)

Create an editorial macro photography scene featuring only the verified ingredients supplied for the actual HerbalN product.

Arrange the real ingredients naturally using elegant botanical composition, tactile natural surfaces, delicate shadows, and soft directional daylight.

Style: premium natural wellness editorial, luxury skincare campaign, sophisticated organic colour grading, macro commercial photography.

Show accurate ingredient appearance and realistic textures. Do not add ingredients that are not listed. No invented medicinal effects, glowing particles, magical energy, medical imagery, text, logos, or labels.

Wide 16:9 composition with clean negative space for website content. Ultra-realistic photography.

**C. Cinematic product video**

[Рекламний AI-ролик: Товарна зйомка для бренду Choice (Хлорофіл) – робота з портфоліо фрилансера Ольги | приклад з категорії AI створення відео (№2021110)](https://images.openai.com/static-rsc-4/xQP5cHcc4VobeTtnQXPiMWbbrM6tvQtOvGaFDjhZ8sF6lwxFZk15FeCDHj7RODvZQVQwexcqla-oW2c3vUcCdYYOcFQw1Ts4xG8nmI8E_VlSWS9RmN9nRU5D6BUy45CfWGtl5c3LJxWCaL-dNwiEOPpfUNJmdjqt-JA0XtuuJe4?purpose=inline)

[freelancehunt.com](https://freelancehunt.com/ua/showcase/work/ai-video-dlya-brendu-tovarna-zyomka/2021110.html?utm_source=chatgpt.com)

Create a premium cinematic commercial video using the uploaded HerbalN product photograph as the exact visual reference.

The product remains visually identical throughout the video.

Scene direction:\
A refined botanical environment. Soft natural light moves across the background. The camera slowly pushes toward the product. Delicate natural shadows shift. Small botanical elements move subtly in a gentle breeze. The product is revealed with a sophisticated cinematic camera movement.

Camera movement: slow controlled dolly-in, subtle orbit, macro close-up of the actual packaging, smooth transition to a final centred hero composition.

Visual style: luxury wellness advertising, authentic commercial cinematography, photorealistic, elegant natural colour grading.

No packaging transformation, no label distortion, no new text, no artificial glow, no exaggerated effects, no fake claims.

Duration: 6–8 seconds. Wide 16:9. Create a clean composition that can also be used as a website video background. Avoid rapid movement.

**D. Scroll-controlled product reveal sequence**

[Trio of Cosmetic Bottles Displayed on Pastel Green Surface](https://images.openai.com/static-rsc-4/QZSXlT3Yi-eamViItLJlWC2GsZuH7o4QU6VEhA3AR96DVI87xcOZA6gsNCwEnQY1ism2i9yfRLcS9zXQUKqm-p-9NLJkACwTU6zVL0utx7xZAbckPKW7-wK_BjqPUw31Qfys_Jq0FxRDW-feNAe5alJVJYAJswY9SkLBo8IzD7KThnXCQgzh4TE3nXD8lC_V?purpose=inline)

Create a consistent multi-frame product photography sequence using the supplied actual HerbalN product as the reference.

Generate a sequence of evenly spaced camera views of the exact same product:

1. Front three-quarter view.
2. Slight rotation toward the side.
3. Side view showing authentic packaging.
4. Back view, only if the actual back label reference is provided.
5. Rotation toward the opposite three-quarter view.
6. Return to the original front-facing position.

The product must remain identical in every frame: same packaging, logo, label, cap, colour, shape, and proportions.

Keep camera, lighting, background, scale, and product placement consistent. No additional props changing between frames.

This sequence is intended for a scroll-controlled image sequence on a premium product website.

Do not invent label text or unseen packaging details. Photorealistic commercial product photography, consistent composition, high resolution.

**Important:** For an actual scroll-controlled video, ask the agent to implement a frame sequence or a scrub-capable video with a suitable poster frame. A normal autoplay video is not automatically a scroll animation.

## **6. What the agent should implement on desktop and mobile**

| Experience  | Desktop                          | Mobile                                   |
| ----------- | -------------------------------- | ---------------------------------------- |
| Hero        | Cinematic layered reveal         | Lightweight product reveal               |
| Product     | Scroll rotation / image sequence | Swipe gallery or simple image transition |
| Ingredients | Sticky storytelling              | Stacked reveal                           |
| Video       | Scroll-scrubbed sequence         | Optimised playback or poster             |
| Cards       | Subtle hover interaction         | Touch-friendly interaction               |
| Navigation  | Refined sticky header            | Compact mobile menu                      |
| CTA         | Animated button                  | Fixed or easy-to-reach enquiry CTA       |
| Process     | Scroll-progress timeline         | Vertical step sequence                   |

## **7. My recommended implementation order**

Don't try to build the entire animated website in one massive pass.

1. **Research and design system:** Audit actual site and products, establish visual identity, typography and colour palette.
2. **Homepage:** Build hero, brand philosophy, ingredient story, process and CTA.
3. **Product pages:** Accurate information, gallery, directions, precautions and callback enquiry.
4. **Motion pass:** Add GSAP sequences, Motion interactions and only necessary 3D/video.
5. **Mobile pass:** Redesign animation behaviour for touch devices and smaller screens.
6. **Final quality pass:** Test forms, COD messaging, responsive layouts, loading speed and accessibility.

**One additional recommendation:** Have your Antigravity agent maintain a `DESIGN_SYSTEM.md`, `ANIMATION_GUIDELINES.md`, `ASSET_MANIFEST.md`, and `IMPLEMENTATION_PLAN.md`. This prevents the agent from repeatedly inventing new styles and animation patterns as the project grows.

The end goal should be a website where the visitor remembers the experience, understands the product, and trusts the brand — not simply a website with lots of animations.