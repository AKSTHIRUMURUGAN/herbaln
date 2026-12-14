"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, PhoneCall } from "lucide-react";
import { PRODUCTS } from "@/lib/data";
import { useCallbackModal } from "@/components/SmoothScrollProvider";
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
  const [bannerIdx, setBannerIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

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
        <div className="max-w-2xl space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
            Product Catalogue
          </p>
          <h1 className="font-serif text-3xl tracking-[-0.02em] text-foreground sm:text-4xl">
            Understand what goes into every formulation.
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
            Click any product to explore declared ingredients and usage directions, or request a
            call before deciding on a Cash on Delivery order.
          </p>
        </div>

        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
          {PRODUCTS.map((product) => (
            <article
              key={product.slug}
              className="group flex flex-col justify-between rounded-2xl border border-border bg-surface-elevated p-4 sm:p-5 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md focus-within:ring-2 focus-within:ring-ring"
            >
              <div className="space-y-3.5">
                {product.posterImage && (
                  <Link
                    href={`/products/${product.slug}`}
                    className="block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    aria-label={`Explore ${product.name}`}
                  >
                    <ProductHoverImage
                      primarySrc={product.posterImage}
                      secondarySrc={product.secondaryImage}
                      alt={`${product.name} (${product.netQuantity})`}
                      direction={product.slug === "naturalslimcare" ? "ltr" : "rtl"}
                      className="aspect-[16/10]"
                    />
                  </Link>
                )}

                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-semibold text-secondary-foreground">
                    {product.form}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    {product.netQuantity} · Pack of 1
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
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-border/70 pt-3.5">
                <Link
                  href={`/products/${product.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline underline-offset-4"
                >
                  Explore Product
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>

                <button
                  type="button"
                  onClick={() => openCallback(product.name)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-muted"
                >
                  <PhoneCall className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  Request a Call
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
