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
import { ScrollVideoExperience } from "./experience/ScrollVideoExperience";
import { InlineCallbackForm } from "./experience/InlineCallbackForm";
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
      // Scene 01 — Hero Lead + Support entrance
      gsap.fromTo(
        ".hero-stagger",
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, stagger: 0.1, ease: "power3.out" }
      );

      gsap.to(".hero-visual-parallax", {
        y: -24,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero-section",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Scene 02 — Botanical Origin hairline & cards
      gsap.fromTo(
        ".origin-line",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: { trigger: "#botanical-origin", start: "top 82%", once: true },
        }
      );

      gsap.fromTo(
        ".origin-chip",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.05,
          ease: "power2.out",
          scrollTrigger: { trigger: "#botanical-origin", start: "top 78%", once: true },
        }
      );

      // Scene 04 — Product Reveal
      gsap.fromTo(
        ".product-spotlight-card",
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.14,
          ease: "power2.out",
          scrollTrigger: { trigger: "#products-spotlight", start: "top 80%", once: true },
        }
      );

      // Scene 05 — Inside the Blend
      gsap.fromTo(
        ".ingredient-card",
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: { amount: 0.35, ease: "power2.in" },
          ease: "power2.out",
          scrollTrigger: { trigger: "#inside-the-blend", start: "top 75%", once: true },
        }
      );

      // Scene 06 — Preparation Routine
      gsap.fromTo(
        ".routine-connector",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.85,
          ease: "power2.out",
          scrollTrigger: { trigger: "#simple-routine", start: "top 78%", once: true },
        }
      );

      gsap.fromTo(
        ".routine-step",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.14,
          ease: "power2.out",
          scrollTrigger: { trigger: "#simple-routine", start: "top 78%", once: true },
        }
      );

      // Scene 07 — Why HerbalN
      gsap.fromTo(
        ".why-pillar",
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: { amount: 0.3, ease: "power2.in" },
          ease: "power2.out",
          scrollTrigger: { trigger: "#why-herbaln", start: "top 78%", once: true },
        }
      );

      // Scene 09 — Ordering Journey Scrubbed Progress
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
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: { trigger: "#ordering-journey", start: "top 78%", once: true },
        }
      );

      ScrollTrigger.refresh();
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="overflow-x-clip">
      {/* SCENE 01 — THE FIRST IMPRESSION */}
      <section
        id="hero-section"
        className="relative border-b border-border bg-background py-16 sm:py-24 lg:py-28"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-12">
          <div className="lg:col-span-7 space-y-6">
            <p className="hero-stagger inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
              <ShieldCheck className="h-3.5 w-3.5 text-leaf" />
              Trust-First Herbal Wellness · COD Only
            </p>

            <h1 className="hero-stagger font-serif text-[2.5rem] leading-[1.06] tracking-[-0.025em] text-foreground sm:text-5xl lg:text-[4.25rem]">
              Wellness begins with understanding.
            </h1>

            <p className="hero-stagger max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Discover the ingredients, explore the product and make your choice with clarity.
              We&apos;d rather answer your questions first than ask you to order without
              understanding.
            </p>

            <div className="hero-stagger flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
              <Link
                href="/products/naturalslimcare"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                Explore Natural Slim Care
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="#why-herbaln"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-surface-elevated px-7 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                Why HerbalN
              </Link>
            </div>

            <p className="hero-stagger text-xs text-muted-foreground">
              A conversation is an enquiry, not an order. No obligation to purchase.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="hero-visual-parallax relative rounded-2xl border border-border bg-surface/80 p-3 sm:p-4 shadow-sm">
              <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-surface-elevated">
                <Image
                  src="/assets/natural-slim-care-call-first.jpg"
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

      {/* SCENE 02 — THE BOTANICAL ORIGIN */}
      <section id="botanical-origin" className="border-b border-border bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-10">
          <div className="origin-line h-px w-full origin-left bg-border" />
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
                Botanical Origin
              </p>
              <h2 className="font-serif text-3xl leading-[1.12] tracking-[-0.02em] text-foreground sm:text-4xl lg:text-5xl">
                Every blend has a beginning.
              </h2>
            </div>
            <p className="lg:col-span-6 text-base leading-relaxed text-muted-foreground">
              Explore the eight traditional botanical and mineral ingredients that make up the
              Natural Slim Care formulation—each clearly named and measured.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {PRODUCTS[0].ingredients.map((item) => (
              <div
                key={item.name}
                className="origin-chip rounded-xl border border-border bg-surface-elevated p-5 space-y-1.5"
              >
                <p className="font-serif text-xl font-medium text-foreground">{item.name}</p>
                <p className="text-xs italic text-muted-foreground">{item.botanicalName}</p>
                <p className="font-mono text-xs font-medium text-accent-text pt-1 tabular-nums">
                  {item.quantity}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SCENE 03 — THE SIGNATURE INGREDIENT CONVERGENCE */}
      <ScrollVideoExperience />

      {/* SCENE 04 — THE PRODUCT REVEAL */}
      <section id="products-spotlight" className="border-b border-border bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
                Product Reveal
              </p>
              <h2 className="font-serif text-3xl tracking-[-0.02em] text-foreground sm:text-4xl">
                Meet Natural Slim Care &amp; Ortho Pain Relief Oil
              </h2>
            </div>
            <p className="max-w-md text-sm text-muted-foreground">
              Explore the formulation, understand the directions, and find the product information
              you need before deciding.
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
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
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
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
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
                    Explore Product Details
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

      {/* SCENE 05 — INSIDE THE BLEND */}
      <section id="inside-the-blend" className="border-b border-border bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
                  Inside the Blend
                </p>
                <h2 className="font-serif text-3xl tracking-[-0.02em] text-foreground sm:text-4xl">
                  Know what&apos;s inside.
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Select any ingredient card to inspect its botanical name, declared quantity, and
                  traditional context.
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

      {/* NATURAL SLIM CARE POSTER OVERVIEW */}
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
              <h2 className="font-serif text-3xl leading-[1.12] tracking-[-0.02em] text-foreground sm:text-4xl">
                A blend of traditional herbs designed to support everyday wellness naturally.
              </h2>
              <div className="flex flex-wrap gap-2 pt-2">
                {TRUST_BADGES.map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-semibold text-foreground"
                  >
                    <Check className="h-3.5 w-3.5 text-leaf" />
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-square overflow-hidden rounded-2xl border border-border bg-surface p-3">
                <Image
                  src="/assets/natural-slim-care-benefits.jpg"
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
                className="rounded-xl border border-border bg-surface-elevated p-6 space-y-2.5"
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

          <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
              The Result — A Lighter, Healthier You
            </p>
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

      {/* SCENE 06 — PRODUCT PREPARATION */}
      <section id="simple-routine" className="border-b border-border bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
              Product Preparation
            </p>
            <h2 className="font-serif text-3xl tracking-[-0.02em] text-foreground sm:text-4xl">
              Simple instructions. Clear information.
            </h2>
            <p className="text-base text-muted-foreground">
              Mix 2 level teaspoons in lukewarm water. Always follow the printed product label
              instructions.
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
                  <span className="inline-block rounded-full bg-secondary px-3 py-1 font-mono text-xs font-medium text-primary">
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

      {/* SCENE 07 — WHY HERBALN */}
      <section id="why-herbaln" className="border-b border-border bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
              Why HerbalN
            </p>
            <h2 className="font-serif text-3xl tracking-[-0.02em] text-foreground sm:text-4xl">
              A conversation before a commitment.
            </h2>
            <p className="text-base text-muted-foreground">
              Because choosing a wellness product should begin with understanding.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {WHY_HERBALN.map((item) => (
              <div
                key={item.number}
                className="why-pillar rounded-xl border border-border bg-surface p-6 space-y-3"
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

      {/* SCENE 08 — THE HUMAN CONNECTION */}
      <section id="human-connection" className="border-b border-border bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-12">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8 rounded-2xl border border-border bg-surface-elevated p-6 sm:p-8 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
                Questions? Let&apos;s Talk.
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-foreground">
                Placing your order doesn&apos;t qualify your product for automatic delivery.
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                Our team is here to help explain the product and answer your questions before you
                decide. Every enquiry is personally connected with our product expert.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => openCallback()}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                >
                  <PhoneCall className="h-4 w-4" />
                  Request a Call
                </button>
                <span className="text-xs text-muted-foreground">
                  Your request is an enquiry, not an order. No obligation to purchase.
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 rounded-2xl bg-primary p-6 sm:p-8 text-primary-foreground flex flex-col justify-between space-y-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary-foreground/75">
                  A Quick Conversation Matters
                </p>
                <p className="font-mono text-2xl sm:text-3xl font-semibold tracking-tight">
                  AVG. TALK TIME: 12 MIN
                </p>
              </div>
              <p className="text-sm leading-relaxed text-primary-foreground/85">
                Please spare the call and understand the product before you confirm your COD order.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PRE_ORDER_CALL_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-border bg-background p-6 space-y-2.5"
              >
                <span className="font-mono text-xs font-semibold text-accent-text">
                  {item.step}
                </span>
                <h3 className="font-serif text-lg font-medium text-foreground">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {WHY_CHOOSE_SLIM_CARE.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-border bg-surface-elevated p-5 space-y-1.5"
              >
                <p className="text-sm font-semibold text-foreground">{item.title}</p>
                <p className="text-xs leading-relaxed text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SCENE 09 — HOW ORDERING WORKS */}
      <section id="ordering-journey" className="border-b border-border bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-12">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
              How Ordering Works
            </p>
            <h2 className="font-serif text-3xl tracking-[-0.02em] text-foreground sm:text-4xl">
              Understand first. Decide with confidence.
            </h2>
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

      {/* CUSTOMER-SHARED PHOTOS */}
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
                className="group overflow-hidden rounded-xl border border-border bg-surface-elevated"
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

      {/* FAQS */}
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

      {/* SCENE 10 — FINAL CONVERSION */}
      <section className="bg-primary py-20 sm:py-28 text-primary-foreground">
        <div className="mx-auto max-w-4xl px-6 text-center space-y-8 lg:px-12">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary-foreground/75">
              Final Step · Talk to Our Team
            </p>
            <h2 className="font-serif text-3xl leading-[1.12] tracking-[-0.02em] sm:text-5xl">
              Your questions deserve a conversation.
            </h2>
            <p className="mx-auto max-w-xl text-base leading-relaxed text-primary-foreground/85">
              Explore Natural Slim Care, speak with our team, and decide when you&apos;re ready.
            </p>
          </div>

          <InlineCallbackForm />

          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="#inside-the-blend"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-primary-foreground/30 px-7 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
            >
              Explore the Ingredients
            </Link>
            <a
              href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
                "Hello Herbal N, I would like to learn more about your products."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-primary-foreground/30 px-7 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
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
