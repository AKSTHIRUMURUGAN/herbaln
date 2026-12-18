"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Heart, MessageCircle, PhoneCall, ShoppingBag } from "lucide-react";
import { getLocalizedCatalog } from "@/lib/data.ta";
import { getUiCopy } from "@/lib/i18n";
import { useLanguage } from "@/components/LanguageProvider";
import { useCallbackModal } from "@/components/SmoothScrollProvider";
import { formatINR, useShop } from "@/components/ShopProvider";
import { ProductHoverImage } from "@/components/ProductHoverImage";
import { cn } from "@/lib/utils";

const HERO_BANNERS = [
  {
    desktop: "/assets/MAIN_BANNER_1.png",
    mobile: "/assets/MOBILE_BANNER_1.png",
    alt: "Natural Slim Care For You — Talk to your product expert now, Free Delivery",
  },
  {
    desktop: "/assets/MAIN_BANNER_2.png",
    mobile: "/assets/MOBILE_BANNER_2.png",
    alt: "Thoughtfully formulated with carefully selected natural ingredients — Talk to your product expert now",
  },
];

export default function ProductsPage() {
  const { openCallback } = useCallbackModal();
  const { lang } = useLanguage();
  const isTa = lang === "ta";
  const ui = getUiCopy(lang);
  const catalog = getLocalizedCatalog(lang);
  const { addToCart, buyNow, toggleWishlist, isWishlisted } = useShop();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [addedSlug, setAddedSlug] = useState<string | null>(null);
  const [bannerIdx, setBannerIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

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
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = window.setInterval(() => {
      setBannerIdx((prev) => (prev + 1) % HERO_BANNERS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion]);

  const activeBanner = HERO_BANNERS[bannerIdx];

  return (
    <div className="bg-background pb-14 sm:pb-20">
      {/* Products Hero Banner Carousel (Desktop: MAIN_BANNER_1/2, Mobile: MOBILE_BANNER_1/2) */}
      <section
        aria-label="Featured Herbal N banners"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative w-full border-b border-border bg-[#F2E07B]/35"
      >
        <div className="relative mx-auto max-w-7xl overflow-hidden">
          <button
            type="button"
            onClick={() => openCallback()}
            aria-label={activeBanner.alt}
            className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring"
          >
            {/* Desktop Landscape Banner */}
            <div className="hidden md:block">
              <Image
                src={activeBanner.desktop}
                alt={activeBanner.alt}
                width={1920}
                height={600}
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="w-full h-auto object-cover"
                priority
              />
            </div>

            {/* Mobile Portrait Banner */}
            <div className="md:hidden">
              <Image
                src={activeBanner.mobile}
                alt={activeBanner.alt}
                width={800}
                height={1000}
                sizes="100vw"
                className="w-full h-auto object-cover"
                priority
              />
            </div>
          </button>

          {/* Previous / Next Controls */}
          <button
            type="button"
            onClick={() =>
              setBannerIdx((prev) => (prev - 1 + HERO_BANNERS.length) % HERO_BANNERS.length)
            }
            aria-label="Previous banner"
            className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border/80 bg-background/85 text-foreground shadow-sm backdrop-blur-xs transition-colors hover:bg-background"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setBannerIdx((prev) => (prev + 1) % HERO_BANNERS.length)}
            aria-label="Next banner"
            className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border/80 bg-background/85 text-foreground shadow-sm backdrop-blur-xs transition-colors hover:bg-background"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>

          {/* Slide Dots */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 rounded-full border border-border/80 bg-background/85 px-3 py-1.5 backdrop-blur-xs">
            {HERO_BANNERS.map((banner, idx) => (
              <button
                key={banner.desktop}
                type="button"
                onClick={() => setBannerIdx(idx)}
                aria-label={`Show banner ${idx + 1}`}
                aria-current={bannerIdx === idx ? "true" : undefined}
                className={cn(
                  "h-1.5 rounded-full transition-[width,background-color]",
                  bannerIdx === idx
                    ? "w-5 bg-primary"
                    : "w-1.5 bg-muted-foreground/45 hover:bg-muted-foreground"
                )}
              />
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 pt-10 sm:pt-14 lg:px-12 space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
              {ui.productsPage.eyebrow}
            </p>
            <h1 className="font-serif text-3xl tracking-[-0.02em] text-foreground sm:text-4xl">
              {ui.productsPage.title}
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              {ui.productsPage.sub}
            </p>
          </div>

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
                className="group flex flex-col justify-between rounded-2xl border border-border bg-surface-elevated p-4 sm:p-5 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md focus-within:ring-2 focus-within:ring-ring"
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
                    <span className="font-mono text-xs text-muted-foreground tabular-nums">
                      {product.netQuantity} · {ui.productsPage.packOf1}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h2 className="font-serif text-xl sm:text-2xl font-medium text-foreground">
                      <Link
                        href={`/products/${product.slug}`}
                        className="hover:text-primary focus-visible:underline"
                      >
                        {product.name}
                      </Link>
                    </h2>
                    <p className="text-xs font-medium text-accent-text">{product.subtitle}</p>
                    <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground pt-0.5">
                      {product.shortDescription}
                    </p>
                  </div>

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
                      {ui.productsPage.exploreProduct}
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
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
    </div>
  );
}
