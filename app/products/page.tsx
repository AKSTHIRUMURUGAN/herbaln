"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, PhoneCall } from "lucide-react";
import { PRODUCTS } from "@/lib/data";
import { useCallbackModal } from "@/components/SmoothScrollProvider";
import { ProductHoverImage } from "@/components/ProductHoverImage";

export default function ProductsPage() {
  const router = useRouter();
  const { openCallback } = useCallbackModal();

  return (
    <div className="bg-background py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-6 lg:px-12 space-y-8">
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
              onClick={() => router.push(`/products/${product.slug}`)}
              className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-border bg-surface-elevated p-4 sm:p-5 transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md"
            >
              <div className="space-y-3.5">
                {product.posterImage && (
                  <ProductHoverImage
                    primarySrc={product.posterImage}
                    secondarySrc={product.secondaryImage}
                    alt={`${product.name} (${product.netQuantity})`}
                    direction={product.slug === "naturalslimcare" ? "ltr" : "rtl"}
                    className="aspect-[16/10]"
                  />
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
                      onClick={(e) => e.stopPropagation()}
                      className="hover:text-primary focus-visible:outline-none"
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
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:underline underline-offset-4">
                  Explore Product
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    openCallback(product.name);
                  }}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-muted"
                >
                  <PhoneCall className="h-3.5 w-3.5 text-primary" />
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
