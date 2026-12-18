"use client";

import React from "react";
import { BRAND } from "@/lib/data";
import { PolicyNav } from "@/components/PolicyNav";
import { useLanguage } from "@/components/LanguageProvider";
import { getUiCopy } from "@/lib/i18n";

export default function ShippingPolicyPage() {
  const { lang } = useLanguage();
  const ui = getUiCopy(lang);

  return (
    <div className="bg-background py-16 sm:py-24">
      <article className="mx-auto max-w-3xl px-6 lg:px-12 space-y-8">
        <PolicyNav />
        <header className="space-y-2 border-b border-border pb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
            {ui.policies.eyebrow}
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-medium text-foreground">
            {ui.policies.shippingTitle}
          </h1>
          <p className="text-xs font-mono text-muted-foreground">
            Effective Date: June 19, 2025 · Updated for Call-First COD Workflow
          </p>
        </header>
        {lang === "ta" && (
          <div className="rounded-xl border border-primary/25 bg-secondary/50 p-4 text-sm leading-relaxed text-foreground">
            அழைப்பில் நீங்கள் தெளிவாக உறுதிசெய்த பிறகே COD ஆர்டர்கள் அனுப்பப்படும். தமிழ்நாட்டிற்குள் 3–5 வேலை நாட்களிலும், பிற மாநிலங்களுக்கு 3–7 வேலை நாட்களிலும் டெலிவரி செய்யப்படும்.
          </div>
        )}

        <div className="space-y-6 text-sm leading-relaxed text-muted-foreground">
          <section className="space-y-2">
            <h2 className="font-serif text-xl font-medium text-foreground">
              1. Pre-Dispatch Confirmation Call
            </h2>
            <p>
              Herbal N operates on a call-first, Cash on Delivery (COD) only model. Submitting a
              callback request on the website is an enquiry, not an order. An order is approved for
              dispatch only after our team has explained the product and you have explicitly
              confirmed the product, quantity, pricing, and delivery address.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-medium text-foreground">
              2. Delivery Timelines
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>Same-day local delivery (selected Tamil Nadu locations):</strong> Typically
                3–5 hours after order confirmation, subject to local stock and courier availability.
              </li>
              <li>
                <strong>Standard courier (Tamil Nadu):</strong> Typically 3–5 business days after
                dispatch approval.
              </li>
              <li>
                <strong>Standard courier (Other Indian states):</strong> Typically 3–7 business
                days after dispatch approval, subject to serviceable PIN codes.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-medium text-foreground">
              3. Packaging, Charges &amp; Tracking
            </h2>
            <p>
              Products are packed in sealed containers and tamper-proof courier packaging. Any
              applicable shipping charges and COD eligibility for your PIN code are clearly
              explained and confirmed during your pre-order call before dispatch. Tracking details
              are shared via SMS or WhatsApp once dispatched.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-medium text-foreground">4. Support Contact</h2>
            <p>
              For delivery questions, contact {BRAND.phone} or {BRAND.email} ({BRAND.hours}).
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
