import { Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { staticFile } from "remotion";
import { BRAND } from "./constants";

type ScreenshotFrameProps = {
  src: string;
  delay?: number;
  scale?: number;
  rotate?: number;
  x?: number;
  y?: number;
  width?: number;
};

/**
 * A website screenshot displayed in a browser-like frame
 * with entrance animation and subtle shadow/glow.
 */
export const ScreenshotFrame: React.FC<ScreenshotFrameProps> = ({
  src,
  delay = 0,
  scale: baseScale = 1,
  rotate = 0,
  x = 0,
  y = 0,
  width = 800,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - delay);
  const enterScale = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 100 },
  });
  const opacity = interpolate(localFrame, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Subtle float
  const floatY = Math.sin((frame + delay) * 0.03) * 4;

  return (
    <div
      style={{
        opacity,
        transform: `translate(${x}px, ${y + floatY}px) scale(${enterScale * baseScale}) rotate(${rotate}deg)`,
        transformOrigin: "center center",
        width,
        borderRadius: 12,
        overflow: "hidden",
        boxShadow: `0 20px 60px rgba(0,0,0,0.5), 0 0 30px ${BRAND.primary}15`,
        border: `1px solid ${BRAND.primary}25`,
      }}
    >
      {/* Browser chrome bar */}
      <div
        style={{
          backgroundColor: "#1a1f2e",
          padding: "8px 14px",
          display: "flex",
          alignItems: "center",
          gap: 6,
          borderBottom: `1px solid ${BRAND.primary}15`,
        }}
      >
        <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#EF4444" }} />
        <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#F59E0B" }} />
        <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#22C55E" }} />
        <div
          style={{
            marginLeft: 12,
            flex: 1,
            backgroundColor: "#0f1219",
            borderRadius: 6,
            padding: "4px 12px",
            fontSize: 11,
            color: BRAND.textMuted,
            fontFamily: "monospace",
          }}
        >
          bookednow.ai
        </div>
      </div>

      {/* Screenshot */}
      <Img
        src={staticFile(`assets/screenshots/${src}`)}
        style={{ width: "100%", display: "block" }}
      />
    </div>
  );
};
