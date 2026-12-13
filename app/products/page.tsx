"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, PhoneCall } from "lucide-react";
import { PRODUCTS } from "@/lib/data";
import { useCallbackModal } from "@/components/SmoothScrollProvider";

export default function ProductsPage() {
  const { openCallback } = useCallbackModal();

  return (
    <div className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-14">
        <div className="max-w-2xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
            Product Catalogue
          </p>
          <h1 className="font-serif text-4xl tracking-[-0.02em] text-foreground sm:text-5xl">
            Understand what goes into every formulation.
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground">
            Herbal N does not use instant checkout. Explore each product&apos;s declared
            ingredients, usage directions, and precautions—then request a call with our team before
            deciding on a Cash on Delivery order.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {PRODUCTS.map((product) => (
            <article
              key={product.slug}
              className="group flex flex-col justify-between rounded-2xl border border-border bg-surface-elevated p-6 sm:p-8"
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
                  <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    {product.netQuantity} · Pack of 1
                  </span>
                </div>

                <div className="space-y-2">
                  <h2 className="font-serif text-2xl sm:text-3xl font-medium text-foreground">
                    {product.name}
                  </h2>
                  <p className="text-sm font-medium text-accent-text">{product.subtitle}</p>
                  <p className="text-base leading-relaxed text-muted-foreground pt-1">
                    {product.shortDescription}
                  </p>
                </div>

                <div className="border-t border-border pt-4 space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                    Key Facts
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {product.whatItIs.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={`/products/${product.slug}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                >
                  View Ingredients &amp; Details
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
    </div>
  );
}
