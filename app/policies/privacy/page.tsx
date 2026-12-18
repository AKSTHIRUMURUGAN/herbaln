"use client";

import React from "react";
import { BRAND } from "@/lib/data";
import { PolicyNav } from "@/components/PolicyNav";
import { useLanguage } from "@/components/LanguageProvider";
import { getUiCopy } from "@/lib/i18n";

export default function PrivacyPolicyPage() {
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
            {ui.policies.privacyTitle}
          </h1>
          <p className="text-xs font-mono text-muted-foreground">
            Effective Date: June 19, 2025 · DPDP Act, 2023 Aligned
          </p>
        </header>
        {lang === "ta" && (
          <div className="rounded-xl border border-primary/25 bg-secondary/50 p-4 text-sm leading-relaxed text-foreground">
            உங்கள் பெயர் மற்றும் தொலைபேசி எண் தயாரிப்பு விளக்க அழைப்புக்கும், நீங்கள் உறுதிசெய்யும் COD டெலிவரிக்கும் மட்டுமே பயன்படுத்தப்படும்.
          </div>
        )}

        <div className="space-y-6 text-sm leading-relaxed text-muted-foreground">
          <section className="space-y-2">
            <h2 className="font-serif text-xl font-medium text-foreground">
              1. Information We Collect
            </h2>
            <p>
              When you submit a callback request or contact us, we collect only the information
              needed to explain our products and coordinate confirmed COD deliveries: your name,
              phone number, product of interest, preferred call time, and (once confirmed) your
              delivery address.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-medium text-foreground">
              2. Purpose of Phone Number Collection
            </h2>
            <p>
              Submitting a callback request means you are asking Herbal N to call you regarding
              the selected product. We do not sell or rent your personal information, and we do not
              subscribe you to promotional marketing without separate, explicit consent.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-medium text-foreground">
              3. Data Rights &amp; Contact
            </h2>
            <p>
              In accordance with India&apos;s Digital Personal Data Protection (DPDP) Act, 2023,
              you may request access, correction, or deletion of your enquiry details by contacting{" "}
              {BRAND.email} or writing to {BRAND.address}.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
