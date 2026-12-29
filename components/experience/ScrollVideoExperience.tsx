"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDown, Languages, Volume2, VolumeX } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { getUiCopy } from "@/lib/i18n";
import { startVideoWithAutoAudio } from "@/lib/videoAudio";
import { cn } from "@/lib/utils";

// Tracks within the SPA session so the opening video plays on initial site open,
// not on subsequent client-side redirects back to the homepage.
let hasShownOpeningVideo = false;

export function ScrollVideoExperience({
  desktopWebmSrc = "/video_open.webm",
  mobileWebmSrc = "/video_open.webm",
  desktopFirstFrame = "/assets/opening-first-frame.jpg",
  desktopLastFrame = "/assets/opening-last-frame.jpg",
  mobileFirstFrame = "/assets/opening-first-frame.jpg",
  mobileLastFrame = "/assets/opening-last-frame.jpg",
}: {
  desktopWebmSrc?: string;
  mobileWebmSrc?: string;
  desktopFirstFrame?: string;
  desktopLastFrame?: string;
  mobileFirstFrame?: string;
  mobileLastFrame?: string;
}) {
  const { lang, hasChosenLanguage, chooseLanguage, hydrated } = useLanguage();
  const ui = getUiCopy(lang);

  const videoRef = useRef<HTMLVideoElement>(null);
  const cleanupAudioRef = useRef<(() => void) | null>(null);
  const [docked, setDocked] = useState(() => hasShownOpeningVideo);
  const showLanguagePrompt = docked && hydrated && !hasChosenLanguage;
  const [isMobile, setIsMobile] = useState(false);
  const [activeWebmSrc, setActiveWebmSrc] = useState<string | null>(null);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobileViewport = window.matchMedia("(max-width: 767px)").matches;
    setReducedMotion(prefersReduced);
    setIsMobile(mobileViewport);

    if (hasShownOpeningVideo || prefersReduced) {
      hasShownOpeningVideo = true;
      setDocked(true);
      return;
    }

    const targetWebm = mobileViewport ? mobileWebmSrc : desktopWebmSrc;
    setActiveWebmSrc(targetWebm);

    let objectUrl: string | null = null;
    let cancelled = false;

    const loadCachedVideo = async () => {
      try {
        if ("caches" in window) {
          const cache = await caches.open("herbaln-media-v1");
          const cached = await cache.match(targetWebm);
          if (cached && !cancelled) {
            const blob = await cached.blob();
            objectUrl = URL.createObjectURL(blob);
            setActiveWebmSrc(objectUrl);
            if (videoRef.current) {
              videoRef.current.load();
              videoRef.current.play().catch(() => {});
            }
          } else {
            const res = await fetch(targetWebm);
            if (res.ok) {
              await cache.put(targetWebm, res);
            }
          }
        }
      } catch {
        // Fallback silently to direct URL
      }
    };

    loadCachedVideo();

    const onScrollOrWheel = () => {
      hasShownOpeningVideo = true;
      setDocked(true);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (["ArrowDown", "PageDown", " ", "End"].includes(e.key)) {
        hasShownOpeningVideo = true;
        setDocked(true);
      }
    };
    window.addEventListener("wheel", onScrollOrWheel, { once: true, passive: true });
    window.addEventListener("touchmove", onScrollOrWheel, { once: true, passive: true });
    window.addEventListener("scroll", onScrollOrWheel, { once: true, passive: true });
    window.addEventListener("keydown", onKeyDown, { once: true });

    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      window.removeEventListener("wheel", onScrollOrWheel);
      window.removeEventListener("touchmove", onScrollOrWheel);
      window.removeEventListener("scroll", onScrollOrWheel);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [desktopWebmSrc, mobileWebmSrc]);

  const lockLastFrameAndDock = () => {
    hasShownOpeningVideo = true;
    const video = videoRef.current;
    if (video) {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        video.currentTime = video.duration;
      }
      video.pause();
    }
    setDocked(true);
  };

  const toggleAudio = () => {
    cleanupAudioRef.current?.();
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
      if (!nextMuted) {
        videoRef.current.volume = 1;
        videoRef.current.play().catch(() => {});
      }
    }
  };

  useEffect(() => {
    return () => {
      cleanupAudioRef.current?.();
    };
  }, []);

  const firstFrameSrc = isMobile ? mobileFirstFrame : desktopFirstFrame;
  const lastFrameSrc = isMobile ? mobileLastFrame : desktopLastFrame;

  return (
    <section
      id="hero-section"
      className="relative w-full overflow-hidden border-b border-border bg-[#111A14] min-h-[calc(100svh-4.5rem)] lg:h-[calc(100svh-4.5rem)] lg:min-h-[560px]"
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

        {!reducedMotion && !videoFailed && !docked && activeWebmSrc && (
          <video
            key={activeWebmSrc}
            ref={videoRef}
            muted={isMuted}
            playsInline
            preload="auto"
            poster={firstFrameSrc}
            onPlaying={() => {
              hasShownOpeningVideo = true;
              setVideoPlaying(true);
            }}
            onCanPlay={() => {
              if (videoRef.current && videoRef.current.paused && !docked) {
                cleanupAudioRef.current?.();
                cleanupAudioRef.current = startVideoWithAutoAudio(videoRef.current, setIsMuted);
              }
            }}
            onEnded={lockLastFrameAndDock}
            onError={() => {
              hasShownOpeningVideo = true;
              setVideoFailed(true);
              setDocked(true);
            }}
            className={cn(
              "absolute inset-0 h-full w-full object-cover transition-opacity duration-300",
              videoPlaying ? "opacity-100" : "opacity-0"
            )}
          >
            <source src={activeWebmSrc} type="video/webm" />
          </video>
        )}

        {!docked && (
          <div className="absolute bottom-6 right-6 z-10 flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleAudio}
              aria-pressed={!isMuted}
              aria-label={isMuted ? "Play video audio" : "Mute video audio"}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#111A14]/65 backdrop-blur-md px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#111A14]/90"
            >
              {isMuted ? (
                <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Volume2 className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              )}
              <span>
                {isMuted
                  ? lang === "ta"
                    ? "ஒலி இயக்கு"
                    : "Sound On"
                  : lang === "ta"
                  ? "ஒலி நிறுத்து"
                  : "Mute"}
              </span>
            </button>
            <button
              type="button"
              onClick={lockLastFrameAndDock}
              className="rounded-full border border-white/25 bg-[#111A14]/65 backdrop-blur-md px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#111A14]/90"
            >
              {ui.hero.skipToHero}
            </button>
          </div>
        )}
      </motion.div>

      {/* Editorial scrims (fade in over the full-bleed final frame once docked) */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ opacity: docked ? 1 : 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#111A14]/85 via-[#111A14]/50 to-[#111A14]/10"
      />
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ opacity: docked ? 1 : 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#111A14]/72 via-transparent to-transparent"
      />

      {/* Post-Video Language Selector (appears once right after video docks if not yet chosen) */}
      <AnimatePresence>
        {showLanguagePrompt && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 z-30 flex items-center justify-center bg-[#111A14]/55 px-6 backdrop-blur-xs"
            role="region"
            aria-label="Language selection"
          >
            <div className="w-full max-w-md rounded-3xl border border-white/20 bg-[#111A14]/90 p-6 sm:p-8 text-center text-white shadow-2xl backdrop-blur-md space-y-6">
              <div className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-accent">
                <Languages className="h-5 w-5" aria-hidden="true" />
              </div>

              <div className="space-y-1.5">
                <h2 className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-white">
                  Choose your language
                </h2>
                <p className="text-sm text-white/80">உங்கள் விருப்ப மொழியைத் தேர்ந்தெடுக்கவும்</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => chooseLanguage("en")}
                  className="inline-flex flex-col items-center justify-center rounded-2xl border border-white/25 bg-white px-4 py-4 text-primary shadow-sm transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span className="text-base font-bold">English</span>
                  <span className="text-[11px] text-muted-foreground">Continue in English</span>
                </button>

                <button
                  type="button"
                  onClick={() => chooseLanguage("ta")}
                  className="inline-flex flex-col items-center justify-center rounded-2xl border border-white/25 bg-primary px-4 py-4 text-white shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span className="text-base font-bold">தமிழ்</span>
                  <span className="text-[11px] text-white/80">தமிழில் தொடரவும்</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Foreground Hero copy layered over the full-bleed final frame */}
      <motion.div
        initial={false}
        animate={docked ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.75, delay: docked ? 0.15 : 0, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 flex h-full w-full flex-col justify-end px-6 py-8 sm:px-10 sm:py-12 lg:px-16 lg:py-14"
      >
        <div className="w-full space-y-6">
          <div className="max-w-xl lg:max-w-[50%] space-y-4">
            <h1 className="font-serif text-3xl leading-[1.08] tracking-[-0.025em] text-white sm:text-5xl lg:text-[3.5rem] xl:text-[4rem]">
              {ui.hero.headline}
            </h1>

            <div className="space-y-2.5">
              {ui.hero.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm leading-relaxed text-white/85 sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="flex w-full flex-col gap-3 border-t border-white/20 pt-3.5 sm:flex-row sm:items-center sm:justify-between lg:pr-16">
            <p className="text-xs font-medium tracking-[0.01em] text-white/95 sm:text-[13px]">
              {ui.hero.closingLine}
            </p>
            <Link
              href="#inside-the-blend"
              className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs text-white/80 transition-colors hover:text-white"
            >
              {ui.hero.scrollToExplore}
              <ArrowDown className="h-3.5 w-3.5 animate-bounce motion-reduce:animate-none" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
