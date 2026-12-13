"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PRODUCTS } from "@/lib/data";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const CONVERGENCE_BEATS = [
  {
    step: "01",
    eyebrow: "Botanical Origin",
    headline: "Eight listed ingredients.",
    body: "Kadukkai, Mudakathan, Kuppaimeni, Athimadhuram, Milagu, Thippili, Inji, and Indhuppu—each measured and declared on the label.",
  },
  {
    step: "02",
    eyebrow: "Visual Storytelling",
    headline: "One carefully presented formulation.",
    body: "Every botanical component is brought together in a balanced 100 g traditional blend—without hidden fillers or proprietary mystery.",
  },
  {
    step: "03",
    eyebrow: "The Real Product",
    headline: "Meet Natural Slim Care.",
    body: "Explore the formulation, understand the directions, and speak with our team before deciding on a Cash on Delivery order.",
  },
] as const;

export function ScrollVideoExperience({
  videoSrc = "/media/hero-scroll.mp4",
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
        end: isDesktop ? "+=180%" : "+=80%",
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
          video.currentTime += diff * 0.25;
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

  const currentBeat = CONVERGENCE_BEATS[activeBeat];

  return (
    <section
      id="ingredient-convergence"
      ref={sectionRef}
      className="relative border-b border-border bg-surface py-16 sm:py-24 lg:min-h-screen lg:flex lg:items-center"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-12 lg:gap-14 lg:px-12">
        <div className="lg:col-span-5 space-y-6">
          <div className="flex items-center gap-2">
            {CONVERGENCE_BEATS.map((beat, idx) => (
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
          </div>

          <div className="space-y-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
              {currentBeat.step} · {currentBeat.eyebrow}
            </p>
            <h2 className="font-serif text-3xl leading-[1.1] tracking-[-0.02em] text-foreground sm:text-4xl lg:text-5xl">
              {currentBeat.headline}
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">{currentBeat.body}</p>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {PRODUCTS[0].ingredients.map((ing, idx) => (
              <span
                key={ing.name}
                className={cn(
                  "rounded-full border px-3 py-1 text-xs font-medium transition-colors duration-300",
                  activeBeat === 0 && idx < 4
                    ? "border-primary bg-secondary text-primary"
                    : activeBeat === 1
                    ? "border-primary/40 bg-background text-foreground"
                    : "border-border bg-background text-muted-foreground"
                )}
              >
                {ing.name} · {ing.quantity}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-surface-elevated shadow-sm">
            {!videoFailed && (
              <video
                ref={videoRef}
                src={videoSrc}
                poster={posterSrc}
                muted
                playsInline
                preload="metadata"
                onLoadedMetadata={() => setVideoReady(true)}
                onError={() => setVideoFailed(true)}
                className={cn(
                  "h-full w-full object-cover transition-opacity duration-300",
                  videoReady ? "opacity-100" : "opacity-0"
                )}
              />
            )}

            {(!videoReady || videoFailed) && (
              <Image
                src={
                  activeBeat === 1
                    ? "/assets/natural-slim-care-benefits.jpg"
                    : "/assets/natural-slim-care-call-first.jpg"
                }
                alt={currentBeat.headline}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-contain p-3 transition-all duration-500"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
