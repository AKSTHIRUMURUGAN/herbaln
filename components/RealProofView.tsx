"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Headphones,
  MessageCircle,
  Pause,
  PhoneCall,
  Play,
  ShoppingBag,
  Star,
  Video,
  X,
} from "lucide-react";
import { BRAND, PRODUCTS, type ProductReviewItem } from "@/lib/data";
import {
  PROOF_AUDIO,
  PROOF_VIDEOS,
  getProofPhotos,
  getProofReviews,
  type ProofVideoItem,
} from "@/lib/proof";
import { TestimonialLightboxModal } from "./TestimonialLightboxModal";
import { useCallbackModal } from "./SmoothScrollProvider";
import { formatINR, useShop } from "./ShopProvider";
import { cn } from "@/lib/utils";

const PROOF_FROM_KEY = "herbaln-proof-from";

function MiniStars({ rating }: { rating: number }) {
  return (
    <div className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={12}
          className={
            star <= rating
              ? "fill-[#FFA800] text-[#FFA800]"
              : "fill-muted text-muted"
          }
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

function ReviewMarqueeCard({ review }: { review: ProductReviewItem }) {
  return (
    <article className="w-[300px] sm:w-[340px] shrink-0 rounded-2xl border border-border bg-surface-elevated p-5 space-y-3 shadow-2xs">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary font-mono text-[11px] font-bold text-primary"
          >
            {review.initials}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-foreground leading-tight">
              {review.author}
            </p>
            <div className="mt-0.5">
              <MiniStars rating={review.rating} />
            </div>
          </div>
        </div>
        <span className="shrink-0 text-[11px] text-muted-foreground">{review.date}</span>
      </div>

      <p className="text-xs sm:text-[13px] leading-relaxed text-muted-foreground line-clamp-4 whitespace-pre-line">
        {review.text}
      </p>
    </article>
  );
}

function VideoModal({
  videos,
  activeIndex,
  onClose,
  onSelect,
}: {
  videos: ProofVideoItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelect: (idx: number) => void;
}) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < videos.length;
  const current = isOpen ? videos[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => closeBtnRef.current?.focus(), 60);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onSelect((activeIndex - 1 + videos.length) % videos.length);
      if (e.key === "ArrowRight") onSelect((activeIndex + 1) % videos.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, activeIndex, videos.length, onClose, onSelect]);

  return (
    <AnimatePresence>
      {isOpen && current && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111A14]/88 p-4 sm:p-6 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={current.label}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-[360px] sm:max-w-[390px] flex-col gap-3 rounded-3xl border border-white/15 bg-[#111A14] p-3.5 sm:p-4 text-white shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 px-1">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-accent">
                  28-Day Real Journey · {activeIndex + 1} / {videos.length}
                </p>
                <h3 className="font-serif text-lg sm:text-xl font-medium text-white">
                  {current.label}
                </h3>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close video"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative aspect-[9/16] max-h-[68svh] w-full overflow-hidden rounded-2xl bg-black mx-auto">
              <video
                key={current.videoSrc}
                src={current.videoSrc}
                poster={current.posterSrc}
                controls
                autoPlay
                playsInline
                preload="metadata"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex items-center justify-between gap-3 pt-0.5">
              <button
                type="button"
                onClick={() => onSelect((activeIndex - 1 + videos.length) % videos.length)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20"
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </button>
              <button
                type="button"
                onClick={() => onSelect((activeIndex + 1) % videos.length)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function RealProofView() {
  const { openCallback } = useCallbackModal();
  const { buyNow } = useShop();
  const searchParams = useSearchParams();
  const [sourceSlug, setSourceSlug] = useState<string | null>(null);
  const [activeVideoIdx, setActiveVideoIdx] = useState<number | null>(null);
  const [photoFilter, setPhotoFilter] = useState<"all" | "community" | "review">("all");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);
  // introPhase: "small" (masked PROOF small) -> "zoom" (PROOF zooms to reveal full screen) -> "done" (hero visible)
  const [introPhase, setIntroPhase] = useState<"small" | "zoom" | "done">("small");
  const audioRefs = useRef<Record<string, HTMLAudioElement | null>>({});

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setIntroPhase("done");
      return;
    }
    const tZoom = window.setTimeout(() => setIntroPhase("zoom"), 450);
    const tDone = window.setTimeout(() => setIntroPhase("done"), 1900);
    return () => {
      window.clearTimeout(tZoom);
      window.clearTimeout(tDone);
    };
  }, []);

  const introDone = introPhase === "done";

  useEffect(() => {
    const fromParam = searchParams.get("from");
    if (fromParam && PRODUCTS.some((p) => p.slug === fromParam)) {
      setSourceSlug(fromParam);
      try {
        window.sessionStorage.setItem(PROOF_FROM_KEY, fromParam);
      } catch {
        // Ignore storage errors
      }
      return;
    }
    try {
      const saved = window.sessionStorage.getItem(PROOF_FROM_KEY);
      if (saved && PRODUCTS.some((p) => p.slug === saved)) {
        setSourceSlug(saved);
      }
    } catch {
      // Ignore storage errors
    }
  }, [searchParams]);

  const sourceProduct = useMemo(
    () => (sourceSlug ? PRODUCTS.find((p) => p.slug === sourceSlug) ?? null : null),
    [sourceSlug]
  );

  const allPhotos = useMemo(() => getProofPhotos(), []);
  const communityCount = useMemo(
    () => allPhotos.filter((p) => p.category === "community").length,
    [allPhotos]
  );
  const reviewPhotoCount = useMemo(
    () => allPhotos.filter((p) => p.category === "review").length,
    [allPhotos]
  );
  const filteredPhotos = useMemo(
    () =>
      photoFilter === "all"
        ? allPhotos
        : allPhotos.filter((p) => p.category === photoFilter),
    [allPhotos, photoFilter]
  );

  const reviewsData = useMemo(() => getProofReviews(), []);
  const midpoint = Math.ceil(reviewsData.items.length / 2);
  const row1 = useMemo(() => reviewsData.items.slice(0, midpoint), [reviewsData.items, midpoint]);
  const row2 = useMemo(() => reviewsData.items.slice(midpoint), [reviewsData.items, midpoint]);

  const toggleAudio = (id: string) => {
    Object.entries(audioRefs.current).forEach(([key, el]) => {
      if (key !== id && el && !el.paused) el.pause();
    });
    const el = audioRefs.current[id];
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      setPlayingAudioId(id);
    } else {
      el.pause();
      setPlayingAudioId(null);
    }
  };

  return (
    <div className="bg-background overflow-x-clip">
      {/* 1. Hero & Trust Snapshot — Video-Inside-PROOF Zoom Reveal → Full-Bleed Hero */}
      <section className="relative flex min-h-[82svh] sm:min-h-[88svh] flex-col justify-end overflow-hidden border-b border-border bg-black py-16 sm:py-24 text-white">
        {/* Live muted full-bleed background video + moving photo collage */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 overflow-hidden"
        >
          <video
            src="/assets/proof/day-28.mp4"
            poster="/assets/proof/day-28.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="absolute inset-0 h-full w-full object-cover opacity-80"
          />

          {/* Soft moving photo collage blended over video once revealed */}
          <motion.div
            initial={false}
            animate={{ opacity: introDone ? 0.32 : 0.2 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -inset-x-16 -inset-y-12 flex flex-col justify-center gap-4 -rotate-3 scale-105"
          >
            {[0, 1, 2].map((rowIdx) => {
              const rowPhotos = allPhotos.filter((_, i) => i % 3 === rowIdx);
              const doubled = [...rowPhotos, ...rowPhotos, ...rowPhotos];
              return (
                <div
                  key={rowIdx}
                  className={cn(
                    "flex w-max gap-4 motion-reduce:animate-none",
                    rowIdx === 1 ? "animate-marquee-reverse-slow" : "animate-marquee-slow"
                  )}
                >
                  {doubled.map((photo, i) => (
                    <div
                      key={`${rowIdx}-${photo.src}-${i}`}
                      className="relative h-36 w-36 sm:h-44 sm:w-44 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-black/40 shadow-lg"
                    >
                      <Image
                        src={photo.src}
                        alt=""
                        fill
                        sizes="176px"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              );
            })}
          </motion.div>

          {/* Dark botanical scrim for crisp foreground text once mask opens */}
          <motion.div
            initial={false}
            animate={{ opacity: introDone ? 1 : 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 bg-gradient-to-b from-[#111A14]/75 via-[#111A14]/50 to-[#111A14]/88"
          />
        </div>

        {/* True video-inside-text mask: black hides video, white PROOF reveals live video inside letters */}
        <AnimatePresence>
          {!introDone && (
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none select-none absolute inset-0 z-20 flex items-center justify-center bg-black mix-blend-multiply overflow-hidden"
            >
              <motion.span
                initial={{ scale: 0.72 }}
                animate={
                  introPhase === "zoom"
                    ? { scale: 34 }
                    : { scale: 1 }
                }
                transition={
                  introPhase === "zoom"
                    ? { duration: 1.45, ease: [0.65, 0, 0.35, 1] }
                    : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
                }
                style={{ transformOrigin: "54% 50%" }}
                className="font-sans font-black uppercase leading-none tracking-[0.08em] text-white text-[18vw] sm:text-[15vw] lg:text-[13vw] whitespace-nowrap"
              >
                PROOF
              </motion.span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Settled Hero Content */}
        <motion.div
          initial={false}
          animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-12 space-y-10"
        >
          <div className="w-full space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent">
              Real Customer Stories
            </p>
            <h1 className="font-serif text-4xl tracking-[-0.025em] text-white sm:text-5xl lg:text-[3.5rem] leading-[1.08] drop-shadow-sm">
              Real People. Real Journeys.
            </h1>
            <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-white/88">
              Explore day-by-day customer video updates, community-shared photos, and real reviews before you decide. Individual experiences vary — Natural Slim Care is not a magic remedy or an instant solution.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { value: `${reviewsData.averageRating.toFixed(1)} / 5`, label: "Average Rating" },
              { value: `${reviewsData.totalReviews}`, label: "Customer Reviews" },
              { value: `${PROOF_VIDEOS.length}`, label: "Video Stories" },
              { value: `${allPhotos.length}`, label: "Customer Photos" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/20 bg-[#111A14]/65 backdrop-blur-md p-5 space-y-1 shadow-md"
              >
                <p className="font-serif text-2xl sm:text-3xl font-medium text-white tabular-nums">
                  {stat.value}
                </p>
                <p className="text-xs font-medium text-white/75">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 2. Sticky Jump Nav */}
      <div className="sticky top-[4.5rem] z-30 border-b border-border bg-background/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-6 py-3 lg:px-12">
          <a
            href="#proof-videos"
            className="shrink-0 rounded-full border border-border bg-surface-elevated px-4 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            Videos ({PROOF_VIDEOS.length})
          </a>
          {PROOF_AUDIO.length > 0 && (
            <a
              href="#proof-audio"
              className="shrink-0 rounded-full border border-border bg-surface-elevated px-4 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              Audio ({PROOF_AUDIO.length})
            </a>
          )}
          <a
            href="#proof-photos"
            className="shrink-0 rounded-full border border-border bg-surface-elevated px-4 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            Photos ({allPhotos.length})
          </a>
          <a
            href="#proof-reviews"
            className="shrink-0 rounded-full border border-border bg-surface-elevated px-4 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            Reviews ({reviewsData.items.length})
          </a>
        </div>
      </div>

      {/* 3. 28-Day Video Journey Grid */}
      <section id="proof-videos" className="border-b border-border py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-10">
          <div className="w-full space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
              28-Day Video Journey
            </p>
            <h2 className="font-serif text-3xl tracking-[-0.02em] text-foreground sm:text-4xl">
              Watch Day 1 to Day 28
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              Tap any day below to watch the customer update video with full audio controls.
            </p>
          </div>

          <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
            <div className="flex w-max gap-5 animate-marquee hover:[animation-play-state:paused] focus-within:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center">
              {[...PROOF_VIDEOS, ...PROOF_VIDEOS].map((video, idx) => {
                const realIdx = idx % PROOF_VIDEOS.length;
                return (
                  <button
                    key={`${video.id}-${idx}`}
                    type="button"
                    onClick={() => setActiveVideoIdx(realIdx)}
                    aria-hidden={idx >= PROOF_VIDEOS.length ? true : undefined}
                    tabIndex={idx >= PROOF_VIDEOS.length ? -1 : 0}
                    className={cn(
                      "group relative flex aspect-[4/5] w-56 sm:w-64 shrink-0 flex-col justify-between overflow-hidden rounded-2xl border p-4 sm:p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-ring",
                      video.isFinale
                        ? "border-accent bg-[#111A14] text-white shadow-md"
                        : "border-border bg-[#111A14] text-white hover:border-primary/70"
                    )}
                  >
                    <Image
                      src={video.posterSrc}
                      alt={video.label}
                      fill
                      sizes="256px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111A14]/88 via-[#111A14]/20 to-[#111A14]/45"
                    />

                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider",
                          video.isFinale
                            ? "bg-accent text-[#111A14]"
                            : "bg-white/90 text-primary"
                        )}
                      >
                        {video.isFinale ? "Finale" : `Update ${String(realIdx + 1).padStart(2, "0")}`}
                      </span>
                      <Video className="h-4 w-4 text-white/85" aria-hidden="true" />
                    </div>

                    <div className="relative z-10 flex flex-1 items-center justify-center">
                      <span
                        className={cn(
                          "inline-flex h-13 w-13 items-center justify-center rounded-full shadow-lg backdrop-blur-xs transition-transform duration-300 group-hover:scale-110",
                          video.isFinale
                            ? "bg-accent text-[#111A14]"
                            : "bg-white/92 text-primary"
                        )}
                      >
                        <Play className="h-5 w-5 fill-current ml-0.5" aria-hidden="true" />
                      </span>
                    </div>

                    <div className="relative z-10 space-y-0.5">
                      <p className="font-serif text-xl sm:text-2xl font-medium leading-tight text-white">
                        {video.isFinale ? "Day 28" : video.label}
                      </p>
                      <p className="text-xs text-white/80">
                        {video.isFinale ? "Final journey update · Tap to watch" : "Tap to watch video"}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Audio / Voice Notes Section (renders automatically when PROOF_AUDIO has files) */}
      {PROOF_AUDIO.length > 0 && (
        <section id="proof-audio" className="border-b border-border bg-surface/60 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-8">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
                Voice Notes
              </p>
              <h2 className="font-serif text-3xl tracking-[-0.02em] text-foreground sm:text-4xl">
                Hear From Our Customers
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {PROOF_AUDIO.map((audio) => {
                const isPlaying = playingAudioId === audio.id;
                return (
                  <div
                    key={audio.id}
                    className="flex items-center gap-4 rounded-2xl border border-border bg-surface-elevated p-5"
                  >
                    <button
                      type="button"
                      onClick={() => toggleAudio(audio.id)}
                      aria-label={isPlaying ? `Pause ${audio.title}` : `Play ${audio.title}`}
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"
                    >
                      {isPlaying ? (
                        <Pause className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Play className="h-4 w-4 fill-current ml-0.5" aria-hidden="true" />
                      )}
                    </button>
                    <div className="min-w-0 flex-1 space-y-1">
                      <p className="truncate text-sm font-semibold text-foreground">{audio.title}</p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{audio.duration}</span>
                        <span>·</span>
                        <span>{audio.language}</span>
                      </div>
                    </div>
                    <audio
                      ref={(el) => {
                        audioRefs.current[audio.id] = el;
                      }}
                      src={audio.src}
                      onEnded={() => setPlayingAudioId(null)}
                      preload="none"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 5. Customer Photos Wall (28 existing images) */}
      <section id="proof-photos" className="border-b border-border bg-surface/50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-8">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
              Customer Photos
            </p>
            <h2 className="font-serif text-3xl tracking-[-0.02em] text-foreground sm:text-4xl">
              Shared Results & Routine Updates
            </h2>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {[
                { key: "all" as const, label: `All (${allPhotos.length})` },
                { key: "community" as const, label: `Community Shares (${communityCount})` },
                { key: "review" as const, label: `Review Photos (${reviewPhotoCount})` },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => {
                    setPhotoFilter(tab.key);
                    setLightboxIdx(null);
                  }}
                  className={cn(
                    "rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors",
                    photoFilter === tab.key
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-surface-elevated text-foreground hover:bg-muted"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
            <div className="flex w-max gap-5 animate-marquee hover:[animation-play-state:paused] focus-within:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center">
              {[...filteredPhotos, ...filteredPhotos].map((photo, idx) => {
                const realIdx = idx % filteredPhotos.length;
                return (
                  <button
                    key={`${photo.src}-${idx}`}
                    type="button"
                    onClick={() => setLightboxIdx(realIdx)}
                    aria-hidden={idx >= filteredPhotos.length ? true : undefined}
                    tabIndex={idx >= filteredPhotos.length ? -1 : 0}
                    className="group relative w-56 sm:w-64 shrink-0 overflow-hidden rounded-xl border border-border bg-surface-elevated focus-visible:outline-2 focus-visible:outline-ring"
                  >
                    <div className="relative aspect-square w-full overflow-hidden">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="256px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Dual-Row Reviews Marquee (all 48 reviews) */}
      <section id="proof-reviews" className="border-b border-border py-16 sm:py-24 space-y-10">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
              Written Feedback
            </p>
            <h2 className="font-serif text-3xl tracking-[-0.02em] text-foreground sm:text-4xl">
              {reviewsData.averageRating.toFixed(1)}★ from {reviewsData.totalReviews} Reviews
            </h2>
            <p className="text-sm text-muted-foreground">
              Hover or tap any row to pause and read. Individual experiences vary.
            </p>
          </div>
          <Link
            href="/products/naturalslimcare#customer-reviews"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary hover:underline underline-offset-4"
          >
            Read all {reviewsData.items.length} reviews
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="space-y-5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
          <div className="flex w-max gap-4 animate-marquee-slow hover:[animation-play-state:paused] focus-within:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:px-6">
            {[...row1, ...row1].map((review, idx) => (
              <ReviewMarqueeCard key={`r1-${review.id}-${idx}`} review={review} />
            ))}
          </div>

          <div className="flex w-max gap-4 animate-marquee-reverse-slow hover:[animation-play-state:paused] focus-within:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:px-6">
            {[...row2, ...row2].map((review, idx) => (
              <ReviewMarqueeCard key={`r2-${review.id}-${idx}`} review={review} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Confidence CTA */}
      <section
        className={cn(
          "bg-primary py-16 sm:py-20 text-primary-foreground",
          sourceProduct && "pb-32 sm:pb-28"
        )}
      >
        <div className="mx-auto max-w-4xl px-6 text-center space-y-6 lg:px-12">
          <h2 className="font-serif text-3xl sm:text-4xl font-medium">
            Still Have Questions? Talk Before You Decide.
          </h2>
          <p className="mx-auto max-w-xl text-sm sm:text-base text-primary-foreground/85">
            Your request is an enquiry, not an order. Speak with our product expert first and proceed only when you feel confident.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => openCallback(sourceProduct?.name ?? "Natural Slim Care")}
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-primary transition-transform hover:-translate-y-0.5"
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              Request a Call
            </button>
            <a
              href={`${BRAND.whatsappUrl}&text=${encodeURIComponent(
                `Hello Herbal N, I saw your Real Proof page and would like to ask a question about ${sourceProduct?.name ?? "Natural Slim Care"}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/35 px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Ask on WhatsApp
            </a>
            <Link
              href={`/products/${sourceProduct?.slug ?? "naturalslimcare"}`}
              className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/35 px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
            >
              Explore {sourceProduct?.name ?? "Natural Slim Care"}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Sticky Source-Product Buy Now Bar */}
      <AnimatePresence>
        {sourceProduct && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-4 left-4 right-20 z-30 sm:bottom-6 sm:left-1/2 sm:right-auto sm:-translate-x-1/2"
          >
            <div className="flex items-center gap-3 rounded-2xl border border-border bg-surface-elevated/95 p-2.5 sm:px-4 sm:py-3 shadow-2xl backdrop-blur-md">
              <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-border bg-surface">
                <Image
                  src={sourceProduct.transparentImage || sourceProduct.posterImage || "/assets/nsc.png"}
                  alt={sourceProduct.name}
                  fill
                  sizes="44px"
                  className="object-contain p-0.5"
                />
              </div>

              <div className="min-w-0 flex-1 pr-1 sm:pr-4">
                <p className="truncate text-xs sm:text-sm font-semibold text-foreground leading-tight">
                  {sourceProduct.name}
                </p>
                <p className="text-[11px] text-muted-foreground tabular-nums">
                  {formatINR(sourceProduct.price)} · COD Available
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <Link
                  href={`/products/${sourceProduct.slug}`}
                  aria-label={`Back to ${sourceProduct.name}`}
                  className="hidden sm:inline-flex items-center gap-1 rounded-full border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-muted"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Product
                </Link>
                <button
                  type="button"
                  onClick={() => buyNow(sourceProduct.slug, 1)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 sm:px-5 sm:py-2.5 text-xs font-semibold text-primary-foreground shadow-sm transition-transform hover:-translate-y-0.5"
                >
                  <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                  Buy Now
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <VideoModal
        videos={PROOF_VIDEOS}
        activeIndex={activeVideoIdx}
        onClose={() => setActiveVideoIdx(null)}
        onSelect={(idx) => setActiveVideoIdx(idx)}
      />

      <TestimonialLightboxModal
        stories={filteredPhotos}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onSelectIndex={(idx) => setLightboxIdx(idx)}
      />
    </div>
  );
}
