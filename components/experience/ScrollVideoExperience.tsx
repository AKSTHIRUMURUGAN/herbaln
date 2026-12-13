"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { PRODUCTS } from "@/lib/data";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const HERO_SCROLL_BEATS = [
  {
    step: "01",
    eyebrow: "Trust-First Herbal Wellness · COD Only",
    headline: "Wellness begins with understanding.",
    body: "Discover the ingredients, explore the product and make your choice with clarity. A conversation is an enquiry, not an order.",
  },
  {
    step: "02",
    eyebrow: "Eight Listed Ingredients",
    headline: "Every blend has a beginning.",
    body: "Kadukkai, Mudakathan, Kuppaimeni, Athimadhuram, Milagu, Thippili, Inji, and Indhuppu—each measured and declared on the label.",
  },
  {
    step: "03",
    eyebrow: "100 g Traditional Formulation",
    headline: "Meet Natural Slim Care.",
    body: "We'd rather answer your questions first than ask you to order without understanding. Speak with our team before deciding.",
  },
] as const;

export function ScrollVideoExperience({
  videoSrc = "/open_video.mp4",
  posterSrc = "/assets/natural-slim-care-call-first.jpg",
}: {
  videoSrc?: string;
  posterSrc?: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const targetTimeRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  const [activeBeat, setActiveBeat] = useState(0);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: isDesktop ? "+=220%" : "+=100%",
        pin: isDesktop,
        scrub: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          const nextBeat = self.progress < 0.34 ? 0 : self.progress < 0.68 ? 1 : 2;
          setActiveBeat((prev) => (prev === nextBeat ? prev : nextBeat));

          const video = videoRef.current;
          if (video && videoReady && !videoFailed && video.duration > 0) {
            targetTimeRef.current = self.progress * video.duration;
          }
        },
      });
    }, sectionRef);

    const tick = () => {
      const video = videoRef.current;
      if (video && videoReady && !videoFailed && video.readyState >= 2) {
        const diff = targetTimeRef.current - video.currentTime;
        if (Math.abs(diff) > 0.016) {
          video.currentTime += diff * 0.28;
        }
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      ctx.revert();
    };
  }, [videoReady, videoFailed]);

  const currentBeat = HERO_SCROLL_BEATS[activeBeat];

  return (
    <section
      id="hero-section"
      ref={sectionRef}
      className="relative border-b border-border bg-background py-12 sm:py-16 lg:min-h-[calc(100vh-4.5rem)] lg:flex lg:items-center"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-12 lg:gap-14 lg:px-12">
        <div className="lg:col-span-6 space-y-6">
          <div className="flex items-center gap-2">
            {HERO_SCROLL_BEATS.map((beat, idx) => (
              <button
                key={beat.step}
                type="button"
                onClick={() => setActiveBeat(idx)}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  activeBeat === idx ? "w-10 bg-accent" : "w-4 bg-border hover:bg-muted-foreground"
                )}
                aria-label={`View stage ${beat.step}: ${beat.headline}`}
              />
            ))}
            <span className="ml-2 font-mono text-[11px] text-muted-foreground">
              Scroll to explore
            </span>
          </div>

          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
            <ShieldCheck className="h-3.5 w-3.5 text-leaf" />
            {currentBeat.eyebrow}
          </p>

          <h1 className="font-serif text-[2.5rem] leading-[1.06] tracking-[-0.025em] text-foreground sm:text-5xl lg:text-[4rem] transition-all duration-300">
            {currentBeat.headline}
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {currentBeat.body}
          </p>

          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
            <Link
              href="/products/naturalslimcare"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Explore Natural Slim Care
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="#why-herbaln"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-surface-elevated px-7 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Why HerbalN
            </Link>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {PRODUCTS[0].ingredients.map((ing) => (
              <span
                key={ing.name}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors duration-300",
                  activeBeat === 1
                    ? "border-primary/50 bg-secondary text-primary"
                    : "border-border bg-surface text-muted-foreground"
                )}
              >
                {ing.name} · {ing.quantity}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-surface-elevated shadow-sm">
            {!videoFailed && (
              <video
                ref={videoRef}
                src={videoSrc}
                poster={posterSrc}
                muted
                playsInline
                preload="auto"
                onLoadedData={() => {
                  setVideoReady(true);
                  if (videoRef.current) {
                    videoRef.current.pause();
                  }
                }}
                onError={() => setVideoFailed(true)}
                className={cn(
                  "h-full w-full object-cover transition-opacity duration-300",
                  videoReady ? "opacity-100" : "opacity-0"
                )}
              />
            )}

            {(!videoReady || videoFailed) && (
              <Image
                src={posterSrc}
                alt={currentBeat.headline}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            )}
          </div>
          <div className="mt-3 flex items-center justify-between px-1 text-xs text-muted-foreground">
            <span>Manufactured in Coonoor, Tamil Nadu</span>
            <span className="font-mono text-accent-text">COD Confirmed</span>
          </div>
        </div>
      </div>
    </section>
  );
}
