"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, MessageCircle, PhoneCall } from "lucide-react";
import { PRODUCTS } from "@/lib/data";
import { getLocalizedCatalog } from "@/lib/data.ta";
import { getUiCopy } from "@/lib/i18n";
import { useLanguage } from "@/components/LanguageProvider";
import { buildWhatsAppCallbackUrl } from "@/components/ShopProvider";
import { cn } from "@/lib/utils";

const inlineSchema = z.object({
  name: z.string().trim().min(2),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s-]{8,16}$/),
  product: z.string().min(1),
  preferredTime: z.string().optional(),
});

type InlineValues = z.infer<typeof inlineSchema>;

export function InlineCallbackForm() {
  const { lang } = useLanguage();
  const ui = getUiCopy(lang);
  const catalog = getLocalizedCatalog(lang);
  const [submitted, setSubmitted] = useState(false);
  const [submittedUrl, setSubmittedUrl] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<InlineValues>({
    resolver: zodResolver(inlineSchema),
    defaultValues: {
      name: "",
      phone: "",
      product: PRODUCTS[0].name,
      preferredTime: "Morning (9 AM – 12 PM)",
    },
  });

  const onSubmit = async (values: InlineValues) => {
    await new Promise((r) => setTimeout(r, 200));
    const url = buildWhatsAppCallbackUrl(values);
    setSubmittedUrl(url);
    setSubmitted(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-primary-foreground/25 bg-primary-foreground/10 p-6 sm:p-8 text-left space-y-4">
        <div className="flex items-center gap-2.5 text-primary-foreground">
          <CheckCircle2 className="h-5 w-5 shrink-0" />
          <p className="font-serif text-xl font-medium">{ui.forms.inlineSuccessTitle}</p>
        </div>
        <p className="text-sm text-primary-foreground/80">{ui.forms.inlineSuccessBody}</p>
        {submittedUrl && (
          <a
            href={submittedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#1ebe5d] transition-colors"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            {lang === "ta" ? "WhatsApp-இல் விவரங்களை அனுப்ப" : "Share Callback Details on WhatsApp"}
          </a>
        )}
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-2xl border border-primary-foreground/20 bg-background p-6 sm:p-8 text-left text-foreground shadow-lg space-y-4"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="inline-name" className="block text-xs font-semibold mb-1.5">
            {ui.forms.nameLabel} *
          </label>
          <input
            id="inline-name"
            type="text"
            autoComplete="name"
            placeholder={ui.forms.namePlaceholder}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "inline-name-error" : undefined}
            {...register("name")}
            className={cn(
              "w-full rounded-lg border bg-surface-elevated px-3.5 py-2.5 text-base sm:text-sm focus:outline-2 focus:outline-ring",
              errors.name ? "border-destructive" : "border-input"
            )}
          />
          {errors.name && (
            <p id="inline-name-error" className="mt-1 text-xs text-destructive">
              {ui.forms.errName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="inline-phone" className="block text-xs font-semibold mb-1.5">
            {ui.forms.phoneLabel} *
          </label>
          <input
            id="inline-phone"
            type="tel"
            autoComplete="tel"
            placeholder={ui.forms.phonePlaceholder}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "inline-phone-error" : undefined}
            {...register("phone")}
            className={cn(
              "w-full rounded-lg border bg-surface-elevated px-3.5 py-2.5 text-base sm:text-sm focus:outline-2 focus:outline-ring",
              errors.phone ? "border-destructive" : "border-input"
            )}
          />
          {errors.phone && (
            <p id="inline-phone-error" className="mt-1 text-xs text-destructive">
              {ui.forms.errPhone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="inline-product" className="block text-xs font-semibold mb-1.5">
            {ui.forms.productLabel}
          </label>
          <select
            id="inline-product"
            {...register("product")}
            className="w-full rounded-lg border border-input bg-surface-elevated px-3.5 py-2.5 text-base sm:text-sm focus:outline-2 focus:outline-ring"
          >
            {catalog.products.map((p) => (
              <option key={p.slug} value={p.name}>
                {p.name} ({p.netQuantity})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="inline-time" className="block text-xs font-semibold mb-1.5">
            {ui.forms.timeLabelOptional}
          </label>
          <select
            id="inline-time"
            {...register("preferredTime")}
            className="w-full rounded-lg border border-input bg-surface-elevated px-3.5 py-2.5 text-base sm:text-sm focus:outline-2 focus:outline-ring"
          >
            <option value="Morning (9 AM – 12 PM)">{ui.forms.timeMorning}</option>
            <option value="Afternoon (12 PM – 3 PM)">{ui.forms.timeAfternoon}</option>
            <option value="Evening (3 PM – 5 PM)">{ui.forms.timeEvening}</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">{ui.forms.inlineFooterNote}</p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 disabled:opacity-60"
        >
          <PhoneCall className="h-4 w-4" aria-hidden="true" />
          {isSubmitting ? ui.forms.submitLoading : ui.forms.submitIdle}
        </button>
      </div>
    </form>
  );
}
