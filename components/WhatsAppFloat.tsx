"use client";

import React from "react";
import Image from "next/image";
import { BRAND } from "@/lib/data";
import { useLanguage } from "./LanguageProvider";
import { getUiCopy } from "@/lib/i18n";

export function WhatsAppFloat() {
  const { lang } = useLanguage();
  const ui = getUiCopy(lang);
  const href = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(ui.whatsapp.prefill)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ui.whatsapp.ariaLabel}
      className="fixed bottom-5 right-5 z-40 inline-flex h-13 w-13 items-center justify-center rounded-full bg-surface-elevated p-2 shadow-[0_12px_30px_-8px_rgba(17,26,20,0.28)] border border-border transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:scale-105 hover:shadow-xl active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:bottom-6 sm:right-6 sm:h-14 sm:w-14"
    >
      <Image
        src="/assets/nsc/whatsapp-icon.png"
        alt="WhatsApp"
        width={40}
        height={40}
        className="h-9 w-9 sm:h-10 sm:w-10 rounded-full object-contain"
      />
    </a>
  );
}
