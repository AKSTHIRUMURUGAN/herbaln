"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { BRAND } from "@/lib/data";
import { getLocalizedCatalog } from "@/lib/data.ta";
import { getUiCopy } from "@/lib/i18n";
import { useLanguage } from "./LanguageProvider";
import { useCallbackModal } from "./SmoothScrollProvider";

export function SiteFooter() {
  const { openCallback } = useCallbackModal();
  const { lang } = useLanguage();
  const ui = getUiCopy(lang);
  const catalog = getLocalizedCatalog(lang);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    setIsMobile(window.matchMedia("(max-width: 767px)").matches);
  }, []);

  const videoSrc = isMobile ? "/clean_oil_potrait.webm" : "/clean_oil_landscape.webm";
  const fallbackImg = isMobile
    ? "/assets/oil-portrait-last-frame.jpg"
    : "/assets/oil-landscape-last-frame.jpg";

  return (
    <footer className="relative overflow-hidden border-t border-border bg-[#111A14] text-white">
      {/* Background Oil Video */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        {reducedMotion ? (
          <Image
            src={fallbackImg}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        ) : (
          <video
            key={videoSrc}
            src={videoSrc}
            poster={fallbackImg}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className="h-full w-full object-cover object-center"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#111A14]/75 via-[#111A14]/82 to-[#111A14]/92" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-12 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5 space-y-4">
            <div>
              <Image
                src="/assets/herbaln-logo.png"
                alt="Herbal N"
                width={150}
                height={52}
                className="h-11 w-auto object-contain brightness-0 invert"
              />
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-white/85">
              {catalog.brandTagline}
            </p>
            <p className="max-w-sm text-xs leading-relaxed text-white/70">
              {ui.footer.codNotice}
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => openCallback()}
                className="w-full sm:w-auto rounded-full bg-white px-6 py-3 text-xs font-semibold text-primary transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {ui.footer.talkToTeam}
              </button>
            </div>
          </div>

          {/* Side-by-side 2 columns on mobile, individual columns on desktop */}
          <div className="grid grid-cols-2 gap-8 md:col-span-4">
            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-white/75">
                {ui.footer.explore}
              </h3>
              <ul className="space-y-1 text-sm text-white/85">
                <li>
                  <Link href="/products" className="inline-block py-1 hover:text-white transition-colors">
                    {ui.footer.allProducts}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products/naturalslimcare"
                    className="inline-block py-1 hover:text-white transition-colors"
                  >
                    Natural Slim Care
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products/ortho-pain-relief-oil"
                    className="inline-block py-1 hover:text-white transition-colors"
                  >
                    Ortho Pain Relief Oil
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="inline-block py-1 hover:text-white transition-colors">
                    {ui.nav.about}
                  </Link>
                </li>
                <li>
                  <Link href="/lab-reports" className="inline-block py-1 hover:text-white transition-colors">
                    {ui.nav.labReports}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-white/75">
                {ui.footer.policies}
              </h3>
              <ul className="space-y-1 text-sm text-white/85">
                <li>
                  <Link href="/policies/shipping" className="inline-block py-1 hover:text-white transition-colors">
                    {ui.footer.shippingCod}
                  </Link>
                </li>
                <li>
                  <Link href="/policies/refund" className="inline-block py-1 hover:text-white transition-colors">
                    {ui.footer.returnRefund}
                  </Link>
                </li>
                <li>
                  <Link href="/policies/privacy" className="inline-block py-1 hover:text-white transition-colors">
                    {ui.footer.privacyPolicy}
                  </Link>
                </li>
                <li>
                  <Link href="/policies/terms" className="inline-block py-1 hover:text-white transition-colors">
                    {ui.footer.termsOfService}
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-white/75">
              {ui.footer.support}
            </h3>
            <div className="space-y-2 text-sm text-white/80">
              <p>
                <a
                  href={`tel:${BRAND.phone.replace(/\s+/g, "")}`}
                  className="inline-block py-0.5 text-white hover:underline"
                >
                  {BRAND.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${BRAND.email}`} className="hover:text-white break-all">
                  {BRAND.email}
                </a>
              </p>
              <p className="text-xs leading-relaxed">{catalog.brandHours}</p>
              <p className="text-xs leading-relaxed pt-1">{BRAND.address}</p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/15 pt-6 text-xs text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {BRAND.legalEntity}. {ui.footer.rights}
          </p>
          <p>{ui.footer.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
