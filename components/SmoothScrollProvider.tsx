"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CallbackModal } from "./CallbackModal";

gsap.registerPlugin(ScrollTrigger);

interface CallbackContextValue {
  openCallback: (defaultProduct?: string) => void;
}

const CallbackContext = createContext<CallbackContextValue>({
  openCallback: () => {},
});

export function useCallbackModal() {
  return useContext(CallbackContext);
}

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<string>("Natural Slim Care");
  const progressRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const openCallback = useCallback((defaultProduct?: string) => {
    if (defaultProduct) {
      setSelectedProduct(defaultProduct);
    }
    setModalOpen(true);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.35,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    const updateProgress = () => {
      if (!progressRef.current) return;
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      progressRef.current.style.transform = `scaleX(${progress})`;
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();

    let refreshTimer = 0;
    const resizeObserver = new ResizeObserver(() => {
      lenis.resize();
      updateProgress();
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 180);
    });
    resizeObserver.observe(document.body);

    return () => {
      window.clearTimeout(refreshTimer);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", updateProgress);
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (modalOpen) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [modalOpen]);

  return (
    <CallbackContext.Provider value={{ openCallback }}>
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-transparent pointer-events-none"
      >
        <div
          ref={progressRef}
          className="h-full w-full origin-left bg-accent transition-transform duration-75"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
      {children}
      <CallbackModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        defaultProduct={selectedProduct}
      />
    </CallbackContext.Provider>
  );
}
