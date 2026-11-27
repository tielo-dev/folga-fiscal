import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

/** Hero loop: cash float waterline falling as reform/split bites. */
export function FolgaWaterline() {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const progress = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const level = interpolate(progress, [0, 0.35, 0.7, 1], [78, 78, 42, 48], {
    extrapolateRight: "clamp",
  });

  const labelOpacity = interpolate(frame, [0, 0.6 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const deltaOpacity = interpolate(frame, [0.55 * fps, 1.1 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const wave = Math.sin(frame / 8) * 1.2;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0B1320",
        fontFamily: "Public Sans, system-ui, sans-serif",
        overflow: "hidden",
      }}
    >
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 70% 20%, rgba(15,138,126,0.28), transparent 60%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          left: 40,
          top: 36,
          opacity: labelOpacity,
          color: "#F0F3F6",
        }}
      >
        <div
          style={{
            fontSize: 14,
            letterSpacing: "0.04em",
            color: "#9AA7B5",
            marginBottom: 8,
          }}
        >
          Folga de caixa no mês
        </div>
        <div
          style={{
            fontFamily: "Syne, system-ui, sans-serif",
            fontSize: 42,
            fontWeight: 700,
            lineHeight: 1,
          }}
        >
          R$ {(82000 - progress * 26500).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ".")}
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          right: 40,
          top: 42,
          opacity: deltaOpacity,
          textAlign: "right",
          color: "#F0B429",
          fontSize: 18,
          fontWeight: 600,
        }}
      >
        −R$ 26.500
        <div style={{ color: "#9AA7B5", fontSize: 13, fontWeight: 400, marginTop: 4 }}>
          após IBS/CBS + split
        </div>
      </div>

      {/* Tank */}
      <div
        style={{
          position: "absolute",
          left: 40,
          right: 40,
          bottom: 48,
          height: 160,
          borderRadius: 18,
          border: "1px solid rgba(240,243,246,0.14)",
          overflow: "hidden",
          background: "rgba(255,255,255,0.03)",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: `${level + wave}%`,
            background:
              "linear-gradient(180deg, rgba(15,138,126,0.95) 0%, rgba(10,90,84,0.98) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 20,
            bottom: 18,
            color: "#F0F3F6",
            fontSize: 13,
            opacity: 0.9,
          }}
        >
          nível de folga
        </div>
      </div>
    </AbsoluteFill>
  );
}
