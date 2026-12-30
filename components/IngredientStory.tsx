"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  animate,
  motion,
  useAnimationFrame,
  useMotionValue,
  useTransform,
} from "motion/react";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Flame,
  Leaf,
  MousePointerClick,
  PhoneCall,
  Plus,
  ShieldCheck,
  Sprout,
} from "lucide-react";
import type { BenefitIconKey, IngredientItem, ProductSpec } from "@/lib/data";
import { getUiCopy } from "@/lib/i18n";
import { useLanguage } from "./LanguageProvider";
import { cn } from "@/lib/utils";

const BENEFIT_ICONS: Record<BenefitIconKey, React.ComponentType<{ className?: string }>> = {
  leaf: Leaf,
  sprout: Sprout,
  flame: Flame,
  droplets: Droplets,
  activity: Activity,
  shield: ShieldCheck,
};

interface IngredientStoryProps {
  products?: ProductSpec[];
  ingredients?: IngredientItem[];
  note?: string;
  centerImage?: string;
  productName?: string;
  product?: ProductSpec;
  onRequestCall?: (productName: string) => void;
}

export function IngredientStory({
  products,
  ingredients: singleIngredients,
  note: singleNote,
  centerImage: singleCenterImage,
  productName: singleProductName,
  product: singleProduct,
  onRequestCall,
}: IngredientStoryProps) {
  const { lang } = useLanguage();
  const ui = getUiCopy(lang);
  // Default to the first product (Natural Slim Care) so its 8 declared ingredients orbit immediately
  const [selectedSlug, setSelectedSlug] = useState<string | null>(
    products?.[0]?.slug ?? singleProduct?.slug ?? "single"
  );
  // null = center product overview; number = rotated ingredient index at focal slot
  const [selectedIngIdx, setSelectedIngIdx] = useState<number | null>(null);
  const [showProductPanel, setShowProductPanel] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [hintIdx, setHintIdx] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const detailPanelRef = useRef<HTMLDivElement>(null);

  const ringAngle = useMotionValue(0);
  const counterAngle = useTransform(ringAngle, (v) => -v);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const scrollDetailIntoViewOnMobile = () => {
    if (typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches) {
      window.setTimeout(() => {
        detailPanelRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 120);
    }
  };

  const activeProduct = products
    ? products.find((p) => p.slug === selectedSlug) ?? null
    : singleProduct ?? null;

  const ingredients = activeProduct?.ingredients ?? singleIngredients ?? [];
  const note = activeProduct?.ingredientsNote ?? singleNote ?? "";
  const centerImage = activeProduct?.transparentImage ?? singleCenterImage;
  const productName = activeProduct?.name ?? singleProductName ?? "Herbal N";

  const activeIngredient =
    selectedIngIdx !== null ? ingredients[selectedIngIdx] ?? null : null;
  const isSplit = selectedIngIdx !== null || showProductPanel;
  const isOrbiting = Boolean(centerImage) && selectedIngIdx === null && !showProductPanel && !reducedMotion;

  // Gently cycle a subtle spotlight ring across herbs until the user clicks their first item
  useEffect(() => {
    if (hasInteracted || isSplit || reducedMotion || ingredients.length === 0) return;
    const timer = window.setInterval(() => {
      setHintIdx((prev) => (prev + 1) % ingredients.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [hasInteracted, isSplit, reducedMotion, ingredients.length]);

  // Clicking outside the ingredient stage/detail resets back to the normal centered orbiting state
  useEffect(() => {
    if (!isSplit) return;
    const onPointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setSelectedIngIdx(null);
        setShowProductPanel(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [isSplit]);

  // Gently orbit all ingredients around the center product until an item is clicked
  useAnimationFrame((_, delta) => {
    if (!isOrbiting) return;
    ringAngle.set(ringAngle.get() + delta * 0.024);
  });

  // When an ingredient is clicked, smoothly rotate & lock it to the focal slot (3 o'clock desktop, 6 o'clock mobile)
  useEffect(() => {
    if (selectedIngIdx === null || ingredients.length === 0) return;
    const isStacked = window.matchMedia("(max-width: 1023px)").matches;
    const focalDeg = isStacked ? 180 : 90;
    const rawTarget = focalDeg - (selectedIngIdx / ingredients.length) * 360;
    const current = ringAngle.get();
    const delta = ((((rawTarget - current) % 360) + 540) % 360) - 180;
    const target = current + delta;

    if (reducedMotion) {
      ringAngle.set(target);
      return;
    }

    const controls = animate(ringAngle, target, {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [selectedIngIdx, ingredients.length, reducedMotion, ringAngle]);

  // STAGE 1: Initial full-section 2-product Left & Right transparent showcase
  if (products && !activeProduct) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="grid grid-cols-1 gap-8 md:grid-cols-2"
      >
        {products.map((p) => (
          <button
            key={p.slug}
            type="button"
            onClick={() => {
              setSelectedSlug(p.slug);
              setSelectedIngIdx(null);
              setShowProductPanel(false);
            }}
            className="group relative flex flex-col items-center justify-between rounded-3xl border border-border bg-surface-elevated/85 p-5 sm:p-10 text-center transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-ring"
          >
            <div className="relative h-44 w-44 sm:h-64 sm:w-64 md:h-72 md:w-72 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105">
              <Image
                src={p.transparentImage}
                alt={p.name}
                fill
                sizes="288px"
                className={cn(
                  "object-contain drop-shadow-[0_18px_28px_rgba(17,26,20,0.18)]",
                  p.transparentImage.includes("oil") && "scale-[1.38]"
                )}
              />
            </div>

            <div className="mt-6 space-y-2">
              <span className="inline-block rounded-full bg-secondary px-3 py-1 font-mono text-[11px] font-semibold text-primary">
                {p.netQuantity} · {p.ingredients.length} {ui.ingredientStory.ingredientsCount}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-foreground">
                {p.name}
              </h3>
              <p className="text-sm text-muted-foreground">{p.subtitle}</p>
              <span className="inline-flex items-center gap-1.5 pt-2 text-xs font-semibold text-primary group-hover:underline underline-offset-4">
                {ui.ingredientStory.clickToExplore}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </div>
          </button>
        ))}
      </motion.div>
    );
  }

  // STAGE 2 & 3: Selected product at center + surrounding rotating orbital ring + side detail panel
  return (
    <div ref={containerRef} className="space-y-8">
      {products && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              setSelectedSlug(null);
              setSelectedIngIdx(null);
              setShowProductPanel(false);
            }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-surface-elevated"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            {ui.ingredientStory.allProducts}
          </button>

          <div className="inline-flex gap-1 rounded-full border border-border bg-background p-1">
            {products.map((p) => (
              <button
                key={p.slug}
                type="button"
                onClick={() => {
                  setSelectedSlug(p.slug);
                  setSelectedIngIdx(null);
                  setShowProductPanel(false);
                }}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
                  selectedSlug === p.slug
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>
      )}

      <div
        className={cn(
          "relative grid grid-cols-1 items-center gap-10",
          isSplit ? "lg:grid-cols-12" : "lg:grid-cols-1"
        )}
      >
        {/* Layered Editorial Backdrop + Left/Right Whisper Copy (visible when centered & orbiting) */}
        <AnimatePresence>
          {!isSplit && centerImage && (
            <motion.div
              key="orbital-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden="true"
              className="pointer-events-none hidden lg:flex absolute inset-0 z-0 items-center justify-between overflow-hidden"
            >
              {/* Oversized Soft Editorial Watermark + Bigger Logo Layered on Top */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-serif text-[7.5rem] xl:text-[9.5rem] leading-none tracking-[-0.04em] text-primary/[0.045] select-none whitespace-nowrap">
                  {productName}
                </span>
                <Image
                  src="/assets/herbaln-logo.png"
                  alt=""
                  width={540}
                  height={220}
                  className="absolute w-[380px] xl:w-[520px] h-auto object-contain opacity-[0.14] select-none"
                />
              </div>

              {/* Left Layer — Click Ingredient Prompt */}
              <div className="relative z-10 max-w-[240px] space-y-2.5 pr-4">
                {ui.ingredientStory.backdropLeftEyebrow && (
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-text">
                    {ui.ingredientStory.backdropLeftEyebrow}
                  </p>
                )}
                <p className="font-serif text-2xl xl:text-[1.75rem] leading-[1.18] text-foreground/80">
                  {ui.ingredientStory.backdropLeftTitle}
                </p>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {ui.ingredientStory.backdropLeftSub}
                </p>
              </div>

              {/* Right Layer — Click Product Prompt */}
              <div className="relative z-10 max-w-[240px] space-y-2.5 pl-4 text-right">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-text">
                  {ui.ingredientStory.backdropRightEyebrow}
                </p>
                <p className="font-serif text-2xl xl:text-[1.75rem] leading-[1.18] text-foreground/80">
                  {ui.ingredientStory.backdropRightTitlePrefix}{" "}
                  {activeProduct?.form.toLowerCase() ?? "product"}{" "}
                  {ui.ingredientStory.backdropRightTitleSuffix}
                </p>
                <div className="flex justify-end pt-0.5">
                  <span className="rounded-full border border-border bg-background/80 px-3 py-1 font-mono text-[11px] font-medium text-primary tabular-nums">
                    {ingredients.length} {ui.ingredientStory.ingredientsCount}
                    {activeProduct?.netQuantity ? ` · ${activeProduct.netQuantity}` : ""}
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Orbital Stage: Product stays at center; ring rotates clicked ingredient to right (3 o'clock) */}
        <motion.div
          layout
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className={cn("relative z-10", isSplit ? "lg:col-span-6" : "mx-auto w-full max-w-[560px]")}
        >
          {centerImage ? (
            <div className="px-2 sm:px-0 space-y-3">
              {/* Auto-dismissing discovery hint pill */}
              <div className="flex min-h-[28px] justify-center">
                <AnimatePresence>
                  {!hasInteracted && !isSplit && (
                    <motion.p
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-surface-elevated/95 px-3.5 py-1 text-[11px] font-semibold text-primary shadow-xs"
                    >
                      <MousePointerClick className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                      <span className="sm:hidden">Tap any herb or the jar to explore</span>
                      <span className="hidden sm:inline">Click any herb or the jar to explore benefits</span>
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              <div className="relative mx-auto aspect-square w-full max-w-[332px] sm:max-w-[420px] md:aspect-auto md:h-[520px] md:max-w-[540px]">
                {/* Orbital guide rings */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-border"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 h-[44%] w-[44%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-surface-elevated/85 shadow-xs"
                />

                {/* Center Product (NEVER replaced — stays at center!) */}
                <motion.button
                  type="button"
                  onClick={() => {
                    setHasInteracted(true);
                    setSelectedIngIdx(null);
                    setShowProductPanel(true);
                    scrollDetailIntoViewOnMobile();
                  }}
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  title={`Click for ${productName} details`}
                  className="group cursor-pointer absolute left-1/2 top-1/2 z-10 h-28 w-28 sm:h-36 sm:w-36 md:h-44 md:w-44 -translate-x-1/2 -translate-y-1/2 rounded-full focus-visible:outline-2 focus-visible:outline-ring"
                >
                  {!hasInteracted && !isSplit && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-2 rounded-full border-2 border-primary/25 animate-pulse motion-reduce:animate-none"
                    />
                  )}
                  <Image
                    src={centerImage}
                    alt={productName}
                    fill
                    sizes="(max-width: 767px) 112px, 176px"
                    className={cn(
                      "object-contain drop-shadow-[0_14px_24px_rgba(17,26,20,0.2)] transition-transform duration-300 group-hover:scale-105",
                      centerImage.includes("oil") && "scale-125 group-hover:scale-[1.3]"
                    )}
                  />
                  <AnimatePresence>
                    {!hasInteracted && !isSplit && (
                      <motion.span
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        transition={{ duration: 0.25 }}
                        className="pointer-events-none absolute -bottom-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-primary/25 bg-surface-elevated/95 px-2.5 py-0.5 text-[9.5px] sm:text-[10px] font-semibold text-primary shadow-sm"
                      >
                        Tap jar for details
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>

                {/* Rotating Ring of Circular Ingredients (Mobile + Desktop) */}
                <motion.div
                  style={{ rotate: ringAngle }}
                  className="absolute inset-0"
                >
                  {ingredients.map((item, idx) => {
                    const isSelected = selectedIngIdx === idx;
                    const isSpotlight = !hasInteracted && !isSplit && !reducedMotion && idx === hintIdx;
                    const angle = (idx / ingredients.length) * 2 * Math.PI - Math.PI / 2;
                    const radius = 36;
                    const leftPct = (50 + radius * Math.cos(angle)).toFixed(2);
                    const topPct = (50 + radius * Math.sin(angle)).toFixed(2);

                    return (
                      <div
                        key={item.name}
                        style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                        className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
                      >
                        <motion.button
                          type="button"
                          onClick={() => {
                            setHasInteracted(true);
                            if (isSelected) {
                              setSelectedIngIdx(null);
                              return;
                            }
                            setShowProductPanel(false);
                            setSelectedIngIdx(idx);
                            scrollDetailIntoViewOnMobile();
                          }}
                          style={{ rotate: counterAngle }}
                          animate={{ scale: isSelected ? 1.18 : 1 }}
                          whileHover={{ scale: isSelected ? 1.18 : 1.12 }}
                          whileTap={{ scale: 0.94 }}
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                          aria-pressed={isSelected}
                          className="group cursor-pointer flex flex-col items-center text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring rounded-2xl"
                        >
                          <div className="relative">
                            {isSpotlight && (
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute -inset-1 rounded-full border-2 border-accent/70 animate-ping motion-reduce:hidden"
                              />
                            )}
                            <div
                              className={cn(
                                "relative h-12 w-12 sm:h-14 sm:w-14 md:h-18 md:w-18 overflow-hidden rounded-full border-2 bg-surface-elevated transition-[border-color,box-shadow] duration-300",
                                isSelected
                                  ? "border-primary ring-4 ring-primary/25 shadow-lg"
                                  : isSpotlight
                                    ? "border-primary shadow-md"
                                    : "border-border group-hover:border-primary group-hover:shadow-md"
                              )}
                            >
                              <Image
                                src={item.image}
                                alt={`${item.name} (${item.botanicalName})`}
                                fill
                                sizes="(max-width: 767px) 48px, 72px"
                                className="object-cover"
                              />
                            </div>
                            {!isSelected && (
                              <span
                                aria-hidden="true"
                                className="absolute -right-0.5 -top-0.5 inline-flex h-4 w-4 md:h-5 md:w-5 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm ring-2 ring-surface-elevated transition-transform duration-200 group-hover:scale-110"
                              >
                                <Plus className="h-2.5 w-2.5 md:h-3 md:w-3 stroke-[3]" />
                              </span>
                            )}
                          </div>
                          <span
                            className={cn(
                              "mt-0.5 md:mt-1 max-w-[98px] md:max-w-none text-center leading-tight md:whitespace-nowrap rounded-full px-1.5 md:px-2.5 py-0.5 text-[9.5px] md:text-[11px] font-semibold shadow-2xs transition-colors",
                              isSelected
                                ? "bg-primary text-primary-foreground"
                                : isSpotlight
                                  ? "bg-surface-elevated text-primary border border-primary/60"
                                  : "bg-surface-elevated/95 text-foreground border border-border group-hover:border-primary/50"
                            )}
                          >
                            {item.dualName ?? item.name}
                          </span>
                        </motion.button>
                      </div>
                    );
                  })}
                </motion.div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {ingredients.map((item, idx) => {
                const isSelected = selectedIngIdx === idx;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => {
                      setShowProductPanel(false);
                      setSelectedIngIdx(idx);
                    }}
                    aria-pressed={isSelected}
                    className="group flex flex-col items-center text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring rounded-2xl p-2"
                  >
                    <div
                      className={cn(
                        "relative h-24 w-24 overflow-hidden rounded-full border-2 bg-surface-elevated transition-[transform,border-color,box-shadow] duration-300",
                        isSelected
                          ? "border-primary ring-4 ring-primary/15 scale-105 shadow-md"
                          : "border-border group-hover:border-primary/50 group-hover:scale-105"
                      )}
                    >
                      <Image
                        src={item.image}
                        alt={`${item.name} (${item.botanicalName})`}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </div>
                    <span
                      className={cn(
                        "mt-2 font-serif text-sm sm:text-base font-medium transition-colors",
                        isSelected ? "text-primary" : "text-foreground"
                      )}
                    >
                      {item.dualName ?? item.name}
                    </span>
                    <span className="mt-0.5 rounded-full bg-secondary px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent-text tabular-nums">
                      {item.quantity}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </motion.div>

        {/* Right Side Zoomed Detail Panel */}
        <div
          ref={detailPanelRef}
          aria-live="polite"
          className={cn(isSplit ? "lg:col-span-6" : "hidden")}
        >
          <AnimatePresence mode="wait">
          {showProductPanel && activeProduct && (
            <motion.div
              key={`panel-product-${activeProduct.slug}`}
              initial={{ opacity: 0, x: 24, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 16, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl border border-border bg-surface-elevated p-5 sm:p-8 shadow-sm space-y-5"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary">
                  {activeProduct.subtitle}
                </span>
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  {activeProduct.netQuantity} · {activeProduct.form}
                </span>
              </div>

              <h3 className="font-serif text-3xl font-medium text-foreground">
                {activeProduct.name}
              </h3>

              <p className="text-sm leading-relaxed text-muted-foreground">
                {activeProduct.shortDescription}
              </p>

              <div className="space-y-2.5 border-t border-border pt-4">
                {activeProduct.whatItIsTitle && (
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-accent-text">
                    {activeProduct.whatItIsTitle}
                  </p>
                )}
                <ul className="space-y-2 text-sm text-foreground">
                  {activeProduct.whatItIs.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <Link
                  href={`/products/${activeProduct.slug}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                >
                  {ui.ingredientStory.viewFullDetails}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                {onRequestCall && (
                  <button
                    type="button"
                    onClick={() => onRequestCall(activeProduct.name)}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground hover:bg-muted"
                  >
                    <PhoneCall className="h-4 w-4 text-primary" aria-hidden="true" />
                    {ui.nav.requestCall}
                  </button>
                )}
              </div>
            </motion.div>
          )}

          {activeIngredient && selectedIngIdx !== null && (
            <motion.div
              key={`panel-ing-${activeIngredient.name}`}
              initial={{ opacity: 0, x: 24, scale: 0.94 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 16, scale: 0.94 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl border border-border bg-surface-elevated p-5 sm:p-8 shadow-sm space-y-5"
            >
              <div className="flex items-center justify-between gap-3 border-b border-border/70 pb-3">
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  {ui.ingredientStory.ingredientCounterPrefix} {selectedIngIdx + 1}{" "}
                  {ui.ingredientStory.ingredientCounterOf} {ingredients.length}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIngIdx(
                        (selectedIngIdx - 1 + ingredients.length) % ingredients.length
                      )
                    }
                    aria-label={ui.ingredientStory.prevIngredient}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:bg-muted"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIngIdx((selectedIngIdx + 1) % ingredients.length)
                    }
                    aria-label={ui.ingredientStory.nextIngredient}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:bg-muted"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-4 sm:gap-5">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border-2 border-primary bg-surface shadow-sm">
                  <Image
                    src={activeIngredient.image}
                    alt={activeIngredient.name}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-serif text-2xl sm:text-3xl font-medium text-foreground">
                      {activeIngredient.dualName ?? activeIngredient.name}
                    </h3>
                    <span className="rounded-full bg-secondary px-3 py-0.5 font-mono text-xs font-semibold text-primary tabular-nums">
                      {activeIngredient.quantity}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs italic text-muted-foreground">
                    {activeIngredient.botanicalName}
                  </p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-muted-foreground">
                {activeIngredient.role}
              </p>

              <div className="space-y-2.5 border-t border-border pt-4">
                {activeIngredient.benefitsLabel && (
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-accent-text">
                    {activeIngredient.benefitsLabel}
                  </p>
                )}
                <ul className="space-y-2.5">
                  {activeIngredient.benefits.map((benefit) => {
                    const Icon = BENEFIT_ICONS[benefit.icon];
                    return (
                      <li
                        key={benefit.label}
                        className="flex items-start gap-2.5 rounded-xl bg-surface/70 px-3.5 py-2.5 text-sm text-foreground"
                      >
                        <Icon className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
                        <span>{benefit.label}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {products && activeProduct && (
                <div className="pt-2 flex flex-wrap items-center gap-3 border-t border-border/70">
                  <Link
                    href={`/products/${activeProduct.slug}`}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                  >
                    {ui.ingredientStory.viewFullDetails}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
        </div>
      </div>

      {products && activeProduct && (
        <div className="flex flex-col gap-3 rounded-2xl border border-border bg-surface-elevated p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="space-y-0.5">
            <p className="font-serif text-lg sm:text-xl font-medium text-foreground">
              {activeProduct.name}
            </p>
            <p className="text-xs text-muted-foreground">
              {activeProduct.subtitle} · {activeProduct.netQuantity} · ₹{activeProduct.price.toLocaleString("en-IN")}
            </p>
          </div>
          <Link
            href={`/products/${activeProduct.slug}`}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-xs transition-transform hover:-translate-y-0.5"
          >
            {ui.ingredientStory.viewFullDetails}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      )}

      <div className="max-w-3xl space-y-1.5 text-xs leading-relaxed text-muted-foreground">
        <p className="font-semibold uppercase tracking-[0.1em] text-foreground/80">
          Ingredient Transparency
        </p>
        {note.split("\n\n").map((line, idx) => (
          <p key={idx}>{line}</p>
        ))}
      </div>
    </div>
  );
}
