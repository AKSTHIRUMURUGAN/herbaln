"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

interface TestimonialLightboxModalProps {
  stories: readonly { src: string; alt: string }[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function TestimonialLightboxModal({
  stories,
  activeIndex,
  onClose,
  onSelectIndex,
}: TestimonialLightboxModalProps) {
  const { lang } = useLanguage();
  const isTa = lang === "ta";
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < stories.length;
  const current = isOpen ? stories[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => closeBtnRef.current?.focus(), 60);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") {
        onSelectIndex((activeIndex - 1 + stories.length) % stories.length);
      }
      if (e.key === "ArrowRight") {
        onSelectIndex((activeIndex + 1) % stories.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, activeIndex, stories.length, onClose, onSelectIndex]);

  return (
    <AnimatePresence>
      {isOpen && current && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/75 p-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label={isTa ? "வாடிக்கையாளர் அனுபவப் படம்" : "Customer testimonial image"}
            data-lenis-prevent
            className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-border bg-surface-elevated shadow-2xl"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-border/60 px-5 py-3.5">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-primary/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-primary tabular-nums">
                  {activeIndex + 1} / {stories.length}
                </span>
                <span className="text-xs font-medium text-muted-foreground">
                  {isTa ? "வாடிக்கையாளர் பகிர்வு" : "Customer Shared Experience"}
                </span>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label={isTa ? "படத்தை மூடு" : "Close popup"}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface text-foreground hover:bg-muted transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Image Container */}
            <div className="relative aspect-square w-full bg-muted/40">
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="(max-width: 640px) 92vw, 512px"
                className="object-contain p-2"
                priority
              />

              {/* Prev / Next Controls */}
              <button
                type="button"
                onClick={() =>
                  onSelectIndex((activeIndex - 1 + stories.length) % stories.length)
                }
                aria-label={isTa ? "முந்தைய படம்" : "Previous testimonial"}
                className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-surface-elevated/90 border border-border text-foreground shadow-md hover:bg-surface-elevated transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onSelectIndex((activeIndex + 1) % stories.length)}
                aria-label={isTa ? "அடுத்த படம்" : "Next testimonial"}
                className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-surface-elevated/90 border border-border text-foreground shadow-md hover:bg-surface-elevated transition-colors"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            {/* Caption */}
            <div className="border-t border-border/60 bg-surface/60 px-5 py-3.5 text-center">
              <p className="text-sm font-medium text-foreground">{current.alt}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
