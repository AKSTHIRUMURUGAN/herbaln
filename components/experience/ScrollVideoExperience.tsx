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

  const lockLastFrameAndDock = () => {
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
      className="relative w-full overflow-hidden border-b border-border bg-[#111A14] h-[calc(100svh-4.5rem)] min-h-[560px]"
    >
      {/* Full-bleed video / final frame covering the entire Hero section */}
      <motion.div
        layout
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "overflow-hidden bg-[#111A14]",
          !docked ? "fixed inset-0 z-50 h-screen w-screen" : "absolute inset-0 h-full w-full"
        )}
      >
        <Image
          src={posterSrc}
          alt="Herbal N — Natural Slim Care"
          fill
          sizes="100vw"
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
            onEnded={lockLastFrameAndDock}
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
            onClick={lockLastFrameAndDock}
            className="absolute bottom-6 right-6 z-10 rounded-full border border-white/25 bg-[#111A14]/65 backdrop-blur-md px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#111A14]/90"
          >
            Skip to Hero →
          </button>
        )}
      </motion.div>

      {/* Editorial scrims (fade in over the full-bleed final frame once docked) */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ opacity: docked ? 1 : 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#111A14]/82 via-[#111A14]/45 to-[#111A14]/10"
      />
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ opacity: docked ? 1 : 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#111A14]/65 via-transparent to-transparent"
      />

      {/* Foreground Hero copy layered over the full-bleed final frame */}
      <motion.div
        initial={false}
        animate={docked ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.75, delay: docked ? 0.15 : 0, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 mx-auto flex h-full max-w-7xl flex-col justify-end px-6 py-10 sm:py-14 lg:px-12"
      >
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-5">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-xs px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-white">
              <ShieldCheck className="h-3.5 w-3.5 text-accent" />
              Trust-First Herbal Wellness · COD Only
            </p>

            <h1 className="font-serif text-[2.4rem] leading-[1.06] tracking-[-0.025em] text-white sm:text-5xl lg:text-[4.25rem]">
              Wellness begins with understanding.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              Discover the ingredients, explore the product and make your choice with clarity. A
              conversation is an enquiry, not an order.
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
          </div>

          <div className="flex items-center justify-between gap-4 text-xs text-white/80 lg:flex-col lg:items-end">
            <span>Coonoor, Tamil Nadu · COD Confirmed</span>
            <Link
              href="#botanical-origin"
              className="inline-flex items-center gap-1.5 font-mono hover:text-white transition-colors"
            >
              Scroll to explore
              <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
