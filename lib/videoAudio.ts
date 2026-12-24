"use client";

/**
 * Attempts unmuted autoplay first; if blocked by browser autoplay policy,
 * falls back cleanly to muted autoplay and returns a cleanup function
 * that unmutes on the user's first pointer/key interaction.
 */
export function startVideoWithAutoAudio(
  video: HTMLVideoElement,
  onMuteChange: (muted: boolean) => void
): () => void {
  let cleaned = false;

  const detachUnlock = () => {
    window.removeEventListener("pointerdown", unlockAudio);
    window.removeEventListener("keydown", unlockAudio);
  };

  const unlockAudio = () => {
    if (cleaned) return;
    video.muted = false;
    video.volume = 1;
    video
      .play()
      .then(() => {
        if (!cleaned) onMuteChange(false);
      })
      .catch(() => {});
    detachUnlock();
  };

  video.muted = false;
  video.volume = 1;
  video
    .play()
    .then(() => {
      if (!cleaned) onMuteChange(false);
    })
    .catch(() => {
      if (cleaned) return;
      video.muted = true;
      onMuteChange(true);
      video.play().catch(() => {});
      window.addEventListener("pointerdown", unlockAudio, { once: true, passive: true });
      window.addEventListener("keydown", unlockAudio, { once: true });
    });

  return () => {
    cleaned = true;
    detachUnlock();
  };
}
