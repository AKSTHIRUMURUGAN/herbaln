"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Check,
  Droplets,
  Flame,
  Leaf,
  PhoneCall,
  ShieldCheck,
  Sprout,
} from "lucide-react";
import type { BenefitIconKey, IngredientItem, ProductSpec } from "@/lib/data";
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
  // If `products` (2 products) is provided, start at null (2-product left/right showcase)
  const [selectedSlug, setSelectedSlug] = useState<string | null>(
    products ? null : singleProduct?.slug ?? "single"
  );
  // null = center product overview; number = rotated ingredient index at 3 o'clock
  const [selectedIngIdx, setSelectedIngIdx] = useState<number | null>(null);
  const [showProductPanel, setShowProductPanel] = useState(false);

  const activeProduct = products
    ? products.find((p) => p.slug === selectedSlug) ?? null
    : singleProduct ?? null;

  const ingredients = activeProduct?.ingredients ?? singleIngredients ?? [];
  const note = activeProduct?.ingredientsNote ?? singleNote ?? "";
  const centerImage = activeProduct?.transparentImage ?? singleCenterImage;
  const productName = activeProduct?.name ?? singleProductName ?? "Herbal N";

  // Calculate ring rotation so the clicked ingredient rotates smoothly to the right (0 deg / 3 o'clock)
  const ringRotationDeg =
    selectedIngIdx !== null && ingredients.length > 0
      ? -((selectedIngIdx / ingredients.length) * 360 - 90)
      : 0;

  const activeIngredient =
    selectedIngIdx !== null ? ingredients[selectedIngIdx] ?? null : null;
  const isSplit = selectedIngIdx !== null || showProductPanel;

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
            className="group relative flex flex-col items-center justify-between rounded-3xl border border-border bg-surface-elevated/85 p-8 sm:p-12 text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-ring"
          >
            <div className="relative h-60 w-60 sm:h-72 sm:w-72 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105">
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
                {p.netQuantity} · {p.ingredients.length} Ingredients
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-foreground">
                {p.name}
              </h3>
              <p className="text-sm text-muted-foreground">{p.subtitle}</p>
              <span className="inline-flex items-center gap-1.5 pt-2 text-xs font-semibold text-primary group-hover:underline underline-offset-4">
                Click to explore inside
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </button>
        ))}
      </motion.div>
    );
  }

  // STAGE 2 & 3: Selected product at center + surrounding rotating orbital ring + side detail panel
  return (
    <div className="space-y-8">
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
            <ArrowLeft className="h-3.5 w-3.5" />
            All Products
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
          "grid grid-cols-1 items-center gap-10",
          isSplit ? "lg:grid-cols-12" : "lg:grid-cols-1"
        )}
      >
        {/* Orbital Stage: Product stays at center; ring rotates clicked ingredient to right (3 o'clock) */}
        <motion.div
          layout
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className={cn(isSplit ? "lg:col-span-6" : "mx-auto w-full max-w-[560px]")}
        >
          {centerImage && (
            <div className="hidden md:block">
              <div className="relative mx-auto h-[520px] w-full max-w-[540px]">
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
                    setSelectedIngIdx(null);
                    setShowProductPanel(true);
                  }}
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  title={`Click for ${productName} details`}
                  className="group absolute left-1/2 top-1/2 z-10 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full focus-visible:outline-2 focus-visible:outline-ring"
                >
                  <Image
                    src={centerImage}
                    alt={productName}
                    fill
                    sizes="176px"
                    className={cn(
                      "object-contain drop-shadow-[0_14px_24px_rgba(17,26,20,0.2)] transition-transform duration-300 group-hover:scale-105",
                      centerImage.includes("oil") && "scale-125 group-hover:scale-[1.3]"
                    )}
                  />
                </motion.button>

                {/* Rotating Ring of Circular Ingredients */}
                <motion.div
                  animate={{ rotate: ringRotationDeg }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  {ingredients.map((item, idx) => {
                    const isSelected = selectedIngIdx === idx;
                    const angle = (idx / ingredients.length) * 2 * Math.PI - Math.PI / 2;
                    const radius = 39;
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
                            setShowProductPanel(false);
                            setSelectedIngIdx(idx);
                          }}
                          animate={{
                            rotate: -ringRotationDeg,
                            scale: isSelected ? 1.24 : 1,
                          }}
                          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                          aria-pressed={isSelected}
                          className="group flex flex-col items-center text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring rounded-2xl"
                        >
                          <div
                            className={cn(
                              "relative h-18 w-18 overflow-hidden rounded-full border-2 bg-surface-elevated transition-shadow duration-300",
                              isSelected
                                ? "border-primary ring-4 ring-primary/25 shadow-lg"
                                : "border-border group-hover:border-primary/50"
                            )}
                          >
                            <Image
                              src={item.image}
                              alt={`${item.name} (${item.botanicalName})`}
                              fill
                              sizes="72px"
                              className="object-cover"
                            />
                          </div>
                          <span
                            className={cn(
                              "mt-1 whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-semibold shadow-2xs transition-colors",
                              isSelected
                                ? "bg-primary text-primary-foreground"
                                : "bg-surface-elevated/95 text-foreground border border-border"
                            )}
                          >
                            {item.name}
                          </span>
                        </motion.button>
                      </div>
                    );
                  })}
                </motion.div>
              </div>
            </div>
          )}

          {/* Mobile Circular Grid */}
          <div className={cn(centerImage ? "md:hidden space-y-6" : "space-y-6")}>
            {centerImage && (
              <button
                type="button"
                onClick={() => {
                  setSelectedIngIdx(null);
                  setShowProductPanel(true);
                }}
                className="relative mx-auto block h-40 w-40 focus-visible:outline-2 focus-visible:outline-ring rounded-full"
              >
                <Image
                  src={centerImage}
                  alt={productName}
                  fill
                  sizes="160px"
                  className={cn(
                    "object-contain drop-shadow-[0_12px_20px_rgba(17,26,20,0.16)]",
                    centerImage.includes("oil") && "scale-125"
                  )}
                />
              </button>
            )}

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
                        "relative h-24 w-24 overflow-hidden rounded-full border-2 bg-surface-elevated transition-all duration-300",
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
                        "mt-2 font-serif text-base font-medium transition-colors",
                        isSelected ? "text-primary" : "text-foreground"
                      )}
                    >
                      {item.name}
                    </span>
                    <span className="mt-0.5 rounded-full bg-secondary px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent-text tabular-nums">
                      {item.quantity}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Right Side Zoomed Detail Panel */}
        <AnimatePresence mode="wait">
          {showProductPanel && activeProduct && (
            <motion.div
              key={`panel-product-${activeProduct.slug}`}
              initial={{ opacity: 0, x: 24, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 16, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 rounded-2xl border border-border bg-surface-elevated p-6 sm:p-8 shadow-sm space-y-5"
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

              <ul className="space-y-2 border-t border-border pt-4 text-sm text-foreground">
                {activeProduct.whatItIs.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <Link
                  href={`/products/${activeProduct.slug}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                >
                  Explore Full Details
                  <ArrowRight className="h-4 w-4" />
                </Link>
                {onRequestCall && (
                  <button
                    type="button"
                    onClick={() => onRequestCall(activeProduct.name)}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground hover:bg-muted"
                  >
                    <PhoneCall className="h-4 w-4 text-primary" />
                    Request a Call
                  </button>
                )}
              </div>
            </motion.div>
          )}

          {activeIngredient && (
            <motion.div
              key={`panel-ing-${activeIngredient.name}`}
              initial={{ opacity: 0, x: 24, scale: 0.94 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 16, scale: 0.94 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 rounded-2xl border border-border bg-surface-elevated p-6 sm:p-8 shadow-sm space-y-5"
            >
              <div className="flex items-center gap-5">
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
                      {activeIngredient.name}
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

              <ul className="space-y-2.5 border-t border-border pt-4">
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
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <p className="text-xs leading-relaxed text-muted-foreground max-w-3xl">{note}</p>
    </div>
  );
}
