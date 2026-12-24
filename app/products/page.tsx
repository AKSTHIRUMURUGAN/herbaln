"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, MessageCircle, PhoneCall, ShoppingBag, Volume2, VolumeX } from "lucide-react";
import { getLocalizedCatalog } from "@/lib/data.ta";
import { getUiCopy } from "@/lib/i18n";
import { useLanguage } from "@/components/LanguageProvider";
import { useCallbackModal } from "@/components/SmoothScrollProvider";
import { formatINR, useShop } from "@/components/ShopProvider";
import { ProductHoverImage } from "@/components/ProductHoverImage";
import { cn } from "@/lib/utils";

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
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [bannerMuted, setBannerMuted] = useState(true);
  const bannerVideoRef = useRef<HTMLVideoElement>(null);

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
    setIsMobile(window.matchMedia("(max-width: 767px)").matches);
  }, []);

  const videoBanners = useMemo(
    () =>
      catalog.products.map((p) => ({
        slug: p.slug,
        name: p.name,
        subtitle: p.subtitle,
        offerBadge: p.offerBadge,
        videoSrc: isMobile
          ? p.heroVideoMobile ?? p.heroVideoDesktop ?? "/video_open.webm"
          : p.heroVideoDesktop ?? p.heroVideoMobile ?? "/video_open.webm",
        posterSrc: isMobile
          ? p.heroVideoFirstFrameMobile ?? p.heroVideoFirstFrameDesktop ?? p.posterImage ?? "/assets/opening-first-frame.jpg"
          : p.heroVideoFirstFrameDesktop ?? p.posterImage ?? "/assets/opening-first-frame.jpg",
      })),
    [catalog.products, isMobile]
  );

  const activeVideoBanner = videoBanners[bannerIdx] ?? videoBanners[0];

  const toggleBannerAudio = () => {
    const nextMuted = !bannerMuted;
    setBannerMuted(nextMuted);
    if (bannerVideoRef.current) {
      bannerVideoRef.current.muted = nextMuted;
      if (!nextMuted) {
        bannerVideoRef.current.volume = 1;
        bannerVideoRef.current.play().catch(() => {});
      }
    }
  };

  return (
    <div className="bg-background pb-14 sm:pb-20">
      {/* Dual-Product Launch Video Hero Banner */}
      <section
        aria-label="Featured Herbal N product videos"
        className="relative w-full overflow-hidden border-b border-border bg-[#111A14] min-h-[380px] sm:min-h-[460px] lg:min-h-[520px] flex items-end"
      >
        {/* Background Video */}
        <div className="absolute inset-0 z-0">
          {reducedMotion ? (
            <Image
              src={activeVideoBanner.posterSrc}
              alt={activeVideoBanner.name}
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />
          ) : (
            <video
              key={`${activeVideoBanner.slug}-${activeVideoBanner.videoSrc}`}
              ref={bannerVideoRef}
              src={activeVideoBanner.videoSrc}
              poster={activeVideoBanner.posterSrc}
              autoPlay
              muted={bannerMuted}
              playsInline
              preload="auto"
              onEnded={() => setBannerIdx((prev) => (prev + 1) % videoBanners.length)}
              className="h-full w-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#111A14]/88 via-[#111A14]/45 to-[#111A14]/20" />
        </div>

        {/* Audio Toggle */}
        {!reducedMotion && (
          <button
            type="button"
            onClick={toggleBannerAudio}
            aria-pressed={!bannerMuted}
            aria-label={bannerMuted ? "Play video audio" : "Mute video audio"}
            className="absolute right-4 top-4 sm:right-8 sm:top-6 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#111A14]/65 backdrop-blur-md px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#111A14]/90 transition-colors"
          >
            {bannerMuted ? (
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            )}
            <span>
              {bannerMuted
                ? isTa
                  ? "ஒலி இயக்கு"
                  : "Sound On"
                : isTa
                ? "ஒலி நிறுத்து"
                : "Mute"}
            </span>
          </button>
        )}

        {/* Foreground Banner Copy & 2-Product Switcher */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-8 sm:py-12 lg:px-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2.5 max-w-xl text-white">
            {activeVideoBanner.offerBadge && (
              <span className="inline-flex rounded-full bg-white/15 backdrop-blur-xs border border-white/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                {activeVideoBanner.offerBadge}
              </span>
            )}
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight">
              {activeVideoBanner.name}
            </h2>
            <p className="text-sm sm:text-base text-white/85">{activeVideoBanner.subtitle}</p>
            <div className="pt-1 flex flex-wrap gap-3">
              <Link
                href={`/products/${activeVideoBanner.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-primary shadow-sm hover:bg-white/95 transition-colors"
              >
                {ui.productsPage.exploreProduct}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div
            role="tablist"
            aria-label={isTa ? "தயாரிப்பு வீடியோ தேர்வு" : "Switch product video"}
            className="flex flex-wrap gap-2"
          >
            {videoBanners.map((item, idx) => (
              <button
                key={item.slug}
                type="button"
                role="tab"
                aria-selected={bannerIdx === idx}
                onClick={() => setBannerIdx(idx)}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-semibold transition-all backdrop-blur-xs border",
                  bannerIdx === idx
                    ? "bg-white text-primary border-white shadow-sm"
                    : "bg-[#111A14]/55 text-white/85 border-white/25 hover:bg-[#111A14]/80"
                )}
              >
                {item.name}
              </button>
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
