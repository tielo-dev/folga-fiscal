"use client";

import { useEffect, useState } from "react";
import { WaterlineVisual } from "@/remotion/waterline-visual";

const FPS = 30;
const DURATION = 120;

/**
 * Live hero loop driven by rAF (reliable in browsers / automation).
 * Uses Remotion interpolate/Easing via WaterlineVisual; composition
 * FolgaWaterline stays available for Studio/export.
 */
export function HeroPlayer() {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    let raf = 0;
    const started = performance.now();

    const tick = (now: number) => {
      const elapsedSec = (now - started) / 1000;
      setFrame(Math.floor(elapsedSec * FPS) % DURATION);
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      className="overflow-hidden rounded-[1.25rem] ring-1 ring-ink/20"
      style={{ aspectRatio: "960 / 420" }}
      aria-hidden
    >
      <WaterlineVisual frame={frame} fps={FPS} durationInFrames={DURATION} />
    </div>
  );
}
