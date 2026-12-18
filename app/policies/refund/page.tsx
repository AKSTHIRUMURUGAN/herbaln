"use client";

import React from "react";
import { BRAND } from "@/lib/data";
import { PolicyNav } from "@/components/PolicyNav";
import { useLanguage } from "@/components/LanguageProvider";
import { getUiCopy } from "@/lib/i18n";

export default function RefundPolicyPage() {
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
            {ui.policies.refundTitle}
          </h1>
          <p className="text-xs font-mono text-muted-foreground">Effective Date: June 19, 2025</p>
        </header>
        {lang === "ta" && (
          <div className="rounded-xl border border-primary/25 bg-secondary/50 p-4 text-sm leading-relaxed text-foreground">
            அனுப்பும் முன் எந்த நேரத்திலும் ஆர்டரை ரத்து செய்யலாம். சேதமடைந்த அல்லது தவறான தயாரிப்பு கிடைத்தால் எங்கள் வாடிக்கையாளர் சேவை எண்ணில் (+91 9940422897) தொடர்புகொள்ளவும்.
          </div>
        )}

        <div className="space-y-6 text-sm leading-relaxed text-muted-foreground">
          <section className="space-y-2">
            <h2 className="font-serif text-xl font-medium text-foreground">
              1. Declining or Cancelling Before Dispatch
            </h2>
            <p>
              You may freely decline an order during your pre-order explanation call, or cancel any
              confirmed COD order before it has been dispatched by contacting us via phone (
              {BRAND.phone}) or email ({BRAND.email}).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-medium text-foreground">
              2. Post-Delivery Damaged or Wrong Product
            </h2>
            <p>
              Once shipped, cancellations are not permitted. Post-delivery returns or replacements
              are accepted only if you receive a damaged or wrong product. Please report the issue
              within 2 days of delivery with your order ID, issue details, product photos, and
              invoice.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-medium text-foreground">3. Non-Eligible Cases</h2>
            <p>
              Returns or replacements cannot be accepted for opened, used, or tampered containers,
              missing original packaging/labels/barcodes, or requests raised after 2 days from
              delivery. No cash refunds are issued for COD orders; eligible cases are handled via
              pickup and replacement.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
