"use client";

import React, { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, MessageCircle, PhoneCall, X } from "lucide-react";
import { getLocalizedCatalog } from "@/lib/data.ta";
import { getUiCopy } from "@/lib/i18n";
import { useLanguage } from "./LanguageProvider";
import { buildWhatsAppCallbackUrl } from "./ShopProvider";
import { cn } from "@/lib/utils";

const callbackSchema = z.object({
  name: z.string().trim().min(2),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s-]{8,16}$/),
  product: z.string().min(1),
  preferredTime: z.string().optional(),
  message: z.string().max(400).optional(),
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
  const { lang } = useLanguage();
  const ui = getUiCopy(lang);
  const catalog = getLocalizedCatalog(lang);
  const [submitted, setSubmitted] = useState(false);
  const [submittedUrl, setSubmittedUrl] = useState<string>("");
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    getValues,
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

  const onSubmit = async (values: CallbackFormValues) => {
    await new Promise((r) => setTimeout(r, 200));
    const url = buildWhatsAppCallbackUrl(values);
    setSubmittedUrl(url);
    setSubmitted(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleClose = () => {
    onOpenChange(false);
    setTimeout(() => {
      setSubmitted(false);
      setSubmittedUrl("");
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
                    {ui.forms.modalSuccessTitle}
                  </h3>
                  <p className="text-base leading-relaxed text-muted-foreground">
                    {ui.forms.modalSuccessBody}
                  </p>
                </div>
                <div className="rounded-lg border border-border bg-surface p-4 text-sm text-muted-foreground">
                  {ui.forms.inlineFooterNote}
                </div>
                <div className="flex flex-col gap-2.5">
                  {submittedUrl && (
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#1ebe5d] transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      {lang === "ta" ? "WhatsApp-இல் விவரங்களை அனுப்ப" : "Share Callback Details on WhatsApp"}
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={handleClose}
                    className="w-full rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    {ui.forms.doneBtn}
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="space-y-2 pr-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
                    {ui.forms.modalEyebrow}
                  </p>
                  <h3
                    id="callback-modal-title"
                    className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-foreground"
                  >
                    {ui.forms.modalTitle}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {ui.forms.modalSub}
                  </p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                  <div>
                    <label
                      htmlFor="cb-name"
                      className="block text-sm font-medium text-foreground mb-1.5"
                    >
                      {ui.forms.nameLabel} <span className="text-destructive">*</span>
                    </label>
                    <input
                      id="cb-name"
                      type="text"
                      autoComplete="name"
                      placeholder={ui.forms.namePlaceholder}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "cb-name-error" : undefined}
                      {...register("name")}
                      className={cn(
                        "w-full rounded-lg border bg-background px-3.5 py-2.5 text-base sm:text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-2 focus:outline-ring",
                        errors.name ? "border-destructive" : "border-input"
                      )}
                    />
                    {errors.name && (
                      <p id="cb-name-error" className="mt-1 text-xs text-destructive">
                        {ui.forms.errName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="cb-phone"
                      className="block text-sm font-medium text-foreground mb-1.5"
                    >
                      {ui.forms.phoneLabel} <span className="text-destructive">*</span>
                    </label>
                    <input
                      id="cb-phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder={ui.forms.phonePlaceholder}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? "cb-phone-error" : undefined}
                      {...register("phone")}
                      className={cn(
                        "w-full rounded-lg border bg-background px-3.5 py-2.5 text-base sm:text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-2 focus:outline-ring",
                        errors.phone ? "border-destructive" : "border-input"
                      )}
                    />
                    {errors.phone && (
                      <p id="cb-phone-error" className="mt-1 text-xs text-destructive">
                        {ui.forms.errPhone}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="cb-product"
                        className="block text-sm font-medium text-foreground mb-1.5"
                      >
                        {ui.forms.productLabel}
                      </label>
                      <select
                        id="cb-product"
                        {...register("product")}
                        className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-base sm:text-sm text-foreground focus:outline-2 focus:outline-ring"
                      >
                        {catalog.products.map((p) => (
                          <option key={p.slug} value={p.name}>
                            {p.name} ({p.netQuantity})
                          </option>
                        ))}
                        <option value="General Product Guidance">
                          {ui.forms.generalGuidance}
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="cb-time"
                        className="block text-sm font-medium text-foreground mb-1.5"
                      >
                        {ui.forms.timeLabel}
                      </label>
                      <select
                        id="cb-time"
                        {...register("preferredTime")}
                        className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-base sm:text-sm text-foreground focus:outline-2 focus-visible:outline-ring"
                      >
                        <option value="Morning (9 AM – 12 PM)">{ui.forms.timeMorning}</option>
                        <option value="Afternoon (12 PM – 3 PM)">{ui.forms.timeAfternoon}</option>
                        <option value="Evening (3 PM – 5 PM)">{ui.forms.timeEvening}</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="cb-message"
                      className="block text-sm font-medium text-foreground mb-1.5"
                    >
                      {ui.forms.noteLabel}
                    </label>
                    <textarea
                      id="cb-message"
                      rows={2}
                      placeholder={ui.forms.notePlaceholder}
                      {...register("message")}
                      className="w-full rounded-lg border border-input bg-background px-3.5 py-2 text-base sm:text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-2 focus:outline-ring"
                    />
                  </div>

                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {ui.forms.modalFooterNote}
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3 pt-1">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-[transform,box-shadow,opacity] hover:-translate-y-0.5 hover:shadow-md disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                      <PhoneCall className="h-4 w-4" aria-hidden="true" />
                      {isSubmitting ? ui.forms.submitLoading : ui.forms.submitIdle}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        const url = buildWhatsAppCallbackUrl(getValues());
                        window.open(url, "_blank", "noopener,noreferrer");
                      }}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-surface px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                      <MessageCircle className="h-4 w-4 text-primary" aria-hidden="true" />
                      WhatsApp
                    </button>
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
