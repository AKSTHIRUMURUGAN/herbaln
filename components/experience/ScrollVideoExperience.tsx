"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowDown, ArrowRight, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export function ScrollVideoExperience({
  videoSrc = "/open_video.mp4",
  posterSrc = "/assets/natural-slim-care-call-first.jpg",
}: {
  videoSrc?: string;
  posterSrc?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [docked, setDocked] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReducedMotion(prefersReduced);
    if (prefersReduced) {
      setDocked(true);
      return;
    }

    const video = videoRef.current;
    if (video) {
      const p = video.play();
      if (p !== undefined) {
        p.catch(() => {
          setDocked(true);
        });
      }
    }

    // If user scrolls before video ends, smoothly dock the frame into the Hero
    const onScrollOrWheel = () => {
      setDocked(true);
    };
    window.addEventListener("wheel", onScrollOrWheel, { once: true, passive: true });
    window.addEventListener("touchmove", onScrollOrWheel, { once: true, passive: true });

    return () => {
      window.removeEventListener("wheel", onScrollOrWheel);
      window.removeEventListener("touchmove", onScrollOrWheel);
    };
  }, []);

  const handleVideoEnded = () => {
    const video = videoRef.current;
    if (video) {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        video.currentTime = video.duration;
      }
      video.pause();
    }
    setDocked(true);
  };

  const handleSkip = () => {
    const video = videoRef.current;
    if (video) {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        video.currentTime = video.duration;
      }
      video.pause();
    }
    setDocked(true);
  };

  return (
    <section
      id="hero-section"
      className="relative border-b border-border bg-background py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-14 lg:px-12">
        {/* Hero Copy (reveals smoothly as the final frame docks) */}
        <motion.div
          initial={false}
          animate={docked ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.75, delay: docked ? 0.2 : 0, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 space-y-6"
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
            <ShieldCheck className="h-3.5 w-3.5 text-leaf" />
            Trust-First Herbal Wellness · COD Only
          </p>

          <h1 className="font-serif text-[2.5rem] leading-[1.06] tracking-[-0.025em] text-foreground sm:text-5xl lg:text-[4.25rem]">
            Wellness begins with understanding.
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Discover the ingredients, explore the product and make your choice with clarity. A
            conversation is an enquiry, not an order.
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

          <div className="flex items-center justify-between pt-2 text-xs text-muted-foreground">
            <span>Manufactured in Coonoor, Tamil Nadu · COD Confirmed</span>
            <Link
              href="#botanical-origin"
              className="inline-flex items-center gap-1 font-mono text-primary hover:underline"
            >
              Scroll
              <ArrowDown className="h-3.5 w-3.5" />
            </Link>
          </div>
        </motion.div>

        {/* Video Stage: Full-screen while playing, glides down & sticks in Hero on final frame */}
        <div className="lg:col-span-6">
          <div className="relative aspect-[16/10] w-full">
            <motion.div
              layout
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "overflow-hidden bg-[#111A14]",
                !docked
                  ? "fixed inset-0 z-50 h-screen w-screen rounded-none"
                  : "relative h-full w-full rounded-2xl border border-border shadow-md"
              )}
            >
              <Image
                src={posterSrc}
                alt="Herbal N — Natural Slim Care"
                fill
                sizes={!docked ? "100vw" : "(max-width: 1024px) 100vw, 50vw"}
                className="object-cover"
                priority
              />

              {!reducedMotion && !videoFailed && (
                <video
                  ref={videoRef}
                  src={videoSrc}
                  poster={posterSrc}
                  autoPlay
                  muted
                  playsInline
                  preload="auto"
                  onCanPlay={() => setVideoReady(true)}
                  onEnded={handleVideoEnded}
                  onError={() => {
                    setVideoFailed(true);
                    setDocked(true);
                  }}
                  className={cn(
                    "absolute inset-0 h-full w-full object-cover transition-opacity duration-500",
                    videoReady ? "opacity-100" : "opacity-0"
                  )}
                />
              )}

              {!docked && (
                <button
                  type="button"
                  onClick={handleSkip}
                  className="absolute bottom-6 right-6 z-10 rounded-full border border-white/25 bg-[#111A14]/65 backdrop-blur-md px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#111A14]/90"
                >
                  Skip to Hero →
                </button>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
