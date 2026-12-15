"use client";

import React, { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

type Edge = "left" | "right" | "top" | "bottom";

function getEntryEdge(e: React.MouseEvent<HTMLDivElement>): Edge {
  const rect = e.currentTarget.getBoundingClientRect();
  if (!rect.width || !rect.height) return "left";
  const x = (e.clientX - rect.left - rect.width / 2) * (rect.height / rect.width);
  const y = e.clientY - rect.top - rect.height / 2;
  const raw = Math.round((Math.atan2(y, x) * (180 / Math.PI) + 180) / 90 + 3);
  const dir = Number.isFinite(raw) ? ((raw % 4) + 4) % 4 : 3;
  return (["top", "right", "bottom", "left"] as const)[dir] ?? "left";
}

// Opposite offset where the incoming image enters from
const OPPOSITE_OFFSET: Record<Edge, { enter: string; exitPrimary: string }> = {
  left: { enter: "translate-x-full translate-y-0", exitPrimary: "-translate-x-full translate-y-0" },
  right: { enter: "-translate-x-full translate-y-0", exitPrimary: "translate-x-full translate-y-0" },
  top: { enter: "translate-x-0 translate-y-full", exitPrimary: "translate-x-0 -translate-y-full" },
  bottom: { enter: "translate-x-0 -translate-y-full", exitPrimary: "translate-x-0 translate-y-full" },
};

interface ProductHoverImageProps {
  primarySrc: string;
  secondarySrc?: string;
  alt: string;
  direction?: "ltr" | "rtl";
  sizes?: string;
  className?: string;
}

export function ProductHoverImage({
  primarySrc,
  secondarySrc,
  alt,
  direction = "ltr",
  sizes = "(max-width: 768px) 100vw, 45vw",
  className,
}: ProductHoverImageProps) {
  const fallbackEdge: Edge = direction === "ltr" ? "left" : "right";
  const [hovered, setHovered] = useState(false);
  const [edge, setEdge] = useState<Edge>(fallbackEdge);
  const [instantReset, setInstantReset] = useState(false);

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!secondarySrc) return;
    const detected = getEntryEdge(e);
    setInstantReset(true);
    setEdge(detected);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setInstantReset(false);
        setHovered(true);
      });
    });
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!secondarySrc) return;
    setEdge(getEntryEdge(e));
    setHovered(false);
  };

  const offset = OPPOSITE_OFFSET[edge] ?? OPPOSITE_OFFSET[fallbackEdge];

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-surface",
        className
      )}
    >
      <Image
        src={primarySrc}
        alt={alt}
        fill
        sizes={sizes}
        className={cn(
          "object-cover motion-reduce:transition-none",
          instantReset
            ? "transition-none"
            : "transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          hovered && secondarySrc ? offset.exitPrimary : "translate-x-0 translate-y-0"
        )}
      />

      {secondarySrc && (
        <Image
          src={secondarySrc}
          alt={`${alt} — alternate view`}
          fill
          sizes={sizes}
          className={cn(
            "object-cover motion-reduce:transition-none",
            instantReset
              ? "transition-none"
              : "transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
            hovered ? "translate-x-0 translate-y-0" : offset.enter
          )}
        />
      )}
    </div>
  );
}
