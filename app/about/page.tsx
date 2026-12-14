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

const MISSION_POINTS = [
  "Develop products using carefully selected ingredients",
  "Follow appropriate quality and food-safety practices",
  "Present product information in a clear and transparent manner",
  "Make traditional herbal formulations more convenient for modern lifestyles",
  "Build long-term relationships with our customers through reliable products and service",
];

const WHY_CHOOSE_ITEMS = [
  {
    icon: Leaf,
    title: "Thoughtfully Selected Ingredients",
    description:
      "We focus on carefully selected herbal and other appropriate ingredients for our product formulations.",
  },
  {
    icon: Search,
    title: "Transparency",
    description:
      "We believe customers should be able to make informed choices. We aim to provide clear product information, ingredient details and usage instructions.",
  },
  {
    icon: Factory,
    title: "Quality-Focused Manufacturing",
    description:
      "Our products are manufactured at our facility in Coonoor, Tamil Nadu, with attention to consistent processes and quality controls.",
  },
  {
    icon: Package,
    title: "Convenient Delivery",
    description:
      "We provide direct-to-customer delivery across Tamil Nadu, supported by our delivery network, along with shipping options through courier partners where available.",
  },
  {
    icon: MessageCircle,
    title: "Customer Support",
    description:
      "Our customer care team is available to assist customers with product information, orders and general support.",
  },
  {
    icon: Handshake,
    title: "Customer First",
    description:
      "We believe our relationship with customers doesn't end after a purchase. We aim to provide a smooth and dependable experience from order to delivery.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-6 lg:px-12 space-y-16">
        {/* About Herbal N */}
        <header className="space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
            Our Story
          </p>
          <h1 className="font-serif text-4xl tracking-[-0.02em] text-foreground sm:text-5xl">
            About Herbal N
          </h1>
          <div className="space-y-4 text-base leading-relaxed text-muted-foreground max-w-3xl sm:text-lg">
            <p>
              {BRAND.name}, a brand of {BRAND.legalEntity}, is a herbal and wellness brand based in
              Chennai, Tamil Nadu. We are committed to bringing thoughtfully formulated herbal,
              personal care and wellness products to customers who value simplicity, quality and
              traditional ingredients.
            </p>
            <p>
              Our approach combines traditional knowledge with modern quality practices, with a
              focus on creating products that are convenient to incorporate into everyday routines.
            </p>
            <p>
              From product selection and formulation to packaging and delivery, we aim to maintain
              consistency, transparency and customer-focused service at every stage.
            </p>
          </div>
        </header>

        {/* Our Mission & Our Vision */}
        <section className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-surface p-8 space-y-4">
            <h2 className="font-serif text-2xl font-medium text-foreground">Our Mission</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Our mission is to make herbal and wellness products accessible, practical and
              convenient for everyday use.
            </p>
            <div className="space-y-2.5 pt-1">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-foreground">
                We strive to:
              </p>
              <ul className="space-y-2">
                {MISSION_POINTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-8 space-y-4">
            <h2 className="font-serif text-2xl font-medium text-foreground">Our Vision</h2>
            <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
              <p>
                Our vision is to build a trusted Indian herbal and wellness brand that combines
                traditional knowledge with responsible product development and modern customer
                service.
              </p>
              <p>
                We aim to grow by focusing on quality, transparency, consistency and customer
                experience, while continuously improving our products and services.
              </p>
            </div>
          </div>
        </section>

        {/* Why Choose Herbal N? */}
        <section className="space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
              The Herbal N Standard
            </p>
            <h2 className="font-serif text-3xl font-medium tracking-[-0.02em] text-foreground">
              Why Choose Herbal N?
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-border bg-surface-elevated p-6 space-y-3"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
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

        {/* Our Commitment & Pre-Order Clarity */}
        <section className="rounded-2xl border border-border bg-surface-elevated p-8 space-y-6">
          <div className="flex items-center gap-2.5 text-primary">
            <ShieldCheck className="h-5 w-5" />
            <h2 className="font-serif text-2xl font-medium text-foreground">Our Commitment</h2>
          </div>
          <div className="space-y-3 text-base leading-relaxed text-muted-foreground">
            <p>
              At Herbal N, we believe that good wellness products should be simple, transparent and
              easy to incorporate into everyday life.
            </p>
            <p>
              We continue to work towards improving our formulations, processes and customer
              experience while staying connected to the traditional use of herbal ingredients.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-surface p-4 text-sm font-medium text-foreground">
            Herbal N — Traditional Ingredients. Thoughtful Formulations. Everyday Wellness.
          </div>
          <div className="flex items-start gap-2.5 text-sm text-muted-foreground pt-2 border-t border-border">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" />
            <span>{BRAND.address}</span>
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
