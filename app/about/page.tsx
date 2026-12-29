"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Factory,
  Handshake,
  Leaf,
  MapPin,
  MessageCircle,
  Package,
  Search,
  ShieldCheck,
} from "lucide-react";
import { BRAND, BRAND_BANNERS } from "@/lib/data";
import { getUiCopy } from "@/lib/i18n";
import { useLanguage } from "@/components/LanguageProvider";

const WHY_CHOOSE_ICONS = [Leaf, Search, Factory, Package, MessageCircle, Handshake];

export default function AboutPage() {
  const { lang } = useLanguage();
  const ui = getUiCopy(lang);

  return (
    <div className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-6 lg:px-12 space-y-16">
        {/* About Herbal N */}
        <header className="space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
            {ui.aboutPage.eyebrow}
          </p>
          <h1 className="font-serif text-4xl tracking-[-0.02em] text-foreground sm:text-5xl">
            {ui.aboutPage.title}
          </h1>
          <div className="space-y-4 text-base leading-relaxed text-muted-foreground max-w-3xl sm:text-lg">
            <p>{ui.aboutPage.p1}</p>
            <p>{ui.aboutPage.p2}</p>
            <p>{ui.aboutPage.p3}</p>
            <p>{ui.aboutPage.p4}</p>
            <p>{ui.aboutPage.p5}</p>
          </div>
        </header>

        {/* Our Mission & Our Vision */}
        <section className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-surface p-8 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
              {ui.aboutPage.missionEyebrow}
            </p>
            <h2 className="font-serif text-2xl font-medium text-foreground">
              {ui.aboutPage.missionTitle}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {ui.aboutPage.missionBody}
            </p>
            <div className="space-y-2.5 pt-1">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-foreground">
                {ui.aboutPage.missionListLabel}
              </p>
              <ul className="space-y-2">
                {ui.aboutPage.missionPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-8 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
              {ui.aboutPage.visionEyebrow}
            </p>
            <h2 className="font-serif text-2xl font-medium text-foreground">
              {ui.aboutPage.visionTitle}
            </h2>
            <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
              <p>{ui.aboutPage.visionP1}</p>
              <p>{ui.aboutPage.visionP2}</p>
              <p>{ui.aboutPage.visionP3}</p>
            </div>
          </div>
        </section>

        {/* Our Manufacturing Partner */}
        <section className="rounded-2xl border border-border bg-surface p-8 space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
              {ui.aboutPage.partnerEyebrow}
            </p>
            <h2 className="font-serif text-3xl font-medium tracking-[-0.02em] text-foreground">
              {ui.aboutPage.partnerTitle}
            </h2>
          </div>

          <div className="space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p>{ui.aboutPage.partnerP1}</p>
            <p>{ui.aboutPage.partnerP2}</p>
            <p>{ui.aboutPage.partnerP3}</p>
            <p>{ui.aboutPage.partnerP4}</p>
          </div>

          <p className="rounded-xl border border-border bg-surface-elevated px-4 py-3 text-sm font-medium text-foreground">
            {ui.aboutPage.partnerLabel}
          </p>

          <div className="space-y-4 pt-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-foreground/80">
              {ui.aboutPage.standardsTitle}
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {ui.aboutPage.standards.map((std) => (
                <div
                  key={std.title}
                  className="rounded-xl border border-border bg-surface-elevated p-5 space-y-1.5"
                >
                  <p className="font-serif text-base font-medium text-foreground">{std.title}</p>
                  <p className="text-xs leading-relaxed text-muted-foreground">{std.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Herbal N? */}
        <section className="space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
              {ui.aboutPage.whyChooseEyebrow}
            </p>
            <h2 className="font-serif text-3xl font-medium tracking-[-0.02em] text-foreground">
              {ui.aboutPage.whyChooseTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ui.aboutPage.whyChooseItems.map((item, idx) => {
              const Icon = WHY_CHOOSE_ICONS[idx % WHY_CHOOSE_ICONS.length];
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-border bg-surface-elevated p-6 space-y-3"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-lg font-medium text-foreground">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Our Commitment */}
        <section className="rounded-2xl border border-border bg-surface-elevated p-8 space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
              {ui.aboutPage.commitmentEyebrow}
            </p>
            <div className="flex items-center gap-2.5 text-primary">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-serif text-2xl font-medium text-foreground">
                {ui.aboutPage.commitmentTitle}
              </h2>
            </div>
          </div>
          <div className="space-y-3 text-base leading-relaxed text-muted-foreground">
            <p>{ui.aboutPage.commitmentP1}</p>
            <p>{ui.aboutPage.commitmentP2}</p>
            <p>{ui.aboutPage.commitmentP3}</p>
          </div>
          <div className="rounded-xl border border-border bg-surface p-4 text-sm font-medium text-foreground">
            {ui.aboutPage.taglineBox}
          </div>
          <div className="space-y-2 pt-2 border-t border-border text-sm text-muted-foreground">
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" />
              <span>{BRAND.address}</span>
            </div>
            <p className="pl-6 text-xs">
              <span className="font-semibold text-foreground">Our Manufacturing Partner:</span>{" "}
              {BRAND.manufacturingPartner}
            </p>
          </div>
        </section>

        {/* Brand Banners */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {BRAND_BANNERS.map((banner) => (
            <div
              key={banner.src}
              className="relative aspect-[5/2] overflow-hidden rounded-xl border border-border bg-surface"
            >
              <Image
                src={banner.src}
                alt={banner.alt}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          ))}
        </section>

        {/* Actions */}
        <div className="flex flex-wrap gap-4">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            {ui.aboutPage.exploreProducts}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/lab-reports"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3 text-sm font-semibold text-foreground hover:bg-muted"
          >
            {ui.aboutPage.qualityReports}
          </Link>
        </div>
      </div>
    </div>
  );
}
