import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from "remotion";

const BRAND = {
  primary: "#4D8DC9",
  accent: "#5CB8A5",
  dark: "#1E2A3A",
  darkSurface: "#253347",
  text: "#E8ECF1",
  textMuted: "#8B9BB4",
  white: "#FFFFFF",
};

export const DynamicComposition: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height, durationInFrames } = useVideoConfig();
  const isPortrait = height > width;

  const titleScale = spring({ frame, fps, config: { damping: 15 } });
  const descOpacity = interpolate(frame, [20, 50], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });
  const badgeY = interpolate(frame, [40, 70], [30, 0], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });
  const badgeOpacity = interpolate(frame, [40, 70], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  // Fade out at end
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 30, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Floating orbs
  const orb1X = Math.sin(frame * 0.02) * 60;
  const orb1Y = Math.cos(frame * 0.015) * 40;
  const orb2X = Math.cos(frame * 0.018) * 50;
  const orb2Y = Math.sin(frame * 0.025) * 35;

  const fontSize = isPortrait ? 48 : 64;
  const descSize = isPortrait ? 22 : 28;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(135deg, ${BRAND.dark}, ${BRAND.darkSurface})`,
        opacity: fadeOut,
      }}
    >
      {/* Floating orbs */}
      <div
        style={{
          position: "absolute",
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${BRAND.primary}33, transparent)`,
          top: "20%",
          left: "15%",
          transform: `translate(${orb1X}px, ${orb1Y}px)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 250,
          height: 250,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${BRAND.accent}33, transparent)`,
          bottom: "20%",
          right: "15%",
          transform: `translate(${orb2X}px, ${orb2Y}px)`,
        }}
      />

      {/* Content */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          padding: isPortrait ? 60 : 80,
          textAlign: "center",
        }}
      >
        {/* Title */}
        <div
          style={{
            fontSize,
            fontWeight: 700,
            color: BRAND.white,
            transform: `scale(${titleScale})`,
            lineHeight: 1.2,
            maxWidth: isPortrait ? "90%" : "70%",
          }}
        >
          Dynamic Video
        </div>

        {/* Description placeholder */}
        <div
          style={{
            fontSize: descSize,
            color: BRAND.textMuted,
            marginTop: 24,
            opacity: descOpacity,
            maxWidth: isPortrait ? "85%" : "60%",
            lineHeight: 1.5,
          }}
        >
          This is a dynamic composition scaffold. Replace with your custom
          scenes and animations.
        </div>

        {/* Info badge */}
        <div
          style={{
            marginTop: 48,
            opacity: badgeOpacity,
            transform: `translateY(${badgeY}px)`,
            display: "flex",
            gap: 16,
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {[
            `${width}x${height}`,
            `${fps} fps`,
            `${Math.round(durationInFrames / fps)}s`,
          ].map((label) => (
            <div
              key={label}
              style={{
                padding: "8px 20px",
                borderRadius: 8,
                background: `${BRAND.primary}22`,
                border: `1px solid ${BRAND.primary}44`,
                color: BRAND.primary,
                fontSize: 18,
                fontWeight: 500,
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
