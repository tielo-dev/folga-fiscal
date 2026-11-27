"use client";

/**
 * Hero loop from the HyperFrames composition in /video (rendered MP4).
 */
export function HeroPlayer() {
  return (
    <div
      className="relative overflow-hidden ring-1 ring-white/10"
      style={{ aspectRatio: "16 / 9" }}
      aria-hidden
    >
      <video
        className="h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/folga-waterline-poster.jpg"
      >
        <source src="/folga-waterline.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
