"use client";

import React from "react";
import { Clock, Mail, MapPin, MessageCircle, PhoneCall } from "lucide-react";
import { BRAND } from "@/lib/data";
import { useCallbackModal } from "@/components/SmoothScrollProvider";

export default function ContactPage() {
  const { openCallback } = useCallbackModal();

  return (
    <div className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-12 space-y-14">
        <header className="max-w-2xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
            Customer Support
          </p>
          <h1 className="font-serif text-4xl tracking-[-0.02em] text-foreground sm:text-5xl">
            Speak with Herbal N
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground">
            Have a question about ingredients, directions, or Cash on Delivery serviceability?
            Reach out directly or request a call from our Chennai team.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6 rounded-2xl border border-border bg-surface-elevated p-6 sm:p-8 space-y-6">
            <h2 className="font-serif text-2xl font-medium text-foreground">Contact Details</h2>

            <div className="space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <PhoneCall className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div>
                  <p className="font-medium text-foreground">Phone</p>
                  <a
                    href={`tel:${BRAND.phone}`}
                    className="text-muted-foreground hover:text-primary"
                  >
                    {BRAND.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div>
                  <p className="font-medium text-foreground">Email</p>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="text-muted-foreground hover:text-primary"
                  >
                    {BRAND.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div>
                  <p className="font-medium text-foreground">Support Hours</p>
                  <p className="text-muted-foreground">{BRAND.hours}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div>
                  <p className="font-medium text-foreground">Office Address</p>
                  <p className="text-muted-foreground leading-relaxed">{BRAND.address}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl border border-border bg-surface p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
                Pre-Order Guidance
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-foreground">
                Request a product explanation call
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Prefer that we call you? Submit your name, phone number, and preferred call time.
                A callback request is an enquiry, not an order.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => openCallback()}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                <PhoneCall className="h-4 w-4" />
                Request a Call
              </button>

              <a
                href={`https://wa.me/${BRAND.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-background px-6 py-3.5 text-sm font-semibold text-foreground hover:bg-muted"
              >
                <MessageCircle className="h-4 w-4 text-primary" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
