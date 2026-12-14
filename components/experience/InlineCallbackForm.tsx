"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, PhoneCall } from "lucide-react";
import { PRODUCTS } from "@/lib/data";
import { cn } from "@/lib/utils";

const inlineSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s-]{8,16}$/, "Please enter a valid phone number."),
  product: z.string().min(1),
  preferredTime: z.string().optional(),
});

type InlineValues = z.infer<typeof inlineSchema>;

export function InlineCallbackForm() {
  const [submitted, setSubmitted] = useState(false);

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

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 300));
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-primary-foreground/25 bg-primary-foreground/10 p-6 sm:p-8 text-left space-y-3">
        <div className="flex items-center gap-2.5 text-primary-foreground">
          <CheckCircle2 className="h-5 w-5 shrink-0" />
          <p className="font-serif text-xl font-medium">
            Your call request has been received. Our team will contact you.
          </p>
        </div>
        <p className="text-sm text-primary-foreground/80">
          This is an enquiry, not an order. We will explain the product and answer your questions
          before you decide on Cash on Delivery.
        </p>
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
            Your Name *
          </label>
          <input
            id="inline-name"
            type="text"
            autoComplete="name"
            placeholder="e.g., Priya Raman"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "inline-name-error" : undefined}
            {...register("name")}
            className={cn(
              "w-full rounded-lg border bg-surface-elevated px-3.5 py-2.5 text-sm focus:outline-2 focus:outline-ring",
              errors.name ? "border-destructive" : "border-input"
            )}
          />
          {errors.name && (
            <p id="inline-name-error" className="mt-1 text-xs text-destructive">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="inline-phone" className="block text-xs font-semibold mb-1.5">
            Phone Number *
          </label>
          <input
            id="inline-phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98XXX XXXXX"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "inline-phone-error" : undefined}
            {...register("phone")}
            className={cn(
              "w-full rounded-lg border bg-surface-elevated px-3.5 py-2.5 text-sm focus:outline-2 focus:outline-ring",
              errors.phone ? "border-destructive" : "border-input"
            )}
          />
          {errors.phone && (
            <p id="inline-phone-error" className="mt-1 text-xs text-destructive">
              {errors.phone.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="inline-product" className="block text-xs font-semibold mb-1.5">
            Product of Interest
          </label>
          <select
            id="inline-product"
            {...register("product")}
            className="w-full rounded-lg border border-input bg-surface-elevated px-3.5 py-2.5 text-sm focus:outline-2 focus:outline-ring"
          >
            {PRODUCTS.map((p) => (
              <option key={p.slug} value={p.name}>
                {p.name} ({p.netQuantity})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="inline-time" className="block text-xs font-semibold mb-1.5">
            Preferred Call Time (Optional)
          </label>
          <select
            id="inline-time"
            {...register("preferredTime")}
            className="w-full rounded-lg border border-input bg-surface-elevated px-3.5 py-2.5 text-sm focus:outline-2 focus:outline-ring"
          >
            <option value="Morning (9 AM – 12 PM)">Morning (9 AM – 12 PM)</option>
            <option value="Afternoon (12 PM – 3 PM)">Afternoon (12 PM – 3 PM)</option>
            <option value="Evening (3 PM – 5 PM)">Evening (3 PM – 5 PM)</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">
          Enquiry only · No obligation to purchase · COD after call confirmation.
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 disabled:opacity-60"
        >
          <PhoneCall className="h-4 w-4" aria-hidden="true" />
          {isSubmitting ? "Submitting…" : "Request a Call"}
        </button>
      </div>
    </form>
  );
}
