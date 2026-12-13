"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AlertTriangle, Check, ChevronRight, MessageCircle, PhoneCall, XCircle } from "lucide-react";
import type { ProductSpec } from "@/lib/data";
import { BRAND } from "@/lib/data";
import { useCallbackModal } from "./SmoothScrollProvider";
import { IngredientStory } from "./IngredientStory";
import { RoutineVideoCard } from "./RoutineVideoCard";
import { cn } from "@/lib/utils";

export function ProductDetailView({ product }: { product: ProductSpec }) {
  const { openCallback } = useCallbackModal();
  const gallery = [product.posterImage, product.secondaryImage].filter(Boolean) as string[];
  const [activeImage, setActiveImage] = useState(gallery[0] ?? "");

  return (
    <div className="bg-background">
      {/* Breadcrumbs */}
      <div className="border-b border-border bg-surface/50">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-6 py-3 text-xs text-muted-foreground lg:px-12">
          <Link href="/" className="hover:text-foreground">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/products" className="hover:text-foreground">
            Products
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-medium text-foreground">{product.name}</span>
        </div>
      </div>

      {/* 01 — First Impression */}
      <section className="border-b border-border py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-square overflow-hidden rounded-2xl border border-border bg-surface p-4 flex items-center justify-center">
              {activeImage ? (
                <Image
                  src={activeImage}
                  alt={`${product.name} — ${product.netQuantity} packaging`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain p-3"
                  priority
                />
              ) : (
                <div className="text-center space-y-3">
                  <div className="mx-auto h-44 w-28 rounded-2xl bg-primary flex items-center justify-center shadow-md">
                    <span className="font-serif text-base text-primary-foreground px-3">
                      {product.name}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-muted-foreground">
                    {product.netQuantity} · {product.form}
                  </p>
                </div>
              )}
            </div>

            {gallery.length > 1 && (
              <div className="flex gap-3">
                {gallery.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setActiveImage(src)}
                    className={cn(
                      "relative h-20 w-20 overflow-hidden rounded-xl border bg-surface transition-all",
                      activeImage === src
                        ? "border-primary ring-2 ring-primary/30"
                        : "border-border opacity-75 hover:opacity-100"
                    )}
                  >
                    <Image
                      src={src}
                      alt={`${product.name} view ${idx + 1}`}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
                {product.subtitle}
              </span>
              <span className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted-foreground tabular-nums">
                {product.netQuantity} · Pack of 1
              </span>
            </div>

            <h1 className="font-serif text-4xl tracking-[-0.02em] text-foreground sm:text-5xl">
              {product.name}
            </h1>

            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              {product.shortDescription}
            </p>

            <div className="rounded-xl border border-border bg-surface p-4 text-sm text-muted-foreground">
              <strong className="font-semibold text-foreground">Call-first COD process:</strong>{" "}
              Our team will explain the product, ingredients, and pricing over a call before your
              order is confirmed. There is no obligation to purchase after the call.
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => openCallback(product.name)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                <PhoneCall className="h-4 w-4" />
                Request a Call Before Ordering
              </button>

              <a
                href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
                  `Hello Herbal N, I have a question about ${product.name} (${product.netQuantity}).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-surface-elevated px-6 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-surface"
              >
                <MessageCircle className="h-4 w-4 text-primary" />
                Ask Us on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 02 — What it is / What it is not */}
      <section className="border-b border-border bg-surface py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 md:grid-cols-2 lg:px-12">
          <div className="rounded-2xl border border-border bg-background p-6 sm:p-8 space-y-4">
            <h2 className="font-serif text-2xl font-medium text-foreground">What this product is</h2>
            <ul className="space-y-3 text-sm leading-relaxed text-muted-foreground">
              {product.whatItIs.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-background p-6 sm:p-8 space-y-4">
            <h2 className="font-serif text-2xl font-medium text-foreground">
              What this product is not
            </h2>
            <ul className="space-y-3 text-sm leading-relaxed text-muted-foreground">
              {product.whatItIsNot.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 03 — Inside the Blend */}
      <section className="border-b border-border py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
              Declared Ingredients
            </p>
            <h2 className="font-serif text-3xl tracking-[-0.02em] text-foreground sm:text-4xl">
              Every ingredient deserves to be understood.
            </h2>
          </div>

          <IngredientStory
            ingredients={product.ingredients}
            note={product.ingredientsNote}
            centerImage={product.transparentImage}
            productName={product.name}
            product={product}
            onRequestCall={openCallback}
          />
        </div>
      </section>

      {/* 04 — Directions & Precautions */}
      <section className="border-b border-border bg-surface py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-12">
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
                Directions
              </p>
              <h2 className="font-serif text-3xl tracking-[-0.02em] text-foreground">
                {product.directionsTitle}
              </h2>
            </div>

            <div
              className={cn(
                "grid grid-cols-1 gap-8",
                product.routineVideo ? "lg:grid-cols-12 lg:items-center" : ""
              )}
            >
              <div
                className={cn(
                  "grid grid-cols-1 gap-6 md:grid-cols-3",
                  product.routineVideo ? "lg:col-span-8" : ""
                )}
              >
                {product.directions.map((dir) => (
                  <div
                    key={dir.step}
                    className="rounded-xl border border-border bg-background p-6 space-y-2"
                  >
                    <span className="font-mono text-xs font-medium text-accent-text">
                      STEP {dir.step}
                    </span>
                    <h3 className="font-serif text-xl font-medium text-foreground">{dir.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{dir.detail}</p>
                  </div>
                ))}
              </div>

              {product.routineVideo && (
                <div className="lg:col-span-4 flex justify-center lg:justify-end">
                  <RoutineVideoCard
                    src={product.routineVideo}
                    posterSrc={product.posterImage}
                    caption={`Preparing ${product.name} as directed`}
                  />
                </div>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-background p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5 text-warning">
              <AlertTriangle className="h-5 w-5 shrink-0" />
              <h3 className="font-serif text-xl font-medium text-foreground">
                Storage, Precautions &amp; Honest Expectations
              </h3>
            </div>
            <ul className="space-y-2.5 text-sm leading-relaxed text-muted-foreground">
              {product.storageAndPrecautions.map((note) => (
                <li key={note} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 05 — Talk Before You Decide */}
      <section className="bg-primary py-16 text-primary-foreground">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-6 text-center sm:flex-row sm:text-left lg:px-12">
          <div className="space-y-2">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium">
              Have a question about {product.name}?
            </h2>
            <p className="text-sm text-primary-foreground/80">
              Speak with our team before deciding. Cash on Delivery orders are confirmed only after
              your call.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openCallback(product.name)}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-background px-7 py-3.5 text-sm font-semibold text-foreground transition-transform hover:-translate-y-0.5"
          >
            <PhoneCall className="h-4 w-4 text-primary" />
            Request a Call
          </button>
        </div>
      </section>
    </div>
  );
}
