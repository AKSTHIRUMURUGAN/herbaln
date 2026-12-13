"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowRight, ShieldCheck } from "lucide-react";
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
        start: "top 72px",
        end: isDesktop ? "+=220%" : "+=90%",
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
      className="relative w-full overflow-hidden border-b border-border bg-[#111A14] h-[calc(100svh-4.5rem)] min-h-[540px]"
    >
      {/* Full-bleed video attached directly to header */}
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
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-500",
            videoReady ? "opacity-100" : "opacity-0"
          )}
        />
      )}

      {(!videoReady || videoFailed) && (
        <Image
          src={posterSrc}
          alt={currentBeat.headline}
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
      )}

      {/* Editorial gradient scrim for crisp WCAG contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#111A14]/85 via-[#111A14]/50 to-[#111A14]/15"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#111A14]/70 via-transparent to-transparent"
      />

      {/* Foreground scroll-linked storytelling content */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-between px-6 py-10 sm:py-14 lg:px-12">
        <div className="flex items-center gap-2">
          {HERO_SCROLL_BEATS.map((beat, idx) => (
            <button
              key={beat.step}
              type="button"
              onClick={() => setActiveBeat(idx)}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                activeBeat === idx ? "w-10 bg-accent" : "w-4 bg-white/35 hover:bg-white/60"
              )}
              aria-label={`View stage ${beat.step}: ${beat.headline}`}
            />
          ))}
          <span className="ml-2 font-mono text-[11px] text-white/75">
            {currentBeat.step} / 03
          </span>
        </div>

        <div className="max-w-2xl space-y-5">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-xs px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-white">
            <ShieldCheck className="h-3.5 w-3.5 text-accent" />
            {currentBeat.eyebrow}
          </p>

          <h1 className="font-serif text-[2.4rem] leading-[1.06] tracking-[-0.025em] text-white sm:text-5xl lg:text-[4.25rem]">
            {currentBeat.headline}
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
            {currentBeat.body}
          </p>

          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
            <Link
              href="/products/naturalslimcare"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-primary transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Explore Natural Slim Care
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="#why-herbaln"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-xs px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Why HerbalN
            </Link>
          </div>

          <div className="hidden sm:flex flex-wrap gap-1.5 pt-1">
            {PRODUCTS[0].ingredients.map((ing) => (
              <span
                key={ing.name}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors duration-300",
                  activeBeat === 1
                    ? "border-accent bg-accent/20 text-white"
                    : "border-white/20 bg-white/10 text-white/80"
                )}
              >
                {ing.name} · {ing.quantity}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-white/75">
          <span>Manufactured in Coonoor, Tamil Nadu · COD Confirmed</span>
          <span className="inline-flex items-center gap-1.5 font-mono">
            Scroll to reveal
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
          </span>
        </div>
      </div>
    </section>
  );
}
