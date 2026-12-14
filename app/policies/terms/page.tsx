import React from "react";
import { BRAND } from "@/lib/data";
import { PolicyNav } from "@/components/PolicyNav";

export default function TermsPage() {
  return (
    <div className="bg-background py-16 sm:py-24">
      <article className="mx-auto max-w-3xl px-6 lg:px-12 space-y-8">
        <PolicyNav />
        <header className="space-y-2 border-b border-border pb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
            Policy
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-medium text-foreground">
            Terms of Service
          </h1>
          <p className="text-xs font-mono text-muted-foreground">Effective Date: June 19, 2025</p>
        </header>

        <div className="space-y-6 text-sm leading-relaxed text-muted-foreground">
          <section className="space-y-2">
            <h2 className="font-serif text-xl font-medium text-foreground">
              1. Enquiry vs. Confirmed Order
            </h2>
            <p>
              {BRAND.legalEntity} operates this website as an educational and customer-enquiry
              platform. A callback request is not a binding order. Orders are confirmed only after
              our team completes a product explanation call and you explicitly agree to proceed via
              Cash on Delivery (COD).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-medium text-foreground">
              2. Personal Use &amp; Product Information
            </h2>
            <p>
              Products are intended for personal use only and may not be resold without written
              consent. Traditional herbal products are not instant fixes and individual experiences
              vary. Always follow printed label directions.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-medium text-foreground">
              3. Governing Law
            </h2>
            <p>
              These terms are governed by the laws of India, with exclusive jurisdiction in
              Chennai, Tamil Nadu. Contact: {BRAND.email}.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
