"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Banknote,
  BookOpenCheck,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Expand,
  Heart,
  HeartHandshake,
  Leaf,
  MessageCircle,
  PackageCheck,
  PhoneCall,
  Scale,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sprout,
  Sun,
  Users,
} from "lucide-react";
import {
  BRAND,
  CUSTOMER_STORIES,
} from "@/lib/data";
import { getLocalizedCatalog } from "@/lib/data.ta";
import { getUiCopy } from "@/lib/i18n";
import { useLanguage } from "./LanguageProvider";
import { useCallbackModal } from "./SmoothScrollProvider";
import { formatINR, useShop } from "./ShopProvider";
import { IngredientStory } from "./IngredientStory";
import { TestimonialLightboxModal } from "./TestimonialLightboxModal";
import { FaqAccordion } from "./FaqAccordion";
import { ScrollVideoExperience } from "./experience/ScrollVideoExperience";
import { BenefitsScrollVideo } from "./experience/BenefitsScrollVideo";
import { InlineCallbackForm } from "./experience/InlineCallbackForm";
import { ProductHoverImage } from "./ProductHoverImage";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const CALL_STEP_ICONS = [PhoneCall, HeartHandshake, Compass, ShieldCheck];
const WHY_SLIM_CARE_ICONS = [Leaf, Sprout, Sun, Users];
const WHY_HERBALN_ICONS = [BookOpenCheck, PhoneCall, ClipboardCheck, Banknote, Scale];
const ORDERING_STEP_ICONS = [Search, PhoneCall, HeartHandshake, CheckCircle2, PackageCheck];

export function HomeExperience() {
  const { openCallback } = useCallbackModal();
  const { lang } = useLanguage();
  const isTa = lang === "ta";
  const ui = getUiCopy(lang);
  const catalog = getLocalizedCatalog(lang);
  const { addToCart, buyNow, toggleWishlist, isWishlisted } = useShop();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [addedSlug, setAddedSlug] = useState<string | null>(null);
  const [activeStoryIdx, setActiveStoryIdx] = useState<number | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSelectedCategory("all");
  }, [lang]);

  const categories = useMemo(
    () => [
      { id: "all", label: isTa ? "அனைத்தும்" : "All Formulations" },
      ...catalog.products.map((p) => ({ id: p.category, label: p.category })),
    ],
    [catalog.products, isTa]
  );

  const filteredProducts = useMemo(
    () =>
      selectedCategory === "all"
        ? catalog.products
        : catalog.products.filter((p) => p.category === selectedCategory),
    [catalog.products, selectedCategory]
  );

  const handleAddToCart = (slug: string) => {
    addToCart(slug, 1);
    setAddedSlug(slug);
    setTimeout(() => {
      setAddedSlug((curr) => (curr === slug ? null : curr));
    }, 1500);
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scopeEl = rootRef.current;
    if (prefersReduced || !scopeEl || !scopeEl.isConnected) return;

    const ctx = gsap.context(() => {
      const hasTargets = (selector: string) => gsap.utils.toArray(selector).length > 0;

      // Act 02 — Product Reveal (scrubbed clip-path + vertical lift)
      if (hasTargets(".product-spotlight-card")) {
        gsap.fromTo(
          ".product-spotlight-card",
          { y: 48, scale: 0.96, opacity: 0.35, clipPath: "inset(8% 0% 0% 0% round 16px)" },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            clipPath: "inset(0% 0% 0% 0% round 16px)",
            stagger: 0.18,
            ease: "none",
            scrollTrigger: {
              trigger: "#products-spotlight",
              start: "top 68%",
              end: "top 20%",
              scrub: 0.6,
            },
          }
        );
      }

      // Act 03 — Inside the Blend (scrubbed kinetic header + stage scale-in)
      if (hasTargets(".blend-header")) {
        gsap.fromTo(
          ".blend-header",
          { x: -32, opacity: 0.3 },
          {
            x: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "#inside-the-blend",
              start: "top 68%",
              end: "top 25%",
              scrub: 0.6,
            },
          }
        );
      }

      if (hasTargets(".blend-stage")) {
        gsap.fromTo(
          ".blend-stage",
          { scale: 0.94, y: 28, opacity: 0.45 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "#inside-the-blend",
              start: "top 65%",
              end: "top 20%",
              scrub: 0.65,
            },
          }
        );
      }

      // Act 05 — Why HerbalN (scrubbed hairline + per-row scrubbed checklist ticks on desktop & mobile)
      if (hasTargets(".why-hairline")) {
        gsap.fromTo(
          ".why-hairline",
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "#why-herbaln",
              start: "top 72%",
              end: "top 28%",
              scrub: 0.45,
            },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>(".why-pillar").forEach((row) => {
        gsap.fromTo(
          row,
          { y: 36, opacity: 0.18 },
          {
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: row,
              start: "top 88%",
              end: "top 55%",
              scrub: 0.25,
            },
          }
        );

        const box = row.querySelector<HTMLElement>(".why-check-box");
        const tick = row.querySelector<HTMLElement>(".why-check-tick");
        if (box) {
          gsap.fromTo(
            box,
            {
              scale: 0.75,
              backgroundColor: "#ECF0E9",
              borderColor: "rgba(20, 77, 41, 0.25)",
              boxShadow: "0 0 0 0px rgba(14, 159, 77, 0)",
            },
            {
              scale: 1,
              backgroundColor: "#E6F4EC",
              borderColor: "#0E9F4D",
              boxShadow:
                "0 0 0 4px rgba(14, 159, 77, 0.14), 0 4px 12px -2px rgba(14, 159, 77, 0.22)",
              ease: "none",
              scrollTrigger: {
                trigger: row,
                start: "top 82%",
                end: "top 50%",
                scrub: 0.25,
              },
            }
          );
        }
        if (tick) {
          gsap.fromTo(
            tick,
            { scale: 0.2, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: row,
                start: "top 80%",
                end: "top 48%",
                scrub: 0.25,
              },
            }
          );
        }
      });

      // Act 06 — Human Connection (scrubbed intro + per-card scrubbed call steps)
      if (hasTargets(".hc-left")) {
        gsap.fromTo(
          ".hc-left",
          { y: 36, opacity: 0.2 },
          {
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "#human-connection",
              start: "top 86%",
              end: "top 42%",
              scrub: 0.25,
            },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>(".call-step").forEach((card) => {
        gsap.fromTo(
          card,
          { y: 40, opacity: 0.18 },
          {
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              end: "top 54%",
              scrub: 0.25,
            },
          }
        );
      });

      // Act 07 — Ordering Journey (desktop horizontal track + mobile vertical timeline + per-step reveal)
      if (hasTargets(".journey-progress-bar")) {
        gsap.fromTo(
          ".journey-progress-bar",
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "#ordering-journey",
              start: "top 72%",
              end: "top 25%",
              scrub: 0.3,
            },
          }
        );
      }

      if (hasTargets(".journey-mobile-line")) {
        gsap.fromTo(
          ".journey-mobile-line",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".journey-timeline",
              start: "top 78%",
              end: "bottom 58%",
              scrub: 0.25,
            },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>(".journey-step").forEach((card) => {
        gsap.fromTo(
          card,
          { y: 38, scale: 0.95, opacity: 0.18 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              end: "top 54%",
              scrub: 0.25,
            },
          }
        );

        const dot = card.querySelector<HTMLElement>(".journey-mobile-dot");
        if (dot) {
          gsap.fromTo(
            dot,
            { scale: 0.72, backgroundColor: "#ECF0E9", color: "#144D29", borderColor: "#CDD5CA" },
            {
              scale: 1,
              backgroundColor: "#144D29",
              color: "#FFFFFF",
              borderColor: "#0E9F4D",
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top 84%",
                end: "top 54%",
                scrub: 0.25,
              },
            }
          );
        }
      });

      // Act 08 — Community Stories & Final CTA (scrubbed entrance)
      if (hasTargets(".stories-track-wrap")) {
        gsap.fromTo(
          ".stories-track-wrap",
          { y: 28, opacity: 0.45 },
          {
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "#customer-stories",
              start: "top 68%",
              end: "top 25%",
              scrub: 0.55,
            },
          }
        );
      }

      if (hasTargets(".faq-inner")) {
        gsap.fromTo(
          ".faq-inner",
          { y: 28, opacity: 0.45 },
          {
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "#faq-section",
              start: "top 68%",
              end: "top 25%",
              scrub: 0.55,
            },
          }
        );
      }

      if (hasTargets(".final-cta-inner")) {
        gsap.fromTo(
          ".final-cta-inner",
          { y: 36, scale: 0.97, opacity: 0.4 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "#final-cta-section",
              start: "top 68%",
              end: "top 25%",
              scrub: 0.6,
            },
          }
        );
      }

      ScrollTrigger.refresh();
    }, scopeEl);

    const handleRefresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", handleRefresh);
    document.fonts?.ready.then(handleRefresh).catch(() => {});

    return () => {
      window.removeEventListener("load", handleRefresh);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className="overflow-x-clip">
      {/* SCENE 01 — INITIAL SCROLLABLE VIDEO HERO */}
      <ScrollVideoExperience />

      {/* SCENE 02 — DECLARED INGREDIENTS SHOWCASE (IMMEDIATELY AFTER OPENING VIDEO) */}
      <section id="inside-the-blend" className="border-b border-border bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-12">
          <div className="blend-header max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
              {ui.home.insideBlendEyebrow}
            </p>
            <h2 className="font-serif text-3xl tracking-[-0.02em] text-foreground sm:text-4xl">
              {ui.home.insideBlendTitle}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {ui.home.insideBlendSub}
            </p>
          </div>

          <div className="blend-stage">
            <IngredientStory products={catalog.products} onRequestCall={openCallback} />
          </div>
        </div>
      </section>

      {/* SCENE 03 — CUSTOMER TESTIMONIALS WITH LIGHTBOX POPUP */}
      <section
        id="customer-stories"
        className="border-b border-border bg-surface/60 py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
                {ui.home.storiesEyebrow}
              </p>
              <h2 className="font-serif text-3xl tracking-[-0.02em] text-foreground sm:text-4xl">
                {ui.home.storiesTitle}
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-muted-foreground">
              {ui.home.storiesNote}
            </p>
          </div>

          <div className="stories-track-wrap relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
            <div className="flex w-max gap-5 animate-marquee hover:[animation-play-state:paused] focus-within:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center">
              {[...CUSTOMER_STORIES, ...CUSTOMER_STORIES].map((story, idx) => {
                const realIdx = idx % CUSTOMER_STORIES.length;
                return (
                  <button
                    key={`${story.src}-${idx}`}
                    type="button"
                    onClick={() => setActiveStoryIdx(realIdx)}
                    aria-hidden={idx >= CUSTOMER_STORIES.length ? true : undefined}
                    tabIndex={idx >= CUSTOMER_STORIES.length ? -1 : 0}
                    aria-label={isTa ? `படத்தைப் பெரிதாக்கிப் பார்: ${story.alt}` : `View customer testimonial: ${story.alt}`}
                    className="group relative w-56 sm:w-64 shrink-0 overflow-hidden rounded-xl border border-border bg-surface-elevated text-left focus-visible:outline-2 focus-visible:outline-ring"
                  >
                    <div className="relative aspect-square w-full overflow-hidden">
                      <Image
                        src={story.src}
                        alt={story.alt}
                        fill
                        sizes="256px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute right-2.5 bottom-2.5 flex items-center gap-1 rounded-full bg-foreground/75 px-2.5 py-1 text-[10px] font-semibold text-white opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity backdrop-blur-xs">
                        <Expand className="h-3 w-3" />
                        {isTa ? "பார்" : "View"}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SCENE 04 — KAPIVA-STYLE PRODUCT CATEGORIES & SHOPPABLE CARDS */}
      <section id="products-spotlight" className="border-b border-border bg-background py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
                {ui.home.productRevealEyebrow}
              </p>
              <h2 className="font-serif text-3xl tracking-[-0.02em] text-foreground sm:text-4xl">
                {ui.home.productRevealTitle}
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div
              role="tablist"
              aria-label={isTa ? "தயாரிப்பு வகைகள்" : "Product categories"}
              className="flex flex-wrap items-center gap-2"
            >
              {categories.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={cn(
                      "rounded-full px-4 py-1.5 text-xs font-semibold transition-all",
                      active
                        ? "bg-primary text-primary-foreground shadow-xs"
                        : "border border-border bg-surface text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
            {filteredProducts.map((product) => {
              const wishlisted = isWishlisted(product.slug);
              const isAdded = addedSlug === product.slug;
              return (
                <article
                  key={product.slug}
                  className="product-spotlight-card group flex flex-col justify-between rounded-2xl border border-border bg-surface-elevated p-4 sm:p-5 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md focus-within:ring-2 focus-within:ring-ring"
                >
                  <div className="space-y-3.5">
                    {product.posterImage && (
                      <div className="relative">
                        <Link
                          href={`/products/${product.slug}`}
                          className="block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                          aria-label={product.name}
                        >
                          <ProductHoverImage
                            primarySrc={product.posterImage}
                            secondarySrc={product.secondaryImage}
                            alt={`${product.name} (${product.netQuantity})`}
                            direction={product.slug === "naturalslimcare" ? "ltr" : "rtl"}
                            className="aspect-[16/10]"
                          />
                        </Link>
                        {product.offerBadge && (
                          <span className="pointer-events-none absolute left-2.5 top-2.5 rounded-full bg-primary px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-foreground shadow-xs">
                            {product.offerBadge}
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => toggleWishlist(product.slug)}
                          aria-label={
                            wishlisted
                              ? `Remove ${product.name} from wishlist`
                              : `Save ${product.name} to wishlist`
                          }
                          aria-pressed={wishlisted}
                          className="absolute right-2.5 top-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 border border-border/70 text-foreground shadow-sm hover:scale-105 transition-transform"
                        >
                          <Heart
                            className={cn(
                              "h-4 w-4 transition-colors",
                              wishlisted ? "fill-rose-500 text-rose-500" : "text-muted-foreground"
                            )}
                          />
                        </button>
                      </div>
                    )}

                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-semibold text-secondary-foreground">
                        {product.category}
                      </span>
                      <span className="font-mono text-xs font-medium text-muted-foreground tabular-nums">
                        {ui.home.netQty}: {product.netQuantity}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h3 className="font-serif text-xl sm:text-2xl font-medium text-foreground">
                        <Link
                          href={`/products/${product.slug}`}
                          className="hover:text-primary focus-visible:underline"
                        >
                          {product.name}
                        </Link>
                      </h3>
                      <p className="text-xs font-medium text-accent-text">{product.subtitle}</p>
                      <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground pt-0.5">
                        {product.shortDescription}
                      </p>
                    </div>

                    {/* Kapiva-style Price Display */}
                    <div className="flex items-baseline gap-2.5 pt-1">
                      <span className="font-serif text-2xl font-semibold text-foreground tabular-nums">
                        {formatINR(product.price)}
                      </span>
                      {product.mrp > product.price && (
                        <span className="text-sm text-muted-foreground line-through tabular-nums">
                          {formatINR(product.mrp)}
                        </span>
                      )}
                      <span className="text-[11px] font-medium text-emerald-700">
                        {isTa ? "இலவச டெலிவரி" : "Free Shipping"}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2.5 border-t border-border/70 pt-3.5">
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => handleAddToCart(product.slug)}
                        className={cn(
                          "inline-flex items-center justify-center gap-1.5 rounded-full border px-4 py-2.5 text-xs font-semibold transition-colors",
                          isAdded
                            ? "border-emerald-600 bg-emerald-50 text-emerald-700"
                            : "border-primary bg-surface text-primary hover:bg-primary/5"
                        )}
                      >
                        <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                        {isAdded
                          ? isTa
                            ? "சேர்க்கப்பட்டது ✓"
                            : "Added ✓"
                          : isTa
                          ? "கூடையில் சேர்"
                          : "Add to Cart"}
                      </button>
                      <button
                        type="button"
                        onClick={() => buyNow(product.slug, 1)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-full bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground shadow-xs hover:bg-primary/90 transition-colors"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        {isTa ? "இப்போது வாங்கு" : "Buy Now"}
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <Link
                        href={`/products/${product.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline underline-offset-4"
                      >
                        {ui.home.exploreDetails}
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => openCallback(product.name)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground"
                      >
                        <PhoneCall className="h-3 w-3 text-primary" aria-hidden="true" />
                        {ui.nav.requestCall}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* NATURAL SLIM CARE — 6-BENEFITS SCROLL STORY */}
      <section
        id="how-it-works-body"
        className="border-b border-border bg-background py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-8">
          <div className="mx-auto max-w-3xl space-y-4 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
              {ui.home.howItWorksEyebrow}
            </p>
            <h2 className="font-serif text-3xl leading-[1.12] tracking-[-0.02em] text-foreground sm:text-4xl">
              {ui.home.howItWorksTitle}
            </h2>
            <div className="flex flex-wrap justify-center gap-2 pt-1">
              {catalog.trustBadges.map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-semibold text-foreground"
                >
                  <Check className="h-3.5 w-3.5 text-leaf" aria-hidden="true" />
                  {badge}
                </span>
              ))}
            </div>
          </div>

          <BenefitsScrollVideo />

          <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 flex flex-col items-center text-center gap-4 lg:flex-row lg:items-center lg:justify-between lg:text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
              {ui.home.resultBarTitle}
            </p>
            <div className="flex flex-wrap justify-center gap-2.5 lg:justify-end">
              {catalog.slimCareResultPillars.map((pillar) => (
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

      {/* SCENE 07 — WHY HERBALN */}
      <section id="why-herbaln" className="border-b border-border bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-12">
          <div className="why-hairline h-px w-full origin-left bg-border" />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* Left Editorial Anchor */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
                {ui.home.whyHerbalnEyebrow}
              </p>
              <h2 className="font-serif text-3xl leading-[1.1] tracking-[-0.02em] text-foreground sm:text-4xl lg:text-[2.75rem]">
                {ui.home.whyHerbalnTitle}
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                {ui.home.whyHerbalnSub}
              </p>

              <div className="pt-2">
                <Link
                  href="/lab-reports"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-secondary/60"
                >
                  {ui.home.qualityReportsBtn}
                  <ArrowRight className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right Notepad Checklist (ticks 01 -> 05 one by one on scroll) */}
            <div className="why-notepad lg:col-span-7 overflow-hidden rounded-2xl border border-border bg-surface-elevated shadow-sm">
              <div className="flex items-center justify-between border-b border-border bg-surface/70 px-6 py-3.5">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                  {ui.home.checklistHeader}
                </span>
                <span className="font-mono text-[11px] font-semibold text-primary">01 – 05</span>
              </div>

              <div className="divide-y divide-border">
                {catalog.whyHerbaln.map((item, idx) => {
                  const PrincipleIcon = WHY_HERBALN_ICONS[idx % WHY_HERBALN_ICONS.length];
                  return (
                    <div
                      key={item.number}
                      className="why-pillar group flex items-start gap-4 sm:gap-5 px-6 py-5 sm:px-7 sm:py-6 transition-colors hover:bg-surface/40"
                    >
                      <div className="mt-1 flex shrink-0 items-center gap-3">
                        <span className="why-check-box inline-flex h-7 w-7 items-center justify-center rounded-lg border-2 border-primary/25 bg-surface text-leaf">
                          <Check
                            className="why-check-tick h-4.5 w-4.5 stroke-[3] text-leaf"
                            aria-hidden="true"
                          />
                        </span>
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary transition-transform duration-200 group-hover:scale-105">
                          <PrincipleIcon className="h-4.5 w-4.5" aria-hidden="true" />
                        </span>
                      </div>
                      <div className="space-y-1 border-l border-border/70 pl-4 sm:pl-5">
                        <h3 className="font-serif text-lg sm:text-xl font-medium text-foreground">
                          {item.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SCENE 08 — THE HUMAN CONNECTION */}
      <section id="human-connection" className="border-b border-border bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-12">
          <div className="hc-left rounded-2xl border border-border bg-surface-elevated p-6 sm:p-8 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
              {ui.home.humanEyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-foreground max-w-3xl">
              {ui.home.humanTitle}
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground max-w-3xl">
              {ui.home.humanSub}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => openCallback()}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                {ui.nav.requestCall}
              </button>
              <span className="text-xs text-muted-foreground">{ui.home.humanMicro}</span>
            </div>
          </div>

          {/* Connected 4-Step Storyline */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none hidden lg:block absolute left-10 right-10 top-11 h-px border-t border-dashed border-primary/30"
            />
            <div className="call-steps-grid relative z-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {catalog.preOrderCallSteps.map((item, idx) => {
                const StepIcon = CALL_STEP_ICONS[idx % CALL_STEP_ICONS.length];
                return (
                  <div
                    key={item.step}
                    className="call-step relative rounded-2xl border border-border bg-background p-6 space-y-3.5 transition-colors hover:border-primary/40"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-primary ring-4 ring-background">
                        <StepIcon className="h-4.5 w-4.5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs font-semibold tracking-wider text-accent-text">
                        {ui.home.stepLabel} {item.step}
                      </span>
                    </div>
                    <h3 className="font-serif text-lg font-medium text-foreground">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 4 Editorial Wellness Pillars */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {catalog.whyChooseSlimCare.map((item, idx) => {
              const PillarIcon = WHY_SLIM_CARE_ICONS[idx % WHY_SLIM_CARE_ICONS.length];
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3.5 rounded-2xl border border-border border-l-2 border-l-primary/50 bg-surface-elevated p-5"
                >
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                    <PillarIcon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-foreground">{item.title}</p>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SCENE 09 — HOW ORDERING WORKS */}
      <section id="ordering-journey" className="border-b border-border bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-2.5 max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
                {ui.home.orderingEyebrow}
              </p>
              <h2 className="font-serif text-3xl tracking-[-0.02em] text-foreground sm:text-4xl lg:text-[2.75rem] leading-[1.1]">
                {ui.home.orderingTitle}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold text-foreground">
                <ShieldCheck className="h-3.5 w-3.5 text-leaf" aria-hidden="true" />
                {ui.home.orderingBadge}
              </span>
              <button
                type="button"
                onClick={() => openCallback()}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                {ui.home.startWithCall}
              </button>
            </div>
          </div>

          <div className="relative space-y-6">
            {/* Desktop Scrubbed Track Line */}
            <div className="hidden lg:block relative h-1.5 w-full overflow-hidden rounded-full bg-surface">
              <div className="journey-progress-bar h-full w-full origin-left bg-gradient-to-r from-leaf via-primary to-accent" />
            </div>

            {/* 5-Step Connected Milestone Grid (real animated vertical rail on mobile, 5-step row on lg+) */}
            <div className="journey-timeline relative space-y-5 pl-11 lg:pl-0 lg:grid lg:grid-cols-5 lg:gap-5 lg:space-y-0">
              {/* Mobile Vertical Rail Track + Real Scrubbed Fill */}
              <div
                aria-hidden="true"
                className="lg:hidden absolute left-3.5 top-5 bottom-5 w-0.5 overflow-hidden rounded-full bg-border"
              >
                <div className="journey-mobile-line h-full w-full origin-top bg-gradient-to-b from-leaf via-primary to-accent" />
              </div>

              {catalog.orderingJourney.map((step, idx) => {
                const StepIcon = ORDERING_STEP_ICONS[idx % ORDERING_STEP_ICONS.length];
                const isFinalCod = idx === catalog.orderingJourney.length - 1;
                return (
                  <div
                    key={step.step}
                    className={cn(
                      "journey-step relative flex flex-col justify-between rounded-2xl border p-5 sm:p-6 space-y-4 transition-colors",
                      isFinalCod
                        ? "border-primary/35 bg-secondary/45"
                        : "border-border bg-surface-elevated hover:border-primary/35"
                    )}
                  >
                    {/* Mobile Timeline Numbered Node (centered on the vertical rail) */}
                    <span
                      aria-hidden="true"
                      className="journey-mobile-dot lg:hidden absolute -left-[44px] top-5 inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-input bg-surface font-mono text-[10px] font-bold text-primary shadow-2xs"
                    >
                      {step.step}
                    </span>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={cn(
                            "inline-flex h-10 w-10 items-center justify-center rounded-xl",
                            isFinalCod
                              ? "bg-primary text-primary-foreground"
                              : "bg-secondary text-primary"
                          )}
                        >
                          <StepIcon className="h-4.5 w-4.5" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-[11px] font-semibold tracking-wider text-accent-text tabular-nums">
                          {ui.home.stepLabel} {step.step}
                        </span>
                      </div>

                      <h3 className="font-serif text-lg font-medium text-foreground">
                        {step.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {step.description}
                      </p>
                    </div>

                    <div className="border-t border-border/60 pt-3 text-[11px] font-mono font-medium text-muted-foreground">
                      {idx < 2
                        ? ui.home.stageEnquiry
                        : idx < 4
                          ? ui.home.stageChoice
                          : ui.home.stageConfirmed}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <TestimonialLightboxModal
        stories={CUSTOMER_STORIES}
        activeIndex={activeStoryIdx}
        onClose={() => setActiveStoryIdx(null)}
        onSelectIndex={(idx) => setActiveStoryIdx(idx)}
      />

      {/* FAQS */}
      <section id="faq-section" className="border-b border-border bg-surface py-16 sm:py-24">
        <div className="faq-inner mx-auto max-w-4xl px-6 lg:px-12 space-y-10">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
              {ui.home.faqEyebrow}
            </p>
            <h2 className="font-serif text-3xl tracking-[-0.02em] text-foreground sm:text-4xl">
              {ui.home.faqTitle}
            </h2>
          </div>

          <FaqAccordion items={catalog.homepageFaqs} />
        </div>
      </section>

      {/* SCENE 10 — FINAL CONVERSION */}
      <section id="final-cta-section" className="bg-primary py-20 sm:py-28 text-primary-foreground">
        <div className="final-cta-inner mx-auto max-w-4xl px-6 text-center space-y-8 lg:px-12">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary-foreground/75">
              {ui.home.finalEyebrow}
            </p>
            <h2 className="font-serif text-3xl leading-[1.12] tracking-[-0.02em] sm:text-5xl">
              {ui.home.finalTitle}
            </h2>
            <p className="mx-auto max-w-xl text-base leading-relaxed text-primary-foreground/85">
              {ui.home.finalSub}
            </p>
          </div>

          <InlineCallbackForm />

          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="#inside-the-blend"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-primary-foreground/30 px-7 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
            >
              {ui.home.exploreIngredientsBtn}
            </Link>
            <a
              href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
                ui.whatsapp.prefill
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-primary-foreground/30 px-7 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {ui.home.askWhatsappBtn}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
