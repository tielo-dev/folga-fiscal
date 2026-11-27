"use client";

import { Player } from "@remotion/player";
import { FolgaWaterline } from "@/remotion/FolgaWaterline";

export function HeroPlayer() {
  return (
    <div className="overflow-hidden rounded-[1.25rem] ring-1 ring-white/10">
      <Player
        component={FolgaWaterline}
        durationInFrames={120}
        compositionWidth={960}
        compositionHeight={420}
        fps={30}
        style={{ width: "100%", aspectRatio: "960 / 420" }}
        controls={false}
        loop
        autoPlay
        acknowledgeRemotionLicense
      />
    </div>
  );
}
