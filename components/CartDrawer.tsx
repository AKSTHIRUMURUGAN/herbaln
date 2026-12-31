"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  MessageCircle,
  Minus,
  PhoneCall,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { getLocalizedCatalog } from "@/lib/data.ta";
import { useLanguage } from "./LanguageProvider";
import { buildWhatsAppOrderUrl, formatINR, useShop } from "./ShopProvider";
import { CallbackModal } from "./CallbackModal";

export function CartDrawer() {
  const { lang } = useLanguage();
  const catalog = getLocalizedCatalog(lang);
  const isTa = lang === "ta";
  const {
    cart,
    cartOpen,
    setCartOpen,
    updateQty,
    removeFromCart,
    clearCart,
  } = useShop();

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [customerCity, setCustomerCity] = useState("");
  const [callbackOpen, setCallbackOpen] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const items = useMemo(() => {
    return cart
      .map((entry) => {
        const product = catalog.products.find((p) => p.slug === entry.slug);
        if (!product) return null;
        return { product, qty: entry.qty };
      })
      .filter((x): x is { product: (typeof catalog.products)[number]; qty: number } => x !== null);
  }, [cart, catalog.products]);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.product.price * item.qty, 0),
    [items]
  );

  const totalSavings = useMemo(
    () =>
      items.reduce(
        (sum, item) => sum + Math.max(0, item.product.mrp - item.product.price) * item.qty,
        0
      ),
    [items]
  );

  const whatsappOrderUrl = useMemo(
    () =>
      buildWhatsAppOrderUrl(items, {
        name: customerName,
        phone: customerPhone,
        email: customerEmail,
        address: customerAddress,
        city: customerCity,
      }),
    [items, customerName, customerPhone, customerEmail, customerAddress, customerCity]
  );

  useEffect(() => {
    if (!cartOpen) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCartOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [cartOpen, setCartOpen]);

  return (
    <>
      <AnimatePresence>
        {cartOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex justify-end overflow-hidden overscroll-contain bg-foreground/50"
            onClick={(e) => {
              if (e.target === e.currentTarget) setCartOpen(false);
            }}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              onAnimationComplete={() => {
                if (cartOpen) closeBtnRef.current?.focus({ preventScroll: true });
              }}
              role="dialog"
              aria-modal="true"
              aria-label={isTa ? "உங்கள் ஆர்டர் கூடை" : "Your Order Bag"}
              data-lenis-prevent
              className="relative flex h-dvh w-full max-w-md flex-col bg-surface-elevated shadow-2xl border-l border-border/70 transform-gpu"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-border/60 px-6 py-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <ShoppingBag className="h-4 w-4" />
                  </span>
                  <div>
                    <h2 className="font-serif text-xl text-foreground">
                      {isTa ? "உங்கள் ஆர்டர் கூடை" : "Your Order Bag"}
                    </h2>
                    <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-muted-foreground">
                      {isTa
                        ? "WhatsApp வழியாக நேரடி உறுதிப்படுத்தல்"
                        : "Direct WhatsApp Catalogue Order"}
                    </p>
                  </div>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setCartOpen(false)}
                  aria-label={isTa ? "கூடையை மூடு" : "Close bag"}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Free Shipping Banner */}
              <div className="flex items-center justify-center gap-2 bg-primary/8 px-4 py-2 text-xs font-medium text-primary border-b border-primary/10">
                <Truck className="h-3.5 w-3.5 shrink-0" />
                <span>
                  {isTa
                    ? "இலவச டெலிவரி · Cash on Delivery (COD) வசதி உள்ளது"
                    : "Free Shipping on All Orders · Cash on Delivery (COD)"}
                </span>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto overscroll-contain px-5 sm:px-6 py-5 space-y-5">
                {items.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-14 text-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-muted text-muted-foreground mb-4">
                      <ShoppingBag className="h-7 w-7" />
                    </span>
                    <h3 className="font-serif text-xl text-foreground">
                      {isTa ? "உங்கள் கூடை காலியாக உள்ளது" : "Your bag is empty"}
                    </h3>
                    <p className="mt-2 max-w-xs text-sm text-muted-foreground">
                      {isTa
                        ? "எங்கள் பாரம்பரிய மூலிகைத் தயாரிப்புகளைச் சேர்த்து WhatsApp மூலம் எளிதாக ஆர்டர் செய்யுங்கள்."
                        : "Add Herbal N formulations to send an instant itemized order on WhatsApp."}
                    </p>
                    <Link
                      href="/products"
                      onClick={() => setCartOpen(false)}
                      className="mt-6 inline-flex items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
                    >
                      {isTa ? "தயாரிப்புகளைப் பார்க்க" : "Browse Products"}
                    </Link>
                  </div>
                ) : (
                  <>
                    {/* Itemized Cart List */}
                    <div className="space-y-3">
                      {items.map(({ product, qty }) => (
                        <div
                          key={product.slug}
                          className="flex gap-3.5 rounded-2xl border border-border/70 bg-background/70 p-3.5"
                        >
                          <Link
                            href={`/products/${product.slug}`}
                            onClick={() => setCartOpen(false)}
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
                                  onClick={() => setCartOpen(false)}
                                  className="font-serif text-base text-foreground hover:text-primary transition-colors line-clamp-1"
                                >
                                  {product.name}
                                </Link>
                                <p className="text-xs text-muted-foreground">
                                  {product.netQuantity} · {product.form}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeFromCart(product.slug)}
                                aria-label={isTa ? "நீக்கு" : `Remove ${product.name}`}
                                className="p-1 text-muted-foreground hover:text-destructive transition-colors"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>

                            <div className="mt-2.5 flex items-center justify-between">
                              <div className="inline-flex items-center rounded-full border border-border bg-surface-elevated">
                                <button
                                  type="button"
                                  onClick={() => updateQty(product.slug, qty - 1)}
                                  aria-label={isTa ? "அளவைக் குறை" : "Decrease quantity"}
                                  className="flex h-7 w-7 items-center justify-center text-muted-foreground hover:text-foreground"
                                >
                                  <Minus className="h-3.5 w-3.5" />
                                </button>
                                <span className="min-w-6 text-center text-xs font-semibold tabular-nums">
                                  {qty}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateQty(product.slug, qty + 1)}
                                  aria-label={isTa ? "அளவைக் கூட்டு" : "Increase quantity"}
                                  className="flex h-7 w-7 items-center justify-center text-muted-foreground hover:text-foreground"
                                >
                                  <Plus className="h-3.5 w-3.5" />
                                </button>
                              </div>

                              <div className="text-right">
                                <p className="text-sm font-bold text-foreground tabular-nums">
                                  {formatINR(product.price * qty)}
                                </p>
                                {product.mrp > product.price && (
                                  <p className="text-[11px] text-muted-foreground line-through tabular-nums">
                                    {formatINR(product.mrp * qty)}
                                  </p>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Optional Delivery Details */}
                    <div className="rounded-2xl border border-border/70 bg-background/60 p-4 space-y-3">
                      <p className="text-xs font-mono uppercase tracking-[0.14em] text-muted-foreground">
                        {isTa
                          ? "விருப்பத்தேர்வு: டெலிவரி விவரங்கள் (WhatsApp-இல் இணைக்கப்படும்)"
                          : "Optional: Delivery Details (Included in WhatsApp)"}
                      </p>
                      <input
                        type="text"
                        autoComplete="name"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder={isTa ? "உங்கள் பெயர்" : "Your Name"}
                        className="w-full rounded-xl border border-border bg-surface-elevated px-3.5 py-2 text-base sm:text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none"
                      />
                      <input
                        type="email"
                        autoComplete="email"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        placeholder={isTa ? "மின்னஞ்சல் (Gmail)" : "Email (Gmail)"}
                        className="w-full rounded-xl border border-border bg-surface-elevated px-3.5 py-2 text-base sm:text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none"
                      />
                      <textarea
                        rows={2}
                        autoComplete="street-address"
                        value={customerAddress}
                        onChange={(e) => setCustomerAddress(e.target.value)}
                        placeholder={isTa ? "முழு டெலிவரி முகவரி" : "Full Delivery Address"}
                        className="w-full resize-none rounded-xl border border-border bg-surface-elevated px-3.5 py-2 text-base sm:text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none"
                      />
                      <div className="grid grid-cols-2 gap-2.5">
                        <input
                          type="tel"
                          autoComplete="tel"
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder={isTa ? "தொலைபேசி எண்" : "Phone Number"}
                          className="w-full rounded-xl border border-border bg-surface-elevated px-3.5 py-2 text-base sm:text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none"
                        />
                        <input
                          type="text"
                          autoComplete="postal-code"
                          value={customerCity}
                          onChange={(e) => setCustomerCity(e.target.value)}
                          placeholder={isTa ? "ஊர் / PIN கோட்" : "City / PIN Code"}
                          className="w-full rounded-xl border border-border bg-surface-elevated px-3.5 py-2 text-base sm:text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none"
                        />
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Footer Totals & WhatsApp Checkout */}
              {items.length > 0 && (
                <div className="border-t border-border/70 bg-surface-elevated px-6 py-5 space-y-3.5">
                  <div className="space-y-1.5 text-sm">
                    {totalSavings > 0 && (
                      <div className="flex items-center justify-between text-emerald-700 font-medium">
                        <span>{isTa ? "மொத்த சேமிப்பு" : "Your Savings"}</span>
                        <span className="tabular-nums">−{formatINR(totalSavings)}</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between text-base font-bold text-foreground">
                      <span>{isTa ? "மொத்தத் தொகை (COD)" : "Order Total (COD)"}</span>
                      <span className="font-serif text-xl tabular-nums">{formatINR(subtotal)}</span>
                    </div>
                  </div>

                  <a
                    href={whatsappOrderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-[#1ebe5d] transition-colors"
                  >
                    <MessageCircle className="h-4.5 w-4.5" />
                    <span>{isTa ? "WhatsApp மூலம் ஆர்டர் செய்ய" : "Order via WhatsApp"}</span>
                  </a>

                  <div className="flex items-center justify-between gap-2 pt-0.5">
                    <button
                      type="button"
                      onClick={() => {
                        setCartOpen(false);
                        setCallbackOpen(true);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
                    >
                      <PhoneCall className="h-3.5 w-3.5" />
                      <span>
                        {isTa ? "முதலில் அழைப்பில் பேச விரும்புகிறேன்" : "Request a Call Instead"}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={clearCart}
                      className="text-xs text-muted-foreground hover:text-destructive transition-colors"
                    >
                      {isTa ? "கூடையைக் காலி செய்" : "Clear bag"}
                    </button>
                  </div>
                </div>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <CallbackModal
        open={callbackOpen}
        onOpenChange={setCallbackOpen}
        defaultProduct={items[0]?.product.name ?? "Natural Slim Care"}
      />
    </>
  );
}
