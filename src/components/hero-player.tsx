"use client";

/** HyperFrames product film (rendered MP4). */
export function HeroPlayer() {
  return (
    <div className="aspect-video overflow-hidden bg-chalk ring-1 ring-border/60">
      <video
        className="h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/folga-waterline-poster.jpg"
        aria-label="Comparação animada Hoje vs Reforma"
      >
        <source src="/folga-waterline.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
