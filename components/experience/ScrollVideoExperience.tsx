"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowDown, ArrowRight, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export function ScrollVideoExperience({
  webmSrc = "/video_open.webm",
  mp4Src = "/open_video.mp4",
  firstFrameSrc = "/assets/opening-first-frame.jpg",
  lastFrameSrc = "/assets/opening-last-frame.jpg",
}: {
  webmSrc?: string;
  mp4Src?: string;
  firstFrameSrc?: string;
  lastFrameSrc?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [docked, setDocked] = useState(false);
  const [resolvedWebmSrc, setResolvedWebmSrc] = useState(webmSrc);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReducedMotion(prefersReduced);
    if (prefersReduced) {
      setDocked(true);
      return;
    }

    let objectUrl: string | null = null;
    let cancelled = false;

    const loadCachedVideo = async () => {
      try {
        if ("caches" in window) {
          const cache = await caches.open("herbaln-media-v1");
          const cached = await cache.match(webmSrc);
          if (cached && !cancelled) {
            const blob = await cached.blob();
            objectUrl = URL.createObjectURL(blob);
            setResolvedWebmSrc(objectUrl);
            if (videoRef.current) {
              videoRef.current.load();
              videoRef.current.play().catch(() => {});
            }
          } else {
            const res = await fetch(webmSrc);
            if (res.ok) {
              await cache.put(webmSrc, res);
            }
          }
        }
      } catch {
        // Fallback silently to direct <source> URL
      }
    };

    loadCachedVideo();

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
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      window.removeEventListener("wheel", onScrollOrWheel);
      window.removeEventListener("touchmove", onScrollOrWheel);
    };
  }, [webmSrc]);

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
      {/* Full-bleed opening video covering the entire Hero section */}
      <motion.div
        layout
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "overflow-hidden bg-[#111A14]",
          !docked ? "fixed inset-0 z-50 h-screen w-screen" : "absolute inset-0 h-full w-full"
        )}
      >
        {/* Exact first frame while loading; exact last frame once docked/reduced-motion/failed */}
        <Image
          src={docked || reducedMotion || videoFailed ? lastFrameSrc : firstFrameSrc}
          alt="Herbal N — Natural Slim Care"
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />

        {!reducedMotion && !videoFailed && !docked && (
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            preload="auto"
            poster={firstFrameSrc}
            onPlaying={() => setVideoPlaying(true)}
            onCanPlay={() => {
              if (videoRef.current && videoRef.current.paused && !docked) {
                videoRef.current.play().catch(() => {});
              }
            }}
            onEnded={lockLastFrameAndDock}
            onError={() => {
              setVideoFailed(true);
              setDocked(true);
            }}
            className={cn(
              "absolute inset-0 h-full w-full object-cover transition-opacity duration-300",
              videoPlaying ? "opacity-100" : "opacity-0"
            )}
          >
            <source src={resolvedWebmSrc} type="video/webm" />
            <source src={mp4Src} type="video/mp4" />
          </video>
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
