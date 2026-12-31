import { CUSTOMER_STORIES, PRODUCTS, type ProductReviewItem } from "./data";

export interface ProofVideoItem {
  id: string;
  day: number;
  label: string;
  fileName: string;
  driveFileId: string;
  videoSrc: string;
  posterSrc: string;
  isFinale?: boolean;
}

export interface ProofAudioItem {
  id: string;
  title: string;
  duration: string;
  language: "EN" | "தமிழ்";
  src: string;
}

export interface ProofPhotoItem {
  src: string;
  alt: string;
  category: "community" | "review";
}

function makeVideo(day: number, driveFileId: string, isFinale = false): ProofVideoItem {
  return {
    id: `day-${day}`,
    day,
    label: isFinale ? `Day ${day} · Final Result` : `Day ${day}`,
    fileName: `Day ${day}.mp4`,
    driveFileId,
    videoSrc: `/assets/proof/day-${day}.mp4`,
    posterSrc: `/assets/proof/day-${day}.jpg`,
    isFinale,
  };
}

export const PROOF_VIDEOS: ProofVideoItem[] = [
  makeVideo(1, "1N8pXissDZZgLNfzYd_iR1P8qq-ZsGCGt"),
  makeVideo(2, "1u60opEMkC8LwVt7chpUvpXAS5L1GlYWL"),
  makeVideo(3, "1blm692KXtpO9I5lTNwK_NTZgruXbFILB"),
  makeVideo(4, "1nXlcBGUT9IG_cXfPvipjfmCGmhQCL97n"),
  makeVideo(5, "1uvlmCqYdJ1OxHYBw_yFtQoI6ogBg4H9x"),
  makeVideo(6, "1v619op583-IAuKDfk80dSQKy-p_PKbsH"),
  makeVideo(7, "1fFZmhNgcIGezd-bMp1oTDdq6xVn2UaNp"),
  makeVideo(8, "1L2LMPYYf6E6HwOe1G4uGnav__6XQRsqs"),
  makeVideo(9, "1kEtVdFnN4uJl3bFPfobn_LCjCY-nNteZ"),
  makeVideo(10, "1sJJG55cVdeQiN6f02_NQViyzZqHkDlXu"),
  makeVideo(11, "1yTJjRwArcVf_xvNl7SsZRmyaF_E6UYHp"),
  makeVideo(28, "1ftcHJWXJhIiVWbWG954Yer4mrCr1qh-z", true),
];

// Add customer voice-note audio files here (e.g. /assets/proof/audio/voice-1.mp3)
export const PROOF_AUDIO: ProofAudioItem[] = [];

export function getProofPhotos(): ProofPhotoItem[] {
  const seen = new Set<string>();
  const photos: ProofPhotoItem[] = [];

  for (const story of CUSTOMER_STORIES) {
    if (!seen.has(story.src)) {
      seen.add(story.src);
      photos.push({ src: story.src, alt: story.alt, category: "community" });
    }
  }

  const reviewItems = PRODUCTS[0].reviewsSummary?.items ?? [];
  for (const review of reviewItems) {
    review.images?.forEach((src, idx) => {
      if (!seen.has(src)) {
        seen.add(src);
        photos.push({
          src,
          alt: `Customer review photo by ${review.author} (${idx + 1})`,
          category: "review",
        });
      }
    });
  }

  return photos;
}

export function getProofReviews(): {
  averageRating: number;
  totalReviews: number;
  items: ProductReviewItem[];
} {
  const summary = PRODUCTS[0].reviewsSummary;
  return {
    averageRating: summary?.averageRating ?? 4.7,
    totalReviews: summary?.totalReviews ?? 0,
    items: summary?.items ?? [],
  };
}
