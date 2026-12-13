import React from "react";
import Link from "next/link";
import { FileText, Info, PhoneCall } from "lucide-react";
import { PRODUCTS } from "@/lib/data";

export default function LabReportsPage() {
  return (
    <div className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-6 lg:px-12 space-y-12">
        <header className="space-y-4 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
            Quality &amp; Transparency
          </p>
          <h1 className="font-serif text-4xl tracking-[-0.02em] text-foreground sm:text-5xl">
            Quality &amp; Lab Reports
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground">
            We distinguish clearly between facility standards, declared label ingredients, and
            batch-level test reports. We never publish placeholder or fabricated certificates.
          </p>
        </header>

        <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 flex items-start gap-4">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          <div className="space-y-1.5 text-sm leading-relaxed text-muted-foreground">
            <p className="font-semibold text-foreground">
              Batch-level PDF reports are currently being compiled for public download.
            </p>
            <p>
              If you would like to ask about manufacturing standards, Coonoor facility details, or
              ingredient sourcing before deciding, our team is happy to share verified details on
              a call.
            </p>
          </div>
        </div>

        <section className="space-y-6">
          <h2 className="font-serif text-2xl font-medium text-foreground">
            Product Documentation Status
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PRODUCTS.map((product) => (
              <div
                key={product.slug}
                className="rounded-2xl border border-border bg-surface-elevated p-6 space-y-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-xl font-medium text-foreground">
                      {product.name}
                    </h3>
                    <p className="font-mono text-xs text-muted-foreground mt-0.5">
                      {product.netQuantity} · {product.form}
                    </p>
                  </div>
                  <FileText className="h-5 w-5 text-muted-foreground" />
                </div>

                <div className="rounded-lg border border-border bg-surface px-4 py-3 text-xs text-muted-foreground">
                  Status:{" "}
                  <span className="font-medium text-foreground">
                    Batch PDF report not yet published online
                  </span>
                </div>

                <div className="flex items-center justify-between pt-1 text-sm">
                  <Link
                    href={`/products/${product.slug}`}
                    className="font-semibold text-primary hover:underline underline-offset-4"
                  >
                    View declared ingredients
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
                  >
                    <PhoneCall className="h-3.5 w-3.5" />
                    Ask our team
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
