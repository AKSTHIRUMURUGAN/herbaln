"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "./LanguageProvider";
import { getUiCopy } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function PolicyNav() {
  const pathname = usePathname();
  const { lang } = useLanguage();
  const ui = getUiCopy(lang);

  const links = [
    { href: "/policies/shipping", label: ui.policies.shippingNav },
    { href: "/policies/refund", label: ui.policies.refundNav },
    { href: "/policies/privacy", label: ui.policies.privacyNav },
    { href: "/policies/terms", label: ui.policies.termsNav },
  ];

  return (
    <nav aria-label="Policy sections" className="flex flex-wrap gap-2">
      {links.map((item) => {
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors",
              active
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-surface text-muted-foreground hover:border-primary/40 hover:text-foreground"
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
