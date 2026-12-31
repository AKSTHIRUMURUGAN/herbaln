"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { BRAND, PRODUCTS } from "@/lib/data";
import { useLanguage } from "./LanguageProvider";
import { getUiCopy } from "@/lib/i18n";

const VALID_PRODUCT_SLUGS = new Set(PRODUCTS.map((p) => p.slug));
const PROOF_FROM_KEY = "herbaln-proof-from";

export function WhatsAppFloat() {
  const { lang } = useLanguage();
  const ui = getUiCopy(lang);
  const pathname = usePathname();
  const href = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(ui.whatsapp.prefill)}`;

  const productMatch = pathname?.match(/^\/products\/([^/?#]+)$/);
  const activeSlug =
    productMatch && VALID_PRODUCT_SLUGS.has(productMatch[1]) ? productMatch[1] : null;

  const handleProofClick = () => {
    if (!activeSlug) return;
    try {
      window.sessionStorage.setItem(PROOF_FROM_KEY, activeSlug);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6 sm:flex-row sm:items-center sm:gap-3">
      {activeSlug && (
        <Link
          href={`/real-proof?from=${encodeURIComponent(activeSlug)}`}
          onClick={handleProofClick}
          aria-label="Proof · Buy with Confidence"
          className="group relative inline-flex h-13 w-13 flex-col items-center justify-center gap-0.5 rounded-full border border-white/25 bg-primary text-primary-foreground ring-2 ring-primary/25 ring-offset-2 ring-offset-background shadow-[0_10px_24px_-6px_rgba(17,26,20,0.45)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-6px_rgba(17,26,20,0.55)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:h-auto sm:w-auto sm:flex-row sm:gap-2 sm:px-5 sm:py-3 sm:ring-0 sm:ring-offset-0 sm:border-primary/40"
        >
          {/* Subtle top-right amber dot indicator */}
          <span
            aria-hidden="true"
            className="absolute right-0 top-0 h-2.5 w-2.5 rounded-full bg-accent ring-2 ring-background sm:-right-0.5 sm:-top-0.5"
          />
          <ShieldCheck className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          <span className="text-[8.5px] font-bold uppercase tracking-[0.06em] leading-none sm:hidden">
            Proof
          </span>
          <span className="hidden sm:inline whitespace-nowrap text-xs font-semibold">
            Proof · Buy with Confidence
          </span>
        </Link>
      )}

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ui.whatsapp.ariaLabel}
        className="inline-flex h-13 w-13 shrink-0 items-center justify-center rounded-full bg-surface-elevated p-2 shadow-[0_12px_30px_-8px_rgba(17,26,20,0.28)] border border-border transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:scale-105 hover:shadow-xl active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:h-14 sm:w-14"
      >
        <Image
          src="/assets/nsc/whatsapp-icon.png"
          alt="WhatsApp"
          width={40}
          height={40}
          className="h-9 w-9 sm:h-10 sm:w-10 rounded-full object-contain"
        />
      </a>
    </div>
  );
}
