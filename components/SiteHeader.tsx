"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Heart, Menu, PhoneCall, ShoppingBag, X } from "lucide-react";
import { useCallbackModal } from "./SmoothScrollProvider";
import { useLanguage } from "./LanguageProvider";
import { useShop } from "./ShopProvider";
import { getUiCopy } from "@/lib/i18n";
import { cn } from "@/lib/utils";

function LanguageToggle({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={cn(
        "inline-flex items-center rounded-full border border-border bg-surface p-0.5",
        compact ? "text-[11px]" : "text-xs"
      )}
    >
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={cn(
          "rounded-full px-2.5 py-1 font-semibold transition-colors",
          lang === "en"
            ? "bg-primary text-primary-foreground shadow-2xs"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang("ta")}
        aria-pressed={lang === "ta"}
        className={cn(
          "rounded-full px-2.5 py-1 font-semibold transition-colors",
          lang === "ta"
            ? "bg-primary text-primary-foreground shadow-2xs"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        தமிழ்
      </button>
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const { openCallback } = useCallbackModal();
  const { lang } = useLanguage();
  const { cartCount, wishlistCount, setCartOpen, setWishlistOpen } = useShop();
  const ui = getUiCopy(lang);
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  const navLinks = [
    { href: "/products", label: ui.nav.products },
    { href: "/real-proof", label: ui.nav.realProof },
    { href: "/about", label: ui.nav.about },
    { href: "/lab-reports", label: ui.nav.labReports },
    { href: "/contact", label: ui.nav.contact },
  ];

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 lg:px-12">
        <Link
          href="/"
          aria-label="Herbal N Home"
          className="flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring rounded-sm"
        >
          <Image
            src="/assets/herbaln-logo.png"
            alt="Herbal N"
            width={160}
            height={56}
            className="h-12 w-auto object-contain sm:h-14"
            priority
          />
        </Link>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => {
            const active = pathname === link.href || pathname.startsWith(link.href + "/");
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring rounded-sm",
                  active
                    ? "text-primary underline underline-offset-8 decoration-accent"
                    : "text-muted-foreground"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <LanguageToggle />
          <button
            type="button"
            onClick={() => setWishlistOpen(true)}
            aria-label={lang === "ta" ? "விருப்பப் பட்டியல்" : "Open wishlist"}
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-foreground hover:border-primary/40 hover:text-primary transition-colors"
          >
            <Heart className={cn("h-4 w-4", wishlistCount > 0 && "fill-rose-500 text-rose-500")} />
            {wishlistCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white tabular-nums">
                {wishlistCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={lang === "ta" ? "ஆர்டர் கூடை" : "Open order bag"}
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-foreground hover:border-primary/40 hover:text-primary transition-colors"
          >
            <ShoppingBag className="h-4 w-4" />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground tabular-nums">
                {cartCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => openCallback()}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
            {ui.nav.requestCall}
          </button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageToggle compact />
          <button
            type="button"
            onClick={() => setWishlistOpen(true)}
            aria-label={lang === "ta" ? "விருப்பப் பட்டியல்" : "Open wishlist"}
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-foreground"
          >
            <Heart className={cn("h-4 w-4", wishlistCount > 0 && "fill-rose-500 text-rose-500")} />
            {wishlistCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[9px] font-bold text-white tabular-nums">
                {wishlistCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={lang === "ta" ? "ஆர்டர் கூடை" : "Open order bag"}
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-foreground"
          >
            <ShoppingBag className="h-4 w-4" />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[9px] font-bold text-primary-foreground tabular-nums">
                {cartCount}
              </span>
            )}
          </button>
          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex items-center justify-center rounded-lg p-2 text-foreground hover:bg-surface focus-visible:outline-2 focus-visible:outline-ring"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-border bg-background overscroll-contain md:hidden"
          >
            <div className="flex flex-col space-y-2 px-6 py-6">
              {navLinks.map((link) => {
                const active = pathname === link.href || pathname.startsWith(link.href + "/");
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-lg px-3 py-2.5 text-base font-medium transition-colors",
                      active
                        ? "bg-secondary text-primary font-semibold"
                        : "text-foreground hover:bg-surface"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="pt-3 border-t border-border">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openCallback();
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
                >
                  <PhoneCall className="h-4 w-4" aria-hidden="true" />
                  {ui.nav.requestCall}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
