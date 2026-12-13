"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

export function RoutineVideoCard({
  src = "/wd.webm",
  posterSrc = "/assets/natural-slim-care-call-first.jpg",
  caption = "Morning & night lukewarm water routine",
}: {
  src?: string;
  posterSrc?: string;
  caption?: string;
}) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    <div className="mx-auto w-full max-w-[290px] sm:max-w-[310px] lg:mx-0">
      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl border border-border bg-[#111A14] shadow-sm">
        {reducedMotion ? (
          <Image
            src={posterSrc}
            alt={caption}
            fill
            sizes="310px"
            className="object-cover"
          />
        ) : (
          <video
            src={src}
            poster={posterSrc}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className="h-full w-full object-cover"
          />
        )}
      </div>
      <p className="mt-2.5 text-center lg:text-left text-xs text-muted-foreground">{caption}</p>
    </div>
  );
}
