import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND } from "./constants";
import { ScreenshotFrame } from "./ScreenshotFrame";
import { useSceneFade } from "./useSceneFade";
import { useLayout } from "./useLayout";

export const ScenePricing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { isPortrait, fs } = useLayout();
  const titleOpacity = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [0, 12], [25, 0], { extrapolateRight: "clamp" });
  const ssOpacity = interpolate(frame, [10, 25], [0, 1], { extrapolateRight: "clamp" });
  const ssY = interpolate(frame, [10, 30], [80, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const badgeOpacity = interpolate(frame, [50, 65], [0, 1], { extrapolateRight: "clamp" });
  const badgeScale = spring({ frame: Math.max(0, frame - 50), fps, config: { damping: 10, stiffness: 200 } });
  const exitOpacity = useSceneFade(20);

  if (isPortrait) {
    return (
      <AbsoluteFill style={{ backgroundColor: BRAND.dark, opacity: exitOpacity }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", height: "100%", padding: "80px 40px", gap: 40 }}>
          {/* Title */}
          <div style={{ textAlign: "center", opacity: titleOpacity, transform: `translateY(${titleY}px)` }}>
            <div style={{ fontSize: 62 * fs, fontWeight: 900, color: BRAND.white, fontFamily: "system-ui" }}>Simple, Transparent Pricing</div>
          </div>

          {/* Screenshot */}
          <div style={{ opacity: ssOpacity, transform: `translateY(${ssY}px)` }}>
            <ScreenshotFrame src="pricing.png" delay={0} width={950} scale={0.88} />
          </div>

          {/* Price badge */}
          <div style={{ transform: `scale(${badgeScale})`, opacity: badgeOpacity, display: "flex", flexDirection: "column", alignItems: "center", gap: 8, backgroundColor: BRAND.darkSurface2, borderRadius: 24, padding: `${20 * fs}px ${40 * fs}px`, border: `2px solid ${BRAND.accent}40`, boxShadow: `0 12px 40px ${BRAND.dark}60` }}>
            <div style={{ fontSize: 26 * fs, color: BRAND.textMuted, fontFamily: "system-ui", fontWeight: 500 }}>Starting at just</div>
            <div style={{ fontSize: 56 * fs, fontWeight: 900, color: BRAND.white, fontFamily: "system-ui" }}>$89</div>
            <div style={{ fontSize: 26 * fs, color: BRAND.textMuted, fontFamily: "system-ui", fontWeight: 500 }}>/month with a 14-day free trial</div>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.dark, opacity: exitOpacity }}>
      <div style={{ position: "absolute", top: 50, width: "100%", textAlign: "center", opacity: titleOpacity, transform: `translateY(${titleY}px)`, padding: "0 40px" }}>
        <div style={{ fontSize: 62 * fs, fontWeight: 900, color: BRAND.white, fontFamily: "system-ui" }}>Simple, Transparent Pricing</div>
      </div>

      <div style={{ position: "absolute", top: 150, left: "50%", transform: `translateX(-50%) translateY(${ssY}px)`, opacity: ssOpacity }}>
        <ScreenshotFrame src="pricing.png" delay={0} width={1300} scale={0.88} />
      </div>

      <div style={{ position: "absolute", bottom: 60, left: "50%", transform: `translateX(-50%) scale(${badgeScale})`, opacity: badgeOpacity, display: "flex", flexDirection: "row", alignItems: "center", gap: 20, backgroundColor: BRAND.darkSurface2, borderRadius: 24, padding: `${20 * fs}px ${40 * fs}px`, border: `2px solid ${BRAND.accent}40`, boxShadow: `0 12px 40px ${BRAND.dark}60` }}>
        <div style={{ fontSize: 26 * fs, color: BRAND.textMuted, fontFamily: "system-ui", fontWeight: 500 }}>Starting at just</div>
        <div style={{ fontSize: 56 * fs, fontWeight: 900, color: BRAND.white, fontFamily: "system-ui" }}>$89</div>
        <div style={{ fontSize: 26 * fs, color: BRAND.textMuted, fontFamily: "system-ui", fontWeight: 500 }}>/month with a 14-day free trial</div>
      </div>
    </AbsoluteFill>
  );
};
