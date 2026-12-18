"use client";

import React, { useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Heart, ShoppingBag, Trash2, X } from "lucide-react";
import { getLocalizedCatalog } from "@/lib/data.ta";
import { useLanguage } from "./LanguageProvider";
import { formatINR, useShop } from "./ShopProvider";

export function WishlistDrawer() {
  const { lang } = useLanguage();
  const catalog = getLocalizedCatalog(lang);
  const isTa = lang === "ta";
  const {
    wishlist,
    wishlistOpen,
    setWishlistOpen,
    toggleWishlist,
    addToCart,
    setCartOpen,
  } = useShop();

  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const items = useMemo(
    () =>
      wishlist
        .map((slug) => catalog.products.find((p) => p.slug === slug))
        .filter((p): p is (typeof catalog.products)[number] => Boolean(p)),
    [wishlist, catalog.products]
  );

  useEffect(() => {
    if (!wishlistOpen) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setWishlistOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [wishlistOpen, setWishlistOpen]);

  return (
    <AnimatePresence>
      {wishlistOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex justify-end overflow-hidden overscroll-contain bg-foreground/50"
          onClick={(e) => {
            if (e.target === e.currentTarget) setWishlistOpen(false);
          }}
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onAnimationComplete={() => {
              if (wishlistOpen) closeBtnRef.current?.focus({ preventScroll: true });
            }}
            role="dialog"
            aria-modal="true"
            aria-label={isTa ? "விருப்பப் பட்டியல்" : "Saved Wishlist"}
            data-lenis-prevent
            className="relative flex h-dvh w-full max-w-md flex-col bg-surface-elevated shadow-2xl border-l border-border/70 transform-gpu"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border/60 px-6 py-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-rose-50 text-rose-600">
                  <Heart className="h-4 w-4 fill-current" />
                </span>
                <div>
                  <h2 className="font-serif text-xl text-foreground">
                    {isTa ? "விருப்பப் பட்டியல்" : "Saved Wishlist"}
                  </h2>
                  <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-muted-foreground">
                    {items.length} {isTa ? "தயாரிப்புகள்" : items.length === 1 ? "item" : "items"}
                  </p>
                </div>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setWishlistOpen(false)}
                aria-label={isTa ? "விருப்பப் பட்டியலை மூடு" : "Close wishlist"}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-5 sm:px-6 py-5 space-y-3.5">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-14 text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-muted text-muted-foreground mb-4">
                    <Heart className="h-7 w-7" />
                  </span>
                  <h3 className="font-serif text-xl text-foreground">
                    {isTa ? "விருப்பப் பட்டியல் காலியாக உள்ளது" : "No saved products yet"}
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-muted-foreground">
                    {isTa
                      ? "உங்களுக்குப் பிடித்த தயாரிப்புகளில் உள்ள இதயம் (♡) சின்னத்தைத் தட்டி சேமிக்கவும்."
                      : "Tap the heart icon on any Herbal N product to save it here for later."}
                  </p>
                  <Link
                    href="/products"
                    onClick={() => setWishlistOpen(false)}
                    className="mt-6 inline-flex items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
                  >
                    {isTa ? "தயாரிப்புகளைப் பார்க்க" : "Explore Formulations"}
                  </Link>
                </div>
              ) : (
                items.map((product) => (
                  <div
                    key={product.slug}
                    className="flex gap-3.5 rounded-2xl border border-border/70 bg-background/70 p-3.5"
                  >
                    <Link
                      href={`/products/${product.slug}`}
                      onClick={() => setWishlistOpen(false)}
                      className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-white border border-border/50 flex items-center justify-center p-1.5"
                    >
                      <img
                        src={product.transparentImage}
                        alt={product.name}
                        className="h-full w-full object-contain"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <Link
                            href={`/products/${product.slug}`}
                            onClick={() => setWishlistOpen(false)}
                            className="font-serif text-base text-foreground hover:text-primary transition-colors line-clamp-1"
                          >
                            {product.name}
                          </Link>
                          <p className="text-xs text-muted-foreground">
                            {product.netQuantity} · {product.category}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(product.slug)}
                          aria-label={isTa ? "நீக்கு" : `Remove ${product.name}`}
                          className="p-1 text-muted-foreground hover:text-destructive transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        <div className="flex items-baseline gap-2">
                          <span className="text-sm font-bold text-foreground tabular-nums">
                            {formatINR(product.price)}
                          </span>
                          {product.mrp > product.price && (
                            <span className="text-xs text-muted-foreground line-through tabular-nums">
                              {formatINR(product.mrp)}
                            </span>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            addToCart(product.slug, 1);
                            setWishlistOpen(false);
                            setCartOpen(true);
                          }}
                          className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
                        >
                          <ShoppingBag className="h-3.5 w-3.5" />
                          <span>{isTa ? "கூடையில் சேர்" : "Move to Bag"}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
