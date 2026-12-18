"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  AlertTriangle,
  Check,
  ChevronLeft,
  ChevronRight,
  Heart,
  MessageCircle,
  Minus,
  Package,
  PhoneCall,
  Play,
  Plus,
  RotateCcw,
  ShoppingBag,
  Truck,
  XCircle,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { ProductSpec } from "@/lib/data";
import { BRAND } from "@/lib/data";
import { getLocalizedCatalog } from "@/lib/data.ta";
import { getUiCopy } from "@/lib/i18n";
import { useLanguage } from "./LanguageProvider";
import { useCallbackModal } from "./SmoothScrollProvider";
import { formatINR, useShop } from "./ShopProvider";
import { IngredientStory } from "./IngredientStory";
import { RoutineVideoCard } from "./RoutineVideoCard";
import { cn } from "@/lib/utils";

export function ProductDetailView({ product: initialProduct }: { product: ProductSpec }) {
  const { openCallback } = useCallbackModal();
  const { lang } = useLanguage();
  const isTa = lang === "ta";
  const ui = getUiCopy(lang);
  const catalog = getLocalizedCatalog(lang);
  const product = catalog.products.find((p) => p.slug === initialProduct.slug) ?? initialProduct;
  const { addToCart, buyNow, toggleWishlist, isWishlisted } = useShop();
  const [qty, setQty] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const wishlisted = isWishlisted(product.slug);
  const hasHeroVideo = Boolean(product.heroVideoDesktop || product.heroVideoMobile);
  const gallery =
    product.galleryImages && product.galleryImages.length > 0
      ? product.galleryImages
      : ([product.posterImage, product.secondaryImage].filter(Boolean) as string[]);

  const [showVideo, setShowVideo] = useState(hasHeroVideo);
  const [activeSlide, setActiveSlide] = useState(0);
  const [slideDir, setSlideDir] = useState(1);
  const [carouselPaused, setCarouselPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [videoEnded, setVideoEnded] = useState(false);

  const activeImage = gallery[activeSlide] ?? gallery[0] ?? "";

  const goToSlide = (nextIdx: number) => {
    if (gallery.length === 0) return;
    const wrapped = (nextIdx + gallery.length) % gallery.length;
    setSlideDir(nextIdx >= activeSlide ? 1 : -1);
    setShowVideo(false);
    setActiveSlide(wrapped);
  };

  useEffect(() => {
    if (showVideo || gallery.length <= 1 || carouselPaused || reducedMotion) return;
    const timer = window.setInterval(() => {
      setSlideDir(1);
      setActiveSlide((prev) => (prev + 1) % gallery.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [showVideo, gallery.length, carouselPaused, reducedMotion]);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    setIsMobile(window.matchMedia("(max-width: 767px)").matches);
  }, []);

  const videoSrc = isMobile
    ? product.heroVideoMobile ?? product.heroVideoDesktop
    : product.heroVideoDesktop ?? product.heroVideoMobile;
  const firstFrame = isMobile
    ? product.heroVideoFirstFrameMobile ?? product.posterImage
    : product.heroVideoFirstFrameDesktop ?? product.posterImage;
  const lastFrame = isMobile
    ? product.heroVideoLastFrameMobile ?? product.posterImage
    : product.heroVideoLastFrameDesktop ?? product.posterImage;

  return (
    <div className="bg-background">
      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="border-b border-border bg-surface/50"
      >
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-6 py-3 text-xs text-muted-foreground lg:px-12">
          <Link href="/" className="hover:text-foreground">
            {ui.productDetail.home}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link href="/products" className="hover:text-foreground">
            {ui.productDetail.products}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span aria-current="page" className="font-medium text-foreground">
            {product.name}
          </span>
        </div>
      </nav>

      {/* 01 — First Impression */}
      <section className="border-b border-border py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:px-12">
          <div
            onMouseEnter={() => setCarouselPaused(true)}
            onMouseLeave={() => setCarouselPaused(false)}
            className="lg:col-span-6 space-y-4"
          >
            <div
              className={cn(
                "relative overflow-hidden rounded-2xl border border-border bg-surface flex items-center justify-center",
                showVideo && hasHeroVideo
                  ? isMobile
                    ? "aspect-[9/16] max-w-[360px] mx-auto"
                    : "aspect-[16/10]"
                  : "aspect-square p-4"
              )}
            >
              {showVideo && hasHeroVideo && videoSrc ? (
                <>
                  {(videoEnded || reducedMotion || !videoPlaying) && (firstFrame || lastFrame) && (
                    <Image
                      src={videoEnded || reducedMotion ? lastFrame! : firstFrame!}
                      alt={`${product.name} — ${product.netQuantity}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                      loading="eager"
                      priority
                    />
                  )}

                  {!reducedMotion && !videoEnded && (
                    <video
                      key={videoSrc}
                      src={videoSrc}
                      poster={firstFrame}
                      autoPlay
                      muted
                      playsInline
                      preload="auto"
                      onPlaying={() => setVideoPlaying(true)}
                      onEnded={() => setVideoEnded(true)}
                      className={cn(
                        "absolute inset-0 h-full w-full object-cover transition-opacity duration-300",
                        videoPlaying ? "opacity-100" : "opacity-0"
                      )}
                    />
                  )}
                </>
              ) : activeImage ? (
                <>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeImage}
                      initial={{ opacity: 0, x: slideDir * 28 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: slideDir * -28 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="relative h-full w-full"
                    >
                      <Image
                        src={activeImage}
                        alt={`${product.name} — view ${activeSlide + 1} of ${gallery.length}`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-contain p-2"
                        loading={activeSlide === 0 ? "eager" : undefined}
                        fetchPriority={activeSlide === 0 ? "high" : undefined}
                        priority={activeSlide === 0}
                      />
                    </motion.div>
                  </AnimatePresence>

                  {gallery.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => goToSlide(activeSlide - 1)}
                        aria-label="Previous product image"
                        className="absolute left-3 top-1/2 z-10 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background/90 text-foreground shadow-sm backdrop-blur-xs transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-ring"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => goToSlide(activeSlide + 1)}
                        aria-label="Next product image"
                        className="absolute right-3 top-1/2 z-10 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background/90 text-foreground shadow-sm backdrop-blur-xs transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-ring"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>

                      <div className="absolute bottom-3 left-1/2 z-10 -translate-x-1/2 flex items-center gap-1.5 rounded-full border border-border bg-background/90 px-3 py-1.5 backdrop-blur-xs">
                        {gallery.map((src, idx) => (
                          <button
                            key={src}
                            type="button"
                            onClick={() => goToSlide(idx)}
                            aria-label={`Go to slide ${idx + 1}`}
                            className={cn(
                              "h-1.5 rounded-full transition-[width,background-color]",
                              activeSlide === idx
                                ? "w-5 bg-primary"
                                : "w-1.5 bg-muted-foreground/40 hover:bg-muted-foreground"
                            )}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </>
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

            {(gallery.length > 1 || hasHeroVideo) && (
              <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                {hasHeroVideo && (
                  <button
                    type="button"
                    onClick={() => {
                      setShowVideo(true);
                      setVideoEnded(false);
                      setVideoPlaying(false);
                    }}
                    className={cn(
                      "relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-xl border bg-surface transition-[border-color,box-shadow,opacity]",
                      showVideo
                        ? "border-primary ring-2 ring-primary/30"
                        : "border-border opacity-75 hover:opacity-100"
                    )}
                    aria-label="Play product video"
                  >
                    {firstFrame && (
                      <Image
                        src={firstFrame}
                        alt={`${product.name} video preview`}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    )}
                    <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full bg-background/90 text-primary shadow-sm">
                      <Play className="h-3.5 w-3.5 fill-current" />
                    </span>
                  </button>
                )}

                {gallery.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    className={cn(
                      "relative h-16 w-16 sm:h-20 sm:w-20 shrink-0 overflow-hidden rounded-xl border bg-surface transition-[border-color,box-shadow,opacity]",
                      !showVideo && activeSlide === idx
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
                {product.netQuantity} · {ui.productsPage.packOf1}
              </span>
            </div>

            <h1 className="font-serif text-4xl tracking-[-0.02em] text-foreground sm:text-5xl">
              {product.name}
            </h1>

            {/* Kapiva-style Price + Offer + Wishlist */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border/80 bg-surface-elevated p-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="font-serif text-3xl font-semibold text-foreground tabular-nums">
                    {formatINR(product.price)}
                  </span>
                  {product.mrp > product.price && (
                    <span className="text-base text-muted-foreground line-through tabular-nums">
                      {formatINR(product.mrp)}
                    </span>
                  )}
                  {product.offerBadge && (
                    <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-bold text-primary">
                      {product.offerBadge}
                    </span>
                  )}
                </div>
                <p className="text-xs text-emerald-700 font-medium">
                  {isTa
                    ? "இலவச டெலிவரி · Cash on Delivery (COD) வசதி உள்ளது"
                    : "Inclusive of all taxes · Free Delivery · Cash on Delivery (COD)"}
                </p>
              </div>

              <button
                type="button"
                onClick={() => toggleWishlist(product.slug)}
                aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
                aria-pressed={wishlisted}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors",
                  wishlisted
                    ? "border-rose-300 bg-rose-50 text-rose-600"
                    : "border-border bg-surface text-muted-foreground hover:text-foreground"
                )}
              >
                <Heart className={cn("h-4 w-4", wishlisted && "fill-current")} />
                <span>{wishlisted ? (isTa ? "சேமிக்கப்பட்டது" : "Saved") : (isTa ? "சேமி" : "Wishlist")}</span>
              </button>
            </div>

            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              {product.shortDescription}
            </p>

            {/* Quantity + Add to Cart + Buy Now */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="inline-flex h-12 items-center justify-between rounded-full border border-border bg-surface px-2 sm:w-32">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label={isTa ? "அளவைக் குறை" : "Decrease quantity"}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="text-sm font-bold tabular-nums">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label={isTa ? "அளவைக் கூட்டு" : "Increase quantity"}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  addToCart(product.slug, qty);
                  setAddedFeedback(true);
                  setTimeout(() => setAddedFeedback(false), 1600);
                }}
                className={cn(
                  "inline-flex flex-1 items-center justify-center gap-2 rounded-full border px-6 py-3.5 text-sm font-semibold transition-colors",
                  addedFeedback
                    ? "border-emerald-600 bg-emerald-50 text-emerald-700"
                    : "border-primary bg-surface text-primary hover:bg-primary/5"
                )}
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                {addedFeedback
                  ? isTa
                    ? "கூடையில் சேர்க்கப்பட்டது ✓"
                    : "Added to Bag ✓"
                  : isTa
                  ? "கூடையில் சேர்"
                  : "Add to Cart"}
              </button>

              <button
                type="button"
                onClick={() => buyNow(product.slug, qty)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-sm transition-transform hover:-translate-y-0.5"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {isTa ? "WhatsApp-இல் வாங்கு" : "Buy Now"}
              </button>
            </div>

            <div className="rounded-xl border border-border bg-surface p-4 text-sm text-muted-foreground">
              {ui.forms.modalSub}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => openCallback(product.name)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-border bg-surface-elevated px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-surface"
              >
                <PhoneCall className="h-4 w-4 text-primary" aria-hidden="true" />
                {ui.nav.requestCall}
              </button>

              <a
                href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
                  ui.whatsapp.prefill
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-surface-elevated px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-surface"
              >
                <MessageCircle className="h-4 w-4 text-primary" aria-hidden="true" />
                {ui.productDetail.askWhatsapp}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 02 — What it is / What it is not */}
      <section className="border-b border-border bg-surface py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 md:grid-cols-2 lg:px-12">
          <div className="rounded-2xl border border-border bg-background p-6 sm:p-8 space-y-4">
            <h2 className="font-serif text-2xl font-medium text-foreground">
              {ui.productDetail.whatItIsTitle}
            </h2>
            <ul className="space-y-3 text-sm leading-relaxed text-muted-foreground">
              {product.whatItIs.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-background p-6 sm:p-8 space-y-4">
            <h2 className="font-serif text-2xl font-medium text-foreground">
              {ui.productDetail.whatItIsNotTitle}
            </h2>
            <ul className="space-y-3 text-sm leading-relaxed text-muted-foreground">
              {product.whatItIsNot.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" />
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
              {ui.productDetail.ingredientsEyebrow}
            </p>
            <h2 className="font-serif text-3xl tracking-[-0.02em] text-foreground sm:text-4xl">
              {ui.productDetail.ingredientsTitle}
            </h2>
            <p className="text-sm text-muted-foreground">{ui.productDetail.ingredientsSub}</p>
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
                {ui.productDetail.directionsEyebrow}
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
                      {ui.home.stepLabel} {dir.step}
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
                    caption={`Using ${product.name} as directed`}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Why Choose (when provided) */}
          {product.whyChoose && (
            <div className="space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
                  Formulation Highlights
                </p>
                <h2 className="font-serif text-3xl tracking-[-0.02em] text-foreground">
                  {ui.productDetail.whyChooseTitle} {product.name}
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {product.whyChoose.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-border bg-background p-6 space-y-2"
                  >
                    <div className="flex items-center gap-2 text-primary">
                      <Check className="h-4 w-4 shrink-0 text-leaf" />
                      <h3 className="font-serif text-lg font-medium text-foreground">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Product Information & Daily Routine Note */}
          {(product.productInfo || product.dailyRoutineNote) && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              {product.productInfo && (
                <div className="lg:col-span-5 rounded-2xl border border-border bg-background p-6 sm:p-8 space-y-4">
                  <div className="flex items-center gap-2.5 text-primary">
                    <Package className="h-5 w-5 shrink-0" />
                    <h3 className="font-serif text-xl font-medium text-foreground">
                      {ui.productDetail.productInfoTitle}
                    </h3>
                  </div>
                  <dl className="divide-y divide-border text-sm">
                    {product.productInfo.map((row) => (
                      <div key={row.label} className="py-3 first:pt-0 last:pb-0 space-y-1">
                        <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                          {row.label}
                        </dt>
                        <dd className="text-foreground leading-relaxed">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {product.dailyRoutineNote && (
                <div className="lg:col-span-7 rounded-2xl border border-border bg-background p-6 sm:p-8 space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
                    Everyday Wellness
                  </p>
                  <h3 className="font-serif text-2xl font-medium text-foreground">
                    {ui.productDetail.dailyRoutineTitle}
                  </h3>
                  <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                    {product.dailyRoutineNote.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Shipping & Returns */}
          {(product.shippingHighlights || product.returnsNote) && (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {product.shippingHighlights && (
                <div className="rounded-2xl border border-border bg-background p-6 sm:p-8 space-y-4">
                  <div className="flex items-center gap-2.5 text-primary">
                    <Truck className="h-5 w-5 shrink-0" />
                    <h3 className="font-serif text-xl font-medium text-foreground">
                      {ui.productDetail.shippingTitle}
                    </h3>
                  </div>
                  <ul className="space-y-2.5 text-sm text-muted-foreground">
                    {product.shippingHighlights.map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {product.returnsNote && (
                <div className="rounded-2xl border border-border bg-background p-6 sm:p-8 space-y-4 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2.5 text-primary">
                      <RotateCcw className="h-5 w-5 shrink-0" />
                      <h3 className="font-serif text-xl font-medium text-foreground">
                        {ui.productDetail.returnsTitle}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {product.returnsNote}
                    </p>
                  </div>
                  <div>
                    <Link
                      href="/policies/refund"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline underline-offset-4"
                    >
                      {ui.productDetail.reviewRefundLink}
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="rounded-2xl border border-border bg-background p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5 text-warning">
              <AlertTriangle className="h-5 w-5 shrink-0" />
              <h3 className="font-serif text-xl font-medium text-foreground">
                {ui.productDetail.precautionsTitle}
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
              {ui.productDetail.askQuestionTitle}
            </h2>
            <p className="text-sm text-primary-foreground/80">
              {ui.productDetail.askQuestionSub}
            </p>
          </div>
          <button
            type="button"
            onClick={() => openCallback(product.name)}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-background px-7 py-3.5 text-sm font-semibold text-foreground transition-transform hover:-translate-y-0.5"
          >
            <PhoneCall className="h-4 w-4 text-primary" aria-hidden="true" />
            {ui.nav.requestCall}
          </button>
        </div>
      </section>
    </div>
  );
}
