"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { getLocalizedCatalog } from "@/lib/data.ta";
import { getUiCopy } from "@/lib/i18n";
import { useLanguage } from "@/components/LanguageProvider";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface StoryBeat {
  number: string;
  title: string;
  description: string;
  isResult?: boolean;
}

function progressToBeatIndex(p: number): number {
  if (p < 0.14) return 0;
  if (p < 0.29) return 1;
  if (p < 0.44) return 2;
  if (p < 0.59) return 3;
  if (p < 0.74) return 4;
  if (p < 0.88) return 5;
  return 6;
}

export function BenefitsScrollVideo({
  desktopSrc = "/slim_care_benefits_desktop.webm",
  mobileSrc = "/slim_care_benefits_mobile.webm",
  firstFrameSrc = "/assets/benefits-first-frame.jpg",
  lastFrameSrc = "/assets/benefits-last-frame.jpg",
}: {
  desktopSrc?: string;
  mobileSrc?: string;
  firstFrameSrc?: string;
  lastFrameSrc?: string;
}) {
  const { lang } = useLanguage();
  const ui = getUiCopy(lang);
  const catalog = getLocalizedCatalog(lang);
  const storyBeats: StoryBeat[] = [
    ...catalog.slimCareBodyBenefits.map((b) => ({
      number: b.number,
      title: b.title,
      description: b.description,
    })),
    {
      number: "07",
      title: ui.benefitsVideo.resultTitle,
      description: catalog.slimCareResultPillars.join(" · "),
      isResult: true,
    },
  ];

  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const targetProgressRef = useRef(0);
  const lerpedProgressRef = useRef(0);

  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [mediaSrc, setMediaSrc] = useState<string | null>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [activeBeatIdx, setActiveBeatIdx] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobileViewport = window.matchMedia("(max-width: 767px)").matches;
    setReducedMotion(prefersReduced);
    setIsMobile(mobileViewport);

    if (prefersReduced) return;

    const targetUrl = mobileViewport ? mobileSrc : desktopSrc;
    setMediaSrc(targetUrl);

    let objectUrl: string | null = null;
    let cancelled = false;

    const preloadAsBlob = async () => {
      try {
        if ("caches" in window) {
          const cache = await caches.open("herbaln-media-v1");
          const cached = await cache.match(targetUrl);
          if (cached && !cancelled) {
            const blob = await cached.blob();
            objectUrl = URL.createObjectURL(blob);
            setMediaSrc(objectUrl);
            return;
          }
          const res = await fetch(targetUrl);
          if (res.ok && !cancelled) {
            await cache.put(targetUrl, res.clone());
            const blob = await res.blob();
            objectUrl = URL.createObjectURL(blob);
            setMediaSrc(objectUrl);
          }
        }
      } catch {
        // Keep direct URL fallback
      }
    };

    preloadAsBlob();

    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [desktopSrc, mobileSrc]);

  // GSAP ScrollTrigger pin + rAF lerped playhead scrubber
  useEffect(() => {
    if (reducedMotion || videoFailed) return;
    const stage = stageRef.current;
    if (!stage || !stage.isConnected) return;

    let rafId = 0;
    let lastIdx = -1;

    const tick = () => {
      const target = targetProgressRef.current;
      const current = lerpedProgressRef.current;
      const diff = target - current;

      if (Math.abs(diff) >= 0.0004) {
        const next = current + diff * 0.22;
        lerpedProgressRef.current = Math.abs(target - next) < 0.0004 ? target : next;

        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${lerpedProgressRef.current})`;
        }

        const idx = progressToBeatIndex(lerpedProgressRef.current);
        if (idx !== lastIdx) {
          lastIdx = idx;
          setActiveBeatIdx(idx);
        }

        const video = videoRef.current;
        if (
          video &&
          video.readyState >= 2 &&
          Number.isFinite(video.duration) &&
          video.duration > 0 &&
          !video.seeking
        ) {
          const desiredTime = Math.min(
            video.duration - 0.04,
            Math.max(0, lerpedProgressRef.current * video.duration)
          );
          const deadband = isMobile ? 0.02 : 0.008;
          if (Math.abs(desiredTime - video.currentTime) > deadband) {
            video.currentTime = desiredTime;
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: stage,
        start: isMobile ? "top 74px" : "top 76px",
        end: () => (isMobile ? "+=1100" : "+=1800"),
        pin: true,
        anticipatePin: 1,
        refreshPriority: 10,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          targetProgressRef.current = self.progress;
        },
      });
    }, stage);

    ScrollTrigger.sort();
    ScrollTrigger.refresh();

    return () => {
      window.cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, [isMobile, reducedMotion, videoFailed]);

  if (reducedMotion || videoFailed) {
    return (
      <div className="space-y-8">
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-border bg-[#111A14]">
          <Image
            src={lastFrameSrc}
            alt="Natural Slim Care — A Lighter, Healthier You"
            fill
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
          />
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {catalog.slimCareBodyBenefits.map((benefit) => (
            <div
              key={benefit.number}
              className="rounded-xl border border-border bg-surface-elevated p-6 space-y-2.5"
            >
              <span className="font-mono text-xs font-medium text-accent-text">
                {benefit.number}
              </span>
              <h3 className="font-serif text-xl font-medium text-foreground">{benefit.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const activeBeat = storyBeats[activeBeatIdx] ?? storyBeats[0];

  return (
    <div ref={stageRef} id="how-it-works-stage">
      {/* Full-Width Cinema Stage (fits cleanly inside viewport below sticky header on mobile & desktop) */}
      <div className="flex h-[calc(100svh-5.5rem)] min-h-[480px] max-h-[720px] flex-col overflow-hidden rounded-2xl border border-border bg-[#111A14] shadow-md sm:block sm:h-auto sm:min-h-0 sm:max-h-none sm:rounded-3xl">
        <div className="relative flex-1 min-h-0 w-full overflow-hidden bg-[#111A14] sm:flex-none sm:h-[calc(100svh-6rem)] sm:max-h-[660px]">
          <Image
            src={firstFrameSrc}
            alt="Natural Slim Care morning routine"
            fill
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
          />

          {mediaSrc && (
            <video
              key={mediaSrc}
              ref={videoRef}
              src={mediaSrc}
              poster={firstFrameSrc}
              muted
              playsInline
              preload="auto"
              onLoadedData={() => setVideoReady(true)}
              onError={() => setVideoFailed(true)}
              className={cn(
                "absolute inset-0 h-full w-full object-cover transition-opacity duration-300",
                videoReady ? "opacity-100" : "opacity-0"
              )}
            />
          )}

          {/* Top-right compact counter & live scrub bar */}
          <div className="absolute right-4 top-4 z-10 flex items-center gap-2.5 rounded-full bg-[#111A14]/60 px-3 py-1.5 backdrop-blur-xs sm:right-6 sm:top-6">
            <span className="font-mono text-[11px] font-semibold text-white tabular-nums">
              {activeBeat.isResult ? ui.benefitsVideo.theResult : `${activeBeat.number} / 06`}
            </span>
            <div className="h-1 w-16 sm:w-24 overflow-hidden rounded-full bg-white/25">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left bg-accent"
                style={{ transform: "scaleX(0)" }}
              />
            </div>
          </div>

          {/* Feathered Scrim (sm+ only — keeps mobile 16:9 completely clear) */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden sm:block absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-[#111A14]/90 via-[#111A14]/45 to-transparent"
          />

          {/* Desktop/Tablet Editorial Story Subtitle Overlay */}
          <div
            aria-live="polite"
            className="hidden sm:flex absolute inset-x-0 bottom-0 z-10 flex-col justify-end px-8 pb-7 pt-16 lg:px-12 lg:pb-9"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeBeat.number}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-2xl space-y-2"
              >
                <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                  {activeBeat.isResult ? (
                    <>
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      {ui.benefitsVideo.theResult}
                    </>
                  ) : (
                    `${ui.benefitsVideo.benefitOf} ${activeBeat.number} ${ui.benefitsVideo.ofTotal}`
                  )}
                </p>
                <h3 className="font-serif text-3xl lg:text-[2.75rem] leading-[1.08] tracking-[-0.02em] text-white">
                  {activeBeat.title}
                </h3>
                <p className="max-w-xl text-sm lg:text-base leading-relaxed text-white/85">
                  {activeBeat.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile Story Band (anchored at bottom of full-height mobile card, centered) */}
        <div
          aria-live="polite"
          className="shrink-0 sm:hidden border-t border-white/10 bg-[#111A14] px-5 py-6 text-center text-white"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`m-${activeBeat.number}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto max-w-md space-y-1.5"
            >
              <p className="inline-flex items-center justify-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                {activeBeat.isResult ? (
                  <>
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    {ui.benefitsVideo.theResult}
                  </>
                ) : (
                  `${ui.benefitsVideo.benefitOf} ${activeBeat.number} ${ui.benefitsVideo.ofTotal}`
                )}
              </p>
              <h3 className="font-serif text-2xl leading-[1.12] text-white">
                {activeBeat.title}
              </h3>
              <p className="text-sm leading-relaxed text-white/80">
                {activeBeat.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom 7-Segment Chapter Hairline */}
        <div className="shrink-0 grid grid-cols-7 gap-px bg-white/10">
          {storyBeats.map((beat, idx) => {
            const passed = idx <= activeBeatIdx;
            const current = idx === activeBeatIdx;
            return (
              <div
                key={beat.number}
                className={cn(
                  "h-1.5 transition-colors duration-300",
                  current ? "bg-accent" : passed ? "bg-leaf" : "bg-white/15"
                )}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
