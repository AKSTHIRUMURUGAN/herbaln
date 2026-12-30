"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import type { ProductReviewsSummary } from "@/lib/data";
import { TestimonialLightboxModal } from "./TestimonialLightboxModal";
import { cn } from "@/lib/utils";

function StarRow({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <div className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => {
        const fill = Math.max(0, Math.min(1, rating - (star - 1)));
        if (fill >= 1) {
          return (
            <Star
              key={star}
              size={size}
              className="fill-[#FFA800] text-[#FFA800]"
              aria-hidden="true"
            />
          );
        }
        if (fill <= 0) {
          return (
            <Star
              key={star}
              size={size}
              className="fill-muted text-muted"
              aria-hidden="true"
            />
          );
        }
        return (
          <span
            key={star}
            className="relative inline-block"
            style={{ width: size, height: size }}
          >
            <Star
              size={size}
              className="fill-muted text-muted"
              aria-hidden="true"
            />
            <span
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${Math.round(fill * 100)}%` }}
            >
              <Star
                size={size}
                className="fill-[#FFA800] text-[#FFA800]"
                aria-hidden="true"
              />
            </span>
          </span>
        );
      })}
    </div>
  );
}

const PREVIEW_CHAR_LIMIT = 260;
const PAGE_SIZE = 10;

export function ProductReviewsSection({
  reviews,
}: {
  reviews: ProductReviewsSummary;
}) {
  const [filter, setFilter] = useState<"all" | "photos">("all");
  const [page, setPage] = useState(1);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const allPhotos = useMemo(() => {
    const photos: { src: string; alt: string }[] = [];
    reviews.items.forEach((item) => {
      item.images?.forEach((src, i) => {
        photos.push({
          src,
          alt: `Customer review photo by ${item.author} (${i + 1})`,
        });
      });
    });
    return photos;
  }, [reviews.items]);

  const photoIndexMap = useMemo(() => {
    const map = new Map<string, number>();
    allPhotos.forEach((p, idx) => map.set(p.src, idx));
    return map;
  }, [allPhotos]);

  const photoReviewsCount = useMemo(
    () => reviews.items.filter((r) => r.images && r.images.length > 0).length,
    [reviews.items]
  );

  const filteredReviews = useMemo(
    () =>
      filter === "photos"
        ? reviews.items.filter((r) => r.images && r.images.length > 0)
        : reviews.items,
    [filter, reviews.items]
  );

  const totalPages = Math.max(1, Math.ceil(filteredReviews.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginatedReviews = useMemo(
    () =>
      filteredReviews.slice(
        (currentPage - 1) * PAGE_SIZE,
        currentPage * PAGE_SIZE
      ),
    [filteredReviews, currentPage]
  );

  const goToPage = (nextPage: number) => {
    const clamped = Math.max(1, Math.min(totalPages, nextPage));
    setPage(clamped);
    document
      .getElementById("reviews-list-top")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleFilterChange = (next: "all" | "photos") => {
    setFilter(next);
    setPage(1);
  };

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="customer-reviews"
      className="border-t border-border bg-surface/50 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-10">
        {/* Heading */}
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
            Verified Customer Feedback
          </p>
          <h2 className="font-serif text-3xl tracking-[-0.02em] text-foreground sm:text-4xl">
            Customer Reviews
          </h2>
          <p className="text-sm text-muted-foreground">
            Individual experiences vary. Customer reviews reflect personal experiences.
          </p>
        </div>

        {/* Summary Card */}
        <div className="grid grid-cols-1 gap-8 rounded-2xl border border-border bg-surface-elevated p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
          {/* Average Rating */}
          <div className="lg:col-span-3 flex flex-col items-start sm:items-center lg:border-r lg:border-border lg:pr-6 space-y-2">
            <span className="font-serif text-5xl font-medium leading-none text-foreground tabular-nums">
              {reviews.averageRating.toFixed(1)}
            </span>
            <StarRow rating={reviews.averageRating} size={20} />
            <p className="text-xs font-medium text-muted-foreground">
              Based on {reviews.totalReviews} reviews
            </p>
          </div>

          {/* Star Breakdown */}
          <div className="lg:col-span-4 space-y-2">
            {reviews.breakdown.map((row) => (
              <div key={row.stars} className="flex items-center gap-3 text-xs">
                <span className="w-11 shrink-0 font-medium text-foreground">
                  {row.stars} Star
                </span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-[#FFA800]"
                    style={{ width: `${row.percentage}%` }}
                  />
                </div>
                <span className="w-7 text-right font-mono text-muted-foreground tabular-nums">
                  {row.count}
                </span>
              </div>
            ))}
          </div>

          {/* Customer Photo Album Strip */}
          {allPhotos.length > 0 && (
            <div className="lg:col-span-5 space-y-2.5 lg:border-l lg:border-border lg:pl-6">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                Customer Photos ({allPhotos.length})
              </p>
              <div className="flex gap-2.5 overflow-x-auto pb-1">
                {allPhotos.map((photo, idx) => (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-border bg-surface transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-ring"
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Filter Tabs */}
        <div id="reviews-list-top" className="scroll-mt-24 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleFilterChange("all")}
              className={cn(
                "rounded-full border px-4 py-2 text-xs font-semibold transition-colors",
                filter === "all"
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-surface-elevated text-foreground hover:bg-muted"
              )}
            >
              All ({reviews.items.length})
            </button>
            <button
              type="button"
              onClick={() => handleFilterChange("photos")}
              className={cn(
                "rounded-full border px-4 py-2 text-xs font-semibold transition-colors",
                filter === "photos"
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-surface-elevated text-foreground hover:bg-muted"
              )}
            >
              With Photos ({photoReviewsCount})
            </button>
          </div>
          <p className="text-xs text-muted-foreground tabular-nums">
            Showing {(currentPage - 1) * PAGE_SIZE + 1}–
            {Math.min(currentPage * PAGE_SIZE, filteredReviews.length)} of{" "}
            {filteredReviews.length}
          </p>
        </div>

        {/* Horizontal Row Review List */}
        <div className="divide-y divide-border border-y border-border bg-surface-elevated rounded-2xl px-5 sm:px-8">
          {paginatedReviews.map((review) => {
            const isLong = review.text.length > PREVIEW_CHAR_LIMIT;
            const isExpanded = Boolean(expandedIds[review.id]);
            const displayText =
              isLong && !isExpanded
                ? `${review.text.slice(0, PREVIEW_CHAR_LIMIT).trimEnd()}…`
                : review.text;

            return (
              <article
                key={review.id}
                className="flex flex-col gap-4 py-6 sm:flex-row sm:items-start sm:gap-10"
              >
                {/* Left Column: Avatar, Name, Date */}
                <div className="flex sm:flex-col items-center sm:items-start justify-between sm:justify-start gap-2 sm:w-52 sm:shrink-0">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary font-mono text-xs font-bold text-primary"
                    >
                      {review.initials}
                    </span>
                    <p className="text-sm font-semibold text-foreground leading-tight">
                      {review.author}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground sm:pl-0">
                    {review.date}
                  </span>
                </div>

                {/* Right Column: Stars, Review Text, Photos */}
                <div className="min-w-0 flex-1 space-y-2.5">
                  <StarRow rating={review.rating} size={14} />

                  <p className="text-sm leading-relaxed text-foreground/90 whitespace-pre-line">
                    {displayText}
                  </p>

                  {isLong && (
                    <button
                      type="button"
                      onClick={() => toggleExpanded(review.id)}
                      className="text-xs font-semibold text-primary hover:underline underline-offset-4"
                    >
                      {isExpanded ? "Show less" : "Read more"}
                    </button>
                  )}

                  {review.images && review.images.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-2">
                      {review.images.map((src, idx) => (
                        <button
                          key={src}
                          type="button"
                          onClick={() => setLightboxIdx(photoIndexMap.get(src) ?? 0)}
                          className="relative h-16 w-16 overflow-hidden rounded-lg border border-border bg-surface transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-ring"
                        >
                          <Image
                            src={src}
                            alt={`Review photo by ${review.author} (${idx + 1})`}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Pagination (10 per page) */}
        {totalPages > 1 && (
          <nav
            aria-label="Reviews pagination"
            className="flex items-center justify-center gap-1.5 pt-2"
          >
            <button
              type="button"
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Previous page"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface-elevated text-foreground transition-colors hover:bg-muted disabled:opacity-40 disabled:pointer-events-none"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => goToPage(num)}
                aria-current={num === currentPage ? "page" : undefined}
                className={cn(
                  "inline-flex h-9 min-w-9 items-center justify-center rounded-full border px-3 text-xs font-semibold tabular-nums transition-colors",
                  num === currentPage
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-surface-elevated text-foreground hover:bg-muted"
                )}
              >
                {num}
              </button>
            ))}

            <button
              type="button"
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="Next page"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface-elevated text-foreground transition-colors hover:bg-muted disabled:opacity-40 disabled:pointer-events-none"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </nav>
        )}
      </div>

      <TestimonialLightboxModal
        stories={allPhotos}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onSelectIndex={(idx) => setLightboxIdx(idx)}
      />
    </section>
  );
}
