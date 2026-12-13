"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { BRAND } from "@/lib/data";
import { useCallbackModal } from "./SmoothScrollProvider";

export function SiteFooter() {
  const { openCallback } = useCallbackModal();

  return (
    <footer className="border-t border-border bg-surface text-foreground">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <Image
                src="/001_Blue_Background_Minimalist_Business_Logo_7_100x@2x.png"
                alt="Herbal N logo"
                width={40}
                height={40}
                className="h-9 w-9 rounded-lg object-contain bg-surface-elevated p-0.5 border border-border/60"
              />
              <span className="font-serif text-xl font-medium tracking-tight">Herbal N</span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              {BRAND.tagline}
            </p>
            <p className="max-w-sm text-xs leading-relaxed text-muted-foreground">
              A callback request is an enquiry, not an order. All orders are confirmed only after a
              direct product explanation call and dispatched strictly via Cash on Delivery (COD).
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => openCallback()}
                className="rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                Talk to Our Team
              </button>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/products" className="hover:text-primary transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  href="/products/naturalslimcare"
                  className="hover:text-primary transition-colors"
                >
                  Natural Slim Care
                </Link>
              </li>
              <li>
                <Link
                  href="/products/ortho-pain-relief-oil"
                  className="hover:text-primary transition-colors"
                >
                  Ortho Pain Relief Oil
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-primary transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="/lab-reports" className="hover:text-primary transition-colors">
                  Quality &amp; Lab Reports
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              Policies
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/policies/shipping" className="hover:text-primary transition-colors">
                  Shipping &amp; COD
                </Link>
              </li>
              <li>
                <Link href="/policies/refund" className="hover:text-primary transition-colors">
                  Return &amp; Refund
                </Link>
              </li>
              <li>
                <Link href="/policies/privacy" className="hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/policies/terms" className="hover:text-primary transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              Customer Support
            </h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>
                <a href={`tel:${BRAND.phone}`} className="text-foreground hover:text-primary">
                  {BRAND.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${BRAND.email}`} className="hover:text-primary">
                  {BRAND.email}
                </a>
              </p>
              <p className="text-xs leading-relaxed">{BRAND.hours}</p>
              <p className="text-xs leading-relaxed pt-1">{BRAND.address}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {BRAND.legalEntity}. All rights reserved.</p>
          <p>Traditional wellness products · No instant-outcome or medical-cure claims.</p>
        </div>
      </div>
    </footer>
  );
}
