import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { WaterlineVisual } from "./waterline-visual";

/** Remotion composition — same visual as the live hero loop. */
export function FolgaWaterline() {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  return (
    <AbsoluteFill>
      <WaterlineVisual
        frame={frame}
        fps={fps}
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
}
