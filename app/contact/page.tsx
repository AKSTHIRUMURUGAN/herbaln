"use client";

import React from "react";
import { Clock, Mail, MapPin, PhoneCall } from "lucide-react";
import { BRAND } from "@/lib/data";
import { getUiCopy } from "@/lib/i18n";
import { useLanguage } from "@/components/LanguageProvider";
import { useCallbackModal } from "@/components/SmoothScrollProvider";

const SOCIAL_LINKS = [
  {
    name: "WhatsApp",
    href: BRAND.whatsappUrl,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.8 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.83-.11-.42-.13-.96-.31-1.66-.61-2.92-1.26-4.82-4.2-4.97-4.4-.14-.2-1.19-1.58-1.19-3.02s.75-2.14 1.02-2.43c.27-.29.59-.36.79-.36.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.83 2.03.9 2.18.07.15.12.32.02.52-.1.2-.15.32-.3.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.36 1.46.3.15.47.13.65-.08.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.49.22.56.34.07.12.07.7-.17 1.38z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: BRAND.youtubeUrl,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.54 12 3.54 12 3.54s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: BRAND.instagramUrl,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: BRAND.facebookUrl,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.99 3.66 9.12 8.44 9.88v-6.99H7.9V12h2.54V9.8c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.24.19 2.24.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99C18.34 21.12 22 16.99 22 12z" />
      </svg>
    ),
  },
];

export default function ContactPage() {
  const { openCallback } = useCallbackModal();
  const { lang } = useLanguage();
  const ui = getUiCopy(lang);

  return (
    <div className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-12 space-y-14">
        <header className="max-w-2xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
            {ui.contactPage.eyebrow}
          </p>
          <h1 className="font-serif text-4xl tracking-[-0.02em] text-foreground sm:text-5xl">
            {ui.contactPage.title}
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground">
            {ui.contactPage.sub}
          </p>
        </header>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6 rounded-2xl border border-border bg-surface-elevated p-6 sm:p-8 space-y-6">
            <h2 className="font-serif text-2xl font-medium text-foreground">
              {ui.contactPage.detailsTitle}
            </h2>

            <div className="space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <PhoneCall className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="font-medium text-foreground">{ui.contactPage.phoneLabel}</p>
                  <a
                    href={`tel:${BRAND.phone.replace(/\s+/g, "")}`}
                    className="text-muted-foreground hover:text-primary"
                  >
                    +91 9940422897
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="font-medium text-foreground">{ui.contactPage.emailLabel}</p>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="text-muted-foreground hover:text-primary"
                  >
                    {BRAND.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="font-medium text-foreground">{ui.contactPage.hoursLabel}</p>
                  <p className="text-muted-foreground">{ui.contactPage.hoursLine1}</p>
                  <p className="text-muted-foreground">{ui.contactPage.hoursLine2}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <div className="space-y-0.5">
                  <p className="font-medium text-foreground">{ui.contactPage.addressLabel}</p>
                  <address className="not-italic text-muted-foreground leading-relaxed">
                    Optimus Leap
                    <br />
                    38/47, Perumal Koil Street
                    <br />
                    Kallikuppam, Ambattur
                    <br />
                    Chennai – 600063
                    <br />
                    Tamil Nadu, India
                  </address>
                </div>
              </div>
            </div>

            <div className="border-t border-border pt-5 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                {ui.contactPage.followConnect}
              </p>
              <div className="flex flex-wrap gap-3">
                {SOCIAL_LINKS.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.name}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
                  >
                    {item.icon}
                    <span>{item.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl border border-border bg-surface p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
                {ui.contactPage.guidanceEyebrow}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-foreground">
                {ui.contactPage.guidanceTitle}
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {ui.contactPage.guidanceSub}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => openCallback()}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                {ui.nav.requestCall}
              </button>

              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-background px-6 py-3.5 text-sm font-semibold text-foreground hover:bg-muted"
              >
                {SOCIAL_LINKS[0].icon}
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
