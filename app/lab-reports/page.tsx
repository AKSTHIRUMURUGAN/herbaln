"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FileText, PhoneCall } from "lucide-react";
import { getLocalizedCatalog } from "@/lib/data.ta";
import { getUiCopy } from "@/lib/i18n";
import { useLanguage } from "@/components/LanguageProvider";

export default function LabReportsPage() {
  const { lang } = useLanguage();
  const ui = getUiCopy(lang);
  const catalog = getLocalizedCatalog(lang);

  return (
    <div className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-12 space-y-12">
        <header className="space-y-4 w-full">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
            {ui.labReportsPage.eyebrow}
          </p>
          <h1 className="font-serif text-4xl tracking-[-0.02em] text-foreground sm:text-5xl">
            {ui.labReportsPage.title}
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground">
            {ui.labReportsPage.sub}
          </p>
        </header>

        <section className="space-y-6">
          <h2 className="font-serif text-2xl font-medium text-foreground">
            {ui.labReportsPage.documentsTitle}
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {ui.labReportsPage.documents.map((doc) => (
              <div
                key={doc.title}
                className="flex flex-col justify-between rounded-2xl border border-border bg-surface-elevated p-6 space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-serif text-lg sm:text-xl font-medium text-foreground">
                      {doc.title}
                    </h3>
                    <FileText className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {doc.description}
                  </p>
                </div>

                <div className="space-y-1 border-t border-border pt-3 text-xs font-medium text-foreground/85">
                  {doc.meta.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="overflow-hidden rounded-2xl border border-border bg-surface-elevated shadow-sm">
          <Image
            src="/assets/lab.png"
            alt="Herbal N — Lab Reports will be displayed in this space soon"
            width={1536}
            height={900}
            sizes="(max-width: 1152px) 100vw, 1152px"
            className="w-full h-auto object-contain"
            priority
          />
        </div>

        <section className="space-y-6">
          <h2 className="font-serif text-2xl font-medium text-foreground">
            {ui.labReportsPage.statusSectionTitle}
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {catalog.products.map((product) => (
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
                  <FileText className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
                </div>

                <div className="rounded-lg border border-border bg-surface px-4 py-3 text-xs text-muted-foreground">
                  {ui.labReportsPage.statusLabel}{" "}
                  <span className="font-medium text-foreground">
                    {ui.labReportsPage.statusValue}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-1 text-sm">
                  <Link
                    href={`/products/${product.slug}`}
                    className="font-semibold text-primary hover:underline underline-offset-4"
                  >
                    {ui.labReportsPage.viewIngredients}
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
                  >
                    <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                    {ui.labReportsPage.askOurTeam}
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
