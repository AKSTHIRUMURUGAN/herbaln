import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, ShieldCheck } from "lucide-react";
import { BRAND, BRAND_BANNERS } from "@/lib/data";

export default function AboutPage() {
  return (
    <div className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-6 lg:px-12 space-y-16">
        <header className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
            Our Story
          </p>
          <h1 className="font-serif text-4xl tracking-[-0.02em] text-foreground sm:text-5xl">
            Traditional ingredients, honest conversations, and everyday wellness.
          </h1>
          <p className="text-lg leading-relaxed text-muted-foreground max-w-3xl">
            {BRAND.name} is a brand of {BRAND.legalEntity}, based in Chennai, Tamil Nadu, with
            manufacturing stated at our facility in {BRAND.manufacturingLocation}. We believe
            choosing a wellness product should begin with understanding—not sales pressure.
          </p>
        </header>

        <section className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-surface p-8 space-y-3">
            <h2 className="font-serif text-2xl font-medium text-foreground">Our Mission</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Make traditional herbal formulations accessible, practical, and clearly explained for
              everyday routines—while presenting ingredients, directions, and limitations honestly.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-8 space-y-3">
            <h2 className="font-serif text-2xl font-medium text-foreground">Our Vision</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Build a trusted Indian herbal wellness brand combining traditional knowledge with
              responsible product communication and human, pre-order customer support.
            </p>
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-surface-elevated p-8 space-y-6">
          <div className="flex items-center gap-2.5 text-primary">
            <ShieldCheck className="h-5 w-5" />
            <h2 className="font-serif text-2xl font-medium text-foreground">
              Why we speak with you before dispatching
            </h2>
          </div>
          <p className="text-base leading-relaxed text-muted-foreground">
            Unlike conventional instant-checkout stores, Herbal N reviews every enquiry over a
            phone conversation before approving a Cash on Delivery (COD) dispatch. This gives you
            space to ask about declared ingredients, usage instructions, and realistic
            expectations—with zero obligation to buy.
          </p>
          <div className="flex items-start gap-2.5 text-sm text-muted-foreground pt-2 border-t border-border">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" />
            <span>{BRAND.address}</span>
          </div>
        </section>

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

        <div className="flex flex-wrap gap-4">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            Explore Products
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/lab-reports"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3 text-sm font-semibold text-foreground hover:bg-muted"
          >
            Quality &amp; Lab Reports
          </Link>
        </div>
      </div>
    </div>
  );
}
