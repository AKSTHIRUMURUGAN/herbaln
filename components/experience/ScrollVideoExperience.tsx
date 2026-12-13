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
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReducedMotion(prefersReduced);

    if (prefersReduced || !videoRef.current) return;

    const video = videoRef.current;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Autoplay blocked by browser policy; poster remains visible cleanly
      });
    }
  }, []);

  const handleVideoEnded = () => {
    const video = videoRef.current;
    if (!video) return;
    if (Number.isFinite(video.duration) && video.duration > 0) {
      video.currentTime = video.duration;
    }
    video.pause();
  };

  return (
    <section
      id="hero-section"
      className="relative w-full overflow-hidden border-b border-border bg-[#111A14] h-[calc(100svh-4.5rem)] min-h-[540px]"
    >
      {/* Poster layer for instant first paint before video is ready */}
      <Image
        src={posterSrc}
        alt="Herbal N — Natural Slim Care"
        fill
        sizes="100vw"
        className="object-cover"
        priority
      />

      {/* Opening video: plays once smoothly and holds on the final frame */}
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
          onError={() => setVideoFailed(true)}
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ease-out",
            videoReady ? "opacity-100" : "opacity-0"
          )}
        />
      )}

      {/* Editorial gradient scrim for crisp WCAG contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#111A14]/80 via-[#111A14]/45 to-[#111A14]/10"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#111A14]/65 via-transparent to-transparent"
      />

      {/* Foreground hero copy */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-6 py-10 sm:py-14 lg:px-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl space-y-5"
          >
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
          </motion.div>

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
      </div>
    </section>
  );
}
