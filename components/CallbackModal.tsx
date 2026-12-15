"use client";

import React, { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, MessageCircle, PhoneCall, X } from "lucide-react";
import { BRAND, PRODUCTS } from "@/lib/data";
import { cn } from "@/lib/utils";

const callbackSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name (at least 2 characters)."),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s-]{8,16}$/, "Please enter a valid phone number."),
  product: z.string().min(1, "Please select a product."),
  preferredTime: z.string().optional(),
  message: z.string().max(400, "Please keep your note under 400 characters.").optional(),
});

type CallbackFormValues = z.infer<typeof callbackSchema>;

interface CallbackModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultProduct?: string;
}

export function CallbackModal({
  open,
  onOpenChange,
  defaultProduct = "Natural Slim Care",
}: CallbackModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<CallbackFormValues>({
    resolver: zodResolver(callbackSchema),
    defaultValues: {
      name: "",
      phone: "",
      product: defaultProduct,
      preferredTime: "Morning (9 AM – 12 PM)",
      message: "",
    },
  });

  useEffect(() => {
    setValue("product", defaultProduct);
  }, [defaultProduct, setValue]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    const prevFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      const nameInput = document.getElementById("cb-name") as HTMLInputElement | null;
      if (nameInput) {
        nameInput.focus();
      } else {
        closeBtnRef.current?.focus();
      }
    }, 50);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      prevFocused?.focus?.();
    };
  }, [open, onOpenChange]);

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 350));
    setSubmitted(true);
  };

  const handleClose = () => {
    onOpenChange(false);
    setTimeout(() => {
      setSubmitted(false);
      reset({ product: defaultProduct, preferredTime: "Morning (9 AM – 12 PM)" });
    }, 250);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          data-lenis-prevent
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="callback-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
            className="fixed inset-0 bg-foreground/45 backdrop-blur-xs"
          />

          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-lg rounded-xl border border-border bg-surface-elevated p-6 sm:p-8 shadow-[0_16px_48px_-12px_rgba(19,27,26,0.18)] max-h-[90svh] overflow-y-auto overscroll-contain touch-pan-y"
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={handleClose}
              aria-label="Close callback request dialog"
              className="absolute right-4 top-4 rounded-full p-2 text-muted-foreground transition-colors hover:bg-surface hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <X className="h-5 w-5" />
            </button>

            {submitted ? (
              <div className="py-4 space-y-5">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-success">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <div className="space-y-2">
                  <h3
                    id="callback-modal-title"
                    className="font-serif text-2xl sm:text-3xl font-medium text-foreground"
                  >
                    Call request received
                  </h3>
                  <p className="text-base leading-relaxed text-muted-foreground">
                    Thank you. Your call request has been received. Our team will contact you to
                    explain the product and answer your questions.{" "}
                    <strong className="font-semibold text-foreground">
                      You are not committing to an order by submitting this request.
                    </strong>
                  </p>
                </div>
                <div className="rounded-lg border border-border bg-surface p-4 text-sm text-muted-foreground">
                  Orders are confirmed only after our conversation and dispatched strictly via{" "}
                  <span className="font-medium text-foreground">Cash on Delivery (COD)</span>.
                </div>
                <button
                  type="button"
                  onClick={handleClose}
                  className="w-full rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  Return to page
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="space-y-2 pr-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
                    Understand Before You Order
                  </p>
                  <h3
                    id="callback-modal-title"
                    className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-foreground"
                  >
                    Request a call with our team
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    We explain ingredients, usage, realistic expectations, and COD delivery before
                    any order is confirmed. Zero pressure, no obligation.
                  </p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                  <div>
                    <label
                      htmlFor="cb-name"
                      className="block text-sm font-medium text-foreground mb-1.5"
                    >
                      Your Name <span className="text-destructive">*</span>
                    </label>
                    <input
                      id="cb-name"
                      type="text"
                      autoComplete="name"
                      placeholder="e.g., Priya Raman"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "cb-name-error" : undefined}
                      {...register("name")}
                      className={cn(
                        "w-full rounded-lg border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-2 focus:outline-ring",
                        errors.name ? "border-destructive" : "border-input"
                      )}
                    />
                    {errors.name && (
                      <p id="cb-name-error" className="mt-1 text-xs text-destructive">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="cb-phone"
                      className="block text-sm font-medium text-foreground mb-1.5"
                    >
                      Phone Number <span className="text-destructive">*</span>
                    </label>
                    <input
                      id="cb-phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+91 98XXX XXXXX"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? "cb-phone-error" : undefined}
                      {...register("phone")}
                      className={cn(
                        "w-full rounded-lg border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-2 focus:outline-ring",
                        errors.phone ? "border-destructive" : "border-input"
                      )}
                    />
                    {errors.phone && (
                      <p id="cb-phone-error" className="mt-1 text-xs text-destructive">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="cb-product"
                        className="block text-sm font-medium text-foreground mb-1.5"
                      >
                        Product of Interest
                      </label>
                      <select
                        id="cb-product"
                        {...register("product")}
                        className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-2 focus:outline-ring"
                      >
                        {PRODUCTS.map((p) => (
                          <option key={p.slug} value={p.name}>
                            {p.name} ({p.netQuantity})
                          </option>
                        ))}
                        <option value="General Product Guidance">General Product Guidance</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="cb-time"
                        className="block text-sm font-medium text-foreground mb-1.5"
                      >
                        Preferred Call Time
                      </label>
                      <select
                        id="cb-time"
                        {...register("preferredTime")}
                        className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-2 focus-visible:outline-ring"
                      >
                        <option value="Morning (9 AM – 12 PM)">Morning (9 AM – 12 PM)</option>
                        <option value="Afternoon (12 PM – 3 PM)">Afternoon (12 PM – 3 PM)</option>
                        <option value="Evening (3 PM – 5 PM)">Evening (3 PM – 5 PM)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="cb-message"
                      className="block text-sm font-medium text-foreground mb-1.5"
                    >
                      Question or Note (Optional)
                    </label>
                    <textarea
                      id="cb-message"
                      rows={2}
                      placeholder="Any questions about ingredients, preparation, or delivery…"
                      {...register("message")}
                      className="w-full rounded-lg border border-input bg-background px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-2 focus:outline-ring"
                    />
                  </div>

                  <p className="text-xs leading-relaxed text-muted-foreground">
                    By submitting, you request a one-time product explanation call from Herbal N.
                    Your number is never used for spam or marketing without separate consent.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3 pt-1">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-[transform,box-shadow,opacity] hover:-translate-y-0.5 hover:shadow-md disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                      <PhoneCall className="h-4 w-4" aria-hidden="true" />
                      {isSubmitting ? "Submitting…" : "Request a Call"}
                    </button>

                    <a
                      href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
                        `Hello Herbal N, I would like to understand ${defaultProduct} before deciding.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-surface px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                      <MessageCircle className="h-4 w-4 text-primary" />
                      WhatsApp
                    </a>
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
