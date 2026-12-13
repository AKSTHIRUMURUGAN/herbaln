"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Check, MessageCircle, PhoneCall, ShieldCheck } from "lucide-react";
import {
  BRAND,
  CUSTOMER_STORIES,
  HOMEPAGE_FAQS,
  ORDERING_JOURNEY,
  PRE_ORDER_CALL_STEPS,
  PRODUCTS,
  SLIM_CARE_BODY_BENEFITS,
  SLIM_CARE_RESULT_PILLARS,
  TRUST_BADGES,
  WHY_CHOOSE_SLIM_CARE,
  WHY_HERBALN,
} from "@/lib/data";
import { useCallbackModal } from "./SmoothScrollProvider";
import { IngredientStory } from "./IngredientStory";
import { FaqAccordion } from "./FaqAccordion";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export function HomeExperience() {
  const { openCallback } = useCallbackModal();
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeBlendSlug, setActiveBlendSlug] = useState(PRODUCTS[0].slug);

  const activeProduct = PRODUCTS.find((p) => p.slug === activeBlendSlug) ?? PRODUCTS[0];

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      // 01 — Hero Lead + Support entrance
      gsap.fromTo(
        ".hero-stagger",
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
        }
      );

      // Hero poster scroll parallax
      gsap.to(".hero-visual-parallax", {
        y: -28,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero-section",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // 02 — Philosophy hairline draw & editorial glide
      gsap.fromTo(
        ".philosophy-line",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "#philosophy-section",
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".philosophy-reveal",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "#philosophy-section",
            start: "top 80%",
            once: true,
          },
        }
      );

      // 03 — Product Spotlight cards & image lens settle
      gsap.fromTo(
        ".product-spotlight-card",
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.14,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "#products-spotlight",
            start: "top 80%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".spotlight-img",
        { scale: 1.07 },
        {
          scale: 1,
          duration: 1.0,
          stagger: 0.14,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "#products-spotlight",
            start: "top 80%",
            once: true,
          },
        }
      );

      // 04 — Inside the Blend ingredient wave
      gsap.fromTo(
        ".ingredient-card",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: { amount: 0.35, ease: "power2.in" },
          ease: "power2.out",
          scrollTrigger: {
            trigger: "#inside-the-blend",
            start: "top 75%",
            once: true,
          },
        }
      );

      // 04B — How Natural Slim Care Works in Your Body
      gsap.fromTo(
        ".body-benefit-card",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: { amount: 0.35, ease: "power2.in" },
          ease: "power2.out",
          scrollTrigger: {
            trigger: "#how-it-works-body",
            start: "top 78%",
            once: true,
          },
        }
      );

      // 05 — Simple Routine connecting line + 3 steps
      gsap.fromTo(
        ".routine-connector",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "#simple-routine",
            start: "top 78%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".routine-step",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.14,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "#simple-routine",
            start: "top 78%",
            once: true,
          },
        }
      );

      // 06 — Why Herbal N 5 pillars
      gsap.fromTo(
        ".why-pillar",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: { amount: 0.3, ease: "power2.in" },
          ease: "power2.out",
          scrollTrigger: {
            trigger: "#why-herbaln",
            start: "top 78%",
            once: true,
          },
        }
      );

      // 07 — Ordering Journey scroll-scrubbed progress bar + steps
      gsap.fromTo(
        ".journey-progress-bar",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: "#ordering-journey",
            start: "top 70%",
            end: "bottom 65%",
            scrub: 0.6,
          },
        }
      );

      gsap.fromTo(
        ".journey-step",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "#ordering-journey",
            start: "top 78%",
            once: true,
          },
        }
      );

      // 07B — Customer-Shared Photos
      gsap.fromTo(
        ".story-card",
        { y: 24, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "#customer-stories",
            start: "top 80%",
            once: true,
          },
        }
      );

      ScrollTrigger.refresh();
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="overflow-x-clip">
      {/* 01 — HERO */}
      <section
        id="hero-section"
        className="relative border-b border-border bg-background py-16 sm:py-24 lg:py-28"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-12">
          <div className="lg:col-span-7 space-y-6">
            <p className="hero-stagger inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
              <ShieldCheck className="h-3.5 w-3.5" />
              Trust-First Herbal Wellness · COD Only
            </p>

            <h1 className="hero-stagger font-serif text-[2.5rem] leading-[1.06] tracking-[-0.025em] text-foreground sm:text-5xl lg:text-[4.25rem]">
              Know what goes into your wellness routine.
            </h1>

            <p className="hero-stagger max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Traditional Tamil Nadu formulations with every ingredient and direction explained
              upfront. Speak with our team on a call before deciding—no instant checkout, no
              pressure.
            </p>

            <div className="hero-stagger flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => openCallback("Natural Slim Care")}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <PhoneCall className="h-4 w-4" />
                Request a Call
              </button>

              <Link
                href="#inside-the-blend"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-surface-elevated px-7 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                Explore the Ingredients
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <p className="hero-stagger text-xs text-muted-foreground">
              A conversation is an enquiry, not an order. No obligation to purchase.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="hero-visual-parallax relative rounded-2xl border border-border bg-surface/70 p-3 sm:p-4 shadow-sm">
              <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-surface-elevated">
                <Image
                  src="/014_Website_Poster_1_About_order_placing_550x.jfif"
                  alt="Natural Slim Care — call-first explanation before COD dispatch"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                  priority
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-1 text-xs text-muted-foreground">
                <span>Manufactured in Coonoor, Tamil Nadu</span>
                <span className="font-mono text-accent-text">COD Confirmed</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 — BRAND PHILOSOPHY */}
      <section id="philosophy-section" className="border-b border-border bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-8">
          <div className="philosophy-line h-px w-full origin-left bg-border" />
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="philosophy-reveal lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
                Our Philosophy
              </p>
              <h2 className="font-serif text-3xl leading-[1.12] tracking-[-0.02em] text-foreground sm:text-4xl lg:text-5xl">
                Wellness choices deserve clarity, not instant-fix promises.
              </h2>
            </div>
            <div className="philosophy-reveal lg:col-span-5 space-y-4">
              <p className="text-base leading-relaxed text-muted-foreground">
                Natural products are not overnight magic. Every person&apos;s experience is
                different, which is why we explain our ingredients, directions, and realistic
                expectations over a call before confirming any order.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline underline-offset-4"
              >
                Learn about Herbal N
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 03 — PRODUCT SPOTLIGHT */}
      <section id="products-spotlight" className="border-b border-border bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
                Formulations
              </p>
              <h2 className="font-serif text-3xl tracking-[-0.02em] text-foreground sm:text-4xl">
                Explore our products
              </h2>
            </div>
            <p className="max-w-md text-sm text-muted-foreground">
              Review full ingredients, preparation steps, and safety guidance before requesting a
              call.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {PRODUCTS.map((product) => (
              <article
                key={product.slug}
                className="product-spotlight-card group flex flex-col justify-between rounded-2xl border border-border bg-surface-elevated p-6 sm:p-8 transition-shadow hover:shadow-md"
              >
                <div className="space-y-5">
                  {product.posterImage && (
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-surface">
                      <Image
                        src={product.posterImage}
                        alt={`${product.name} (${product.netQuantity})`}
                        fill
                        sizes="(max-width: 768px) 100vw, 45vw"
                        className="spotlight-img object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-4">
                    <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
                      {product.form}
                    </span>
                    <span className="font-mono text-xs font-medium text-muted-foreground tabular-nums">
                      Net Qty: {product.netQuantity}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-serif text-2xl sm:text-3xl font-medium text-foreground">
                      {product.name}
                    </h3>
                    <p className="text-sm font-medium text-accent-text">{product.subtitle}</p>
                    <p className="text-base leading-relaxed text-muted-foreground pt-1">
                      {product.shortDescription}
                    </p>
                  </div>

                  <ul className="space-y-2 border-t border-border pt-4 text-sm text-muted-foreground">
                    {product.whatItIs.slice(0, 2).map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href={`/products/${product.slug}`}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                  >
                    Understand Product
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => openCallback(product.name)}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
                  >
                    <PhoneCall className="h-4 w-4 text-primary" />
                    Request a Call
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 04 — STICKY INGREDIENT STORY */}
      <section id="inside-the-blend" className="border-b border-border bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
                  Inside the Blend
                </p>
                <h2 className="font-serif text-3xl tracking-[-0.02em] text-foreground sm:text-4xl">
                  Every ingredient has a name.
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Select any ingredient card to inspect its botanical name, declared quantity, and
                  traditional role in the formulation.
                </p>
              </div>

              <div className="inline-flex flex-wrap gap-1 rounded-full border border-border bg-background p-1">
                {PRODUCTS.map((p) => (
                  <button
                    key={p.slug}
                    type="button"
                    onClick={() => setActiveBlendSlug(p.slug)}
                    className={cn(
                      "rounded-full px-4 py-2 text-xs font-semibold transition-colors",
                      activeBlendSlug === p.slug
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {p.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-8">
              <IngredientStory
                key={activeProduct.slug}
                ingredients={activeProduct.ingredients}
                note={activeProduct.ingredientsNote}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 04B — HOW NATURAL SLIM CARE WORKS IN YOUR BODY */}
      <section
        id="how-it-works-body"
        className="border-b border-border bg-background py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
                How Natural Slim Care Works in Your Body
              </p>
              <h2 className="font-serif text-3xl leading-[1.12] tracking-[-0.02em] text-foreground sm:text-4xl lg:text-5xl">
                A powerful blend of traditional herbs that work with your body naturally.
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground max-w-2xl">
                Designed to support your daily wellness journey alongside a balanced diet and
                active lifestyle—with transparent, declared ingredients.
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {TRUST_BADGES.map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-semibold text-foreground"
                  >
                    <Check className="h-3.5 w-3.5 text-primary" />
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-square overflow-hidden rounded-2xl border border-border bg-surface p-3">
                <Image
                  src="/016_Website_poster_of_natural_slim_care_550x.jfif"
                  alt="How Natural Slim Care works in your body"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-contain p-2"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SLIM_CARE_BODY_BENEFITS.map((benefit) => (
              <div
                key={benefit.number}
                className="body-benefit-card rounded-xl border border-border bg-surface-elevated p-6 space-y-2.5"
              >
                <span className="font-mono text-xs font-medium text-accent-text">
                  {benefit.number}
                </span>
                <h3 className="font-serif text-xl font-medium text-foreground">{benefit.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
                The Result — A Lighter, Healthier You
              </p>
              <p className="text-sm text-muted-foreground">
                Mix 2 spoons in lukewarm water and drink on an empty stomach in the morning and
                night.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {SLIM_CARE_RESULT_PILLARS.map((pillar) => (
                <span
                  key={pillar}
                  className="rounded-full bg-secondary px-4 py-2 text-xs font-semibold text-primary"
                >
                  {pillar}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 05 — PREPARATION / ROUTINE */}
      <section id="simple-routine" className="border-b border-border bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
              Simple Routine
            </p>
            <h2 className="font-serif text-3xl tracking-[-0.02em] text-foreground sm:text-4xl">
              Understand how to use it
            </h2>
            <p className="text-base text-muted-foreground">
              Mix 2 spoons in lukewarm water and drink on an empty stomach in the morning and
              night. Always follow the printed pack instructions.
            </p>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="routine-connector hidden md:block absolute top-8 left-8 right-8 h-px origin-left bg-border"
            />
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {PRODUCTS[0].directions.map((dir) => (
                <div
                  key={dir.step}
                  className="routine-step relative rounded-xl border border-border bg-surface-elevated p-6 sm:p-8 space-y-3"
                >
                  <span className="inline-block rounded-full bg-secondary px-3 py-1 font-mono text-xs font-medium text-accent-text">
                    STEP {dir.step}
                  </span>
                  <h3 className="font-serif text-xl font-medium text-foreground">{dir.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{dir.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 06 — WHY HERBAL N */}
      <section id="why-herbaln" className="border-b border-border bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
              The Herbal N Difference
            </p>
            <h2 className="font-serif text-3xl tracking-[-0.02em] text-foreground sm:text-4xl">
              A little more clarity. A little less pressure.
            </h2>
            <p className="text-base text-muted-foreground">
              We&apos;d rather answer your questions first than ask you to order without
              understanding.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {WHY_HERBALN.map((item) => (
              <div
                key={item.number}
                className="why-pillar rounded-xl border border-border bg-background p-6 space-y-3"
              >
                <span className="font-mono text-xs font-medium text-accent-text">
                  {item.number}
                </span>
                <h3 className="font-serif text-lg font-medium text-foreground">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06B — PLEASE READ BEFORE YOU ORDER */}
      <section
        id="before-you-order"
        className="border-b border-border bg-background py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-12">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8 rounded-2xl border border-border bg-surface p-6 sm:p-8 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
                Please Read Before You Order
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-foreground">
                Placing your order doesn&apos;t qualify your product for automatic delivery.
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                Because we truly care about your wellness, every order placed will be personally
                connected with our product expert.
              </p>
            </div>

            <div className="lg:col-span-4 rounded-2xl border border-primary/25 bg-primary p-6 sm:p-8 text-primary-foreground flex flex-col justify-between space-y-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary-foreground/75">
                  A Quick Conversation Matters
                </p>
                <p className="font-mono text-3xl font-semibold tracking-tight">
                  AVG. TALK TIME: 12 MIN
                </p>
              </div>
              <p className="text-sm leading-relaxed text-primary-foreground/85">
                Please spare the call and understand the product before you purchase.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="font-serif text-2xl sm:text-3xl font-medium text-foreground">
              What happens after you place your order?
            </h3>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PRE_ORDER_CALL_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-xl border border-border bg-surface-elevated p-6 space-y-2.5"
                >
                  <span className="font-mono text-xs font-semibold text-accent-text">
                    {item.step}
                  </span>
                  <h4 className="font-serif text-lg font-medium text-foreground">{item.title}</h4>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 space-y-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <h3 className="font-serif text-2xl font-medium text-foreground">
                Why Choose Natural Slim Care?
              </h3>
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
                Your Wellness Journey Starts With Understanding
              </span>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {WHY_CHOOSE_SLIM_CARE.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-border bg-background p-5 space-y-1.5"
                >
                  <p className="text-sm font-semibold text-foreground">{item.title}</p>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 07 — 5-STEP ORDERING JOURNEY (SCROLL-SCRUBBED) */}
      <section id="ordering-journey" className="border-b border-border bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
                How Ordering Works
              </p>
              <h2 className="font-serif text-3xl tracking-[-0.02em] text-foreground sm:text-4xl">
                Enquire. Understand. Decide. Confirm.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => openCallback()}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground self-start transition-transform hover:-translate-y-0.5"
            >
              <PhoneCall className="h-4 w-4" />
              Request a Call
            </button>
          </div>

          <div className="space-y-6">
            <div className="hidden md:block h-1 w-full overflow-hidden rounded-full bg-surface">
              <div className="journey-progress-bar h-full w-full origin-left bg-accent" />
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-5">
              {ORDERING_JOURNEY.map((step) => (
                <div
                  key={step.step}
                  className="journey-step relative rounded-xl border border-border bg-surface p-6 space-y-3"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-secondary font-mono text-xs font-semibold text-primary">
                    {step.step}
                  </span>
                  <h3 className="font-serif text-lg font-medium text-foreground">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 07B — CUSTOMER STORIES */}
      <section
        id="customer-stories"
        className="border-b border-border bg-surface/60 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
                Customer-Shared Photos
              </p>
              <h2 className="font-serif text-3xl tracking-[-0.02em] text-foreground sm:text-4xl">
                Real routines shared by our community
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-muted-foreground">
              Individual experiences vary. Natural Slim Care is not an instant fix and is intended
              to complement a balanced diet and active routine.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {CUSTOMER_STORIES.map((story) => (
              <figure
                key={story.src}
                className="story-card group overflow-hidden rounded-xl border border-border bg-surface-elevated"
              >
                <div className="relative aspect-square w-full overflow-hidden">
                  <Image
                    src={story.src}
                    alt={story.alt}
                    fill
                    sizes="(max-width: 640px) 50vw, 20vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 08 — FAQS */}
      <section className="border-b border-border bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-12 space-y-10">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
              Questions Welcome
            </p>
            <h2 className="font-serif text-3xl tracking-[-0.02em] text-foreground sm:text-4xl">
              Frequently asked questions
            </h2>
          </div>

          <FaqAccordion items={HOMEPAGE_FAQS} />
        </div>
      </section>

      {/* 09 — FINAL CTA */}
      <section className="bg-primary py-20 sm:py-28 text-primary-foreground">
        <div className="mx-auto max-w-4xl px-6 text-center space-y-6 lg:px-12">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary-foreground/75">
            Talk Before You Decide
          </p>
          <h2 className="font-serif text-3xl leading-[1.12] tracking-[-0.02em] sm:text-5xl">
            Your decision should start with understanding.
          </h2>
          <p className="mx-auto max-w-xl text-base leading-relaxed text-primary-foreground/85">
            Have questions about ingredients, preparation, or COD delivery? Request a call with our
            Chennai support team. No obligation to buy.
          </p>

          <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
            <button
              type="button"
              onClick={() => openCallback()}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-background px-8 py-3.5 text-sm font-semibold text-foreground transition-transform hover:-translate-y-0.5"
            >
              <PhoneCall className="h-4 w-4 text-primary" />
              Request a Call
            </button>
            <a
              href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
                "Hello Herbal N, I would like to learn more about your products."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-primary-foreground/30 px-8 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
            >
              <MessageCircle className="h-4 w-4" />
              Ask Us on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
