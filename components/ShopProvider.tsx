"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { BRAND, PRODUCTS, type ProductSpec } from "@/lib/data";

export interface CartItem {
  slug: string;
  qty: number;
}

const CART_STORAGE_KEY = "herbaln-cart";
const WISHLIST_STORAGE_KEY = "herbaln-wishlist";

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function buildWhatsAppOrderUrl(
  items: { product: ProductSpec; qty: number }[],
  customer?: { name?: string; phone?: string; email?: string; address?: string; city?: string }
): string {
  const lines: string[] = ["Hello Herbal N, I would like to place an order:"];
  let subtotal = 0;

  items.forEach(({ product, qty }, idx) => {
    const lineTotal = product.price * qty;
    subtotal += lineTotal;
    lines.push(
      `${idx + 1}. ${product.name} (${product.netQuantity}) × ${qty} — ${formatINR(lineTotal)}`
    );
  });

  lines.push("");
  lines.push(`Subtotal: ${formatINR(subtotal)}`);
  lines.push("Delivery: Free Shipping · Cash on Delivery (COD)");

  if (customer?.name?.trim()) {
    lines.push(`Name: ${customer.name.trim()}`);
  }
  if (customer?.phone?.trim()) {
    lines.push(`Phone: ${customer.phone.trim()}`);
  }
  if (customer?.email?.trim()) {
    lines.push(`Email: ${customer.email.trim()}`);
  }
  if (customer?.address?.trim()) {
    lines.push(`Address: ${customer.address.trim()}`);
  }
  if (customer?.city?.trim()) {
    lines.push(`City / PIN: ${customer.city.trim()}`);
  }

  return `${BRAND.whatsappUrl}&text=${encodeURIComponent(lines.join("\n"))}`;
}

export function buildWhatsAppCallbackUrl(details: {
  name?: string;
  phone?: string;
  product?: string;
  preferredTime?: string;
  message?: string;
}): string {
  const lines: string[] = ["Hello Herbal N, I would like to request a callback:"];
  if (details.name?.trim()) lines.push(`Name: ${details.name.trim()}`);
  if (details.phone?.trim()) lines.push(`Phone: ${details.phone.trim()}`);
  if (details.product?.trim()) lines.push(`Product: ${details.product.trim()}`);
  if (details.preferredTime?.trim()) lines.push(`Preferred Time: ${details.preferredTime.trim()}`);
  if (details.message?.trim()) lines.push(`Note: ${details.message.trim()}`);

  return `${BRAND.whatsappUrl}&text=${encodeURIComponent(lines.join("\n"))}`;
}

interface ShopContextValue {
  cart: CartItem[];
  wishlist: string[];
  cartCount: number;
  wishlistCount: number;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  wishlistOpen: boolean;
  setWishlistOpen: (open: boolean) => void;
  addToCart: (slug: string, qty?: number) => void;
  buyNow: (slug: string, qty?: number) => void;
  removeFromCart: (slug: string) => void;
  updateQty: (slug: string, qty: number) => void;
  clearCart: () => void;
  toggleWishlist: (slug: string) => void;
  isWishlisted: (slug: string) => boolean;
}

const ShopContext = createContext<ShopContextValue>({
  cart: [],
  wishlist: [],
  cartCount: 0,
  wishlistCount: 0,
  cartOpen: false,
  setCartOpen: () => {},
  wishlistOpen: false,
  setWishlistOpen: () => {},
  addToCart: () => {},
  buyNow: () => {},
  removeFromCart: () => {},
  updateQty: () => {},
  clearCart: () => {},
  toggleWishlist: () => {},
  isWishlisted: () => false,
});

export function useShop() {
  return useContext(ShopContext);
}

const VALID_SLUGS = new Set(PRODUCTS.map((p) => p.slug));

export function ShopProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const rawCart = window.localStorage.getItem(CART_STORAGE_KEY);
      if (rawCart) {
        const parsed = JSON.parse(rawCart) as CartItem[];
        if (Array.isArray(parsed)) {
          setCart(
            parsed.filter(
              (item) =>
                item &&
                typeof item.slug === "string" &&
                VALID_SLUGS.has(item.slug) &&
                typeof item.qty === "number" &&
                item.qty > 0
            )
          );
        }
      }
      const rawWishlist = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (rawWishlist) {
        const parsed = JSON.parse(rawWishlist) as string[];
        if (Array.isArray(parsed)) {
          setWishlist(parsed.filter((slug) => typeof slug === "string" && VALID_SLUGS.has(slug)));
        }
      }
    } catch {
      // Ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage errors
    }
  }, [wishlist, hydrated]);

  const addToCart = useCallback((slug: string, qty = 1) => {
    if (!VALID_SLUGS.has(slug) || qty < 1) return;
    setCart((prev) => {
      const existing = prev.find((i) => i.slug === slug);
      if (existing) {
        return prev.map((i) => (i.slug === slug ? { ...i, qty: i.qty + qty } : i));
      }
      return [...prev, { slug, qty }];
    });
  }, []);

  const buyNow = useCallback((slug: string, qty = 1) => {
    if (!VALID_SLUGS.has(slug) || qty < 1) return;
    setCart((prev) => {
      const existing = prev.find((i) => i.slug === slug);
      if (existing) {
        return prev.map((i) =>
          i.slug === slug ? { ...i, qty: Math.max(i.qty, qty) } : i
        );
      }
      return [...prev, { slug, qty }];
    });
    setWishlistOpen(false);
    setCartOpen(true);
  }, []);

  const removeFromCart = useCallback((slug: string) => {
    setCart((prev) => prev.filter((i) => i.slug !== slug));
  }, []);

  const updateQty = useCallback((slug: string, qty: number) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((i) => i.slug !== slug));
      return;
    }
    setCart((prev) => prev.map((i) => (i.slug === slug ? { ...i, qty } : i)));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback((slug: string) => {
    if (!VALID_SLUGS.has(slug)) return;
    setWishlist((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  }, []);

  const isWishlisted = useCallback(
    (slug: string) => wishlist.includes(slug),
    [wishlist]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const wishlistCount = wishlist.length;

  const value = useMemo(
    () => ({
      cart,
      wishlist,
      cartCount,
      wishlistCount,
      cartOpen,
      setCartOpen,
      wishlistOpen,
      setWishlistOpen,
      addToCart,
      buyNow,
      removeFromCart,
      updateQty,
      clearCart,
      toggleWishlist,
      isWishlisted,
    }),
    [
      cart,
      wishlist,
      cartCount,
      wishlistCount,
      cartOpen,
      wishlistOpen,
      addToCart,
      buyNow,
      removeFromCart,
      updateQty,
      clearCart,
      toggleWishlist,
      isWishlisted,
    ]
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}
