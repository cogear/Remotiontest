import { AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { staticFile } from "remotion";
import { BRAND } from "./constants";
import { useSceneFade } from "../bookednow/useSceneFade";
import { useLayout } from "../bookednow/useLayout";

export const SceneIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { isPortrait, sc, fs } = useLayout();

  const logoScale = spring({ frame, fps, config: { damping: 12, stiffness: 100 } });
  const logoOpacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: "clamp" });
  const taglineOpacity = interpolate(frame, [35, 50], [0, 1], { extrapolateRight: "clamp" });
  const taglineY = interpolate(frame, [35, 50], [30, 0], { extrapolateRight: "clamp" });
  const badgeOpacity = interpolate(frame, [60, 75], [0, 1], { extrapolateRight: "clamp" });
  const badgeScale = spring({ frame: Math.max(0, frame - 60), fps, config: { damping: 10, stiffness: 200 } });

  const orb1X = Math.sin(frame * 0.02) * 80 * sc;
  const orb1Y = Math.cos(frame * 0.015) * 60 * sc;
  const orb2X = Math.cos(frame * 0.018) * 100 * sc;
  const orb2Y = Math.sin(frame * 0.025) * 50 * sc;
  const exitOpacity = useSceneFade(20);

  if (isPortrait) {
    return (
      <AbsoluteFill style={{ backgroundColor: BRAND.dark, justifyContent: "center", alignItems: "center", opacity: exitOpacity }}>
        {/* Floating orbs */}
        <div style={{ position: "absolute", width: 600 * sc, height: 600 * sc, borderRadius: "50%", background: `radial-gradient(circle, ${BRAND.primary}40, transparent)`, transform: `translate(${orb1X}px, ${orb1Y}px)`, top: 50 * sc, left: 150 * sc, filter: "blur(80px)" }} />
        <div style={{ position: "absolute", width: 500 * sc, height: 500 * sc, borderRadius: "50%", background: `radial-gradient(circle, ${BRAND.accent}35, transparent)`, transform: `translate(${orb2X}px, ${orb2Y}px)`, bottom: 50 * sc, right: 200 * sc, filter: "blur(80px)" }} />

        <div style={{ opacity: logoOpacity, transform: `scale(${logoScale})`, display: "flex", flexDirection: "column", alignItems: "center", gap: 50 }}>
          <Img src={staticFile("assets/bookednow-logo.png")} style={{ width: 500, objectFit: "contain" }} />
          <div style={{ opacity: badgeOpacity, transform: `scale(${badgeScale})`, background: `${BRAND.accent}20`, border: `2px solid ${BRAND.accent}50`, borderRadius: 40, padding: "14px 36px", fontSize: 30 * fs, color: BRAND.accent, fontFamily: "system-ui, sans-serif", fontWeight: 600, letterSpacing: 2 }}>
            Agent Integration
          </div>
          <div style={{ opacity: taglineOpacity, transform: `translateY(${taglineY}px)`, fontSize: 42 * fs, color: BRAND.textMuted, fontFamily: "system-ui, sans-serif", textAlign: "center", fontWeight: 500, padding: "0 40px" }}>
            Smart Offers That Convert Callers to Customers
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.dark, justifyContent: "center", alignItems: "center", opacity: exitOpacity }}>
      {/* Floating orbs */}
      <div style={{ position: "absolute", width: 600 * sc, height: 600 * sc, borderRadius: "50%", background: `radial-gradient(circle, ${BRAND.primary}40, transparent)`, transform: `translate(${orb1X}px, ${orb1Y}px)`, top: 50 * sc, left: 150 * sc, filter: "blur(80px)" }} />
      <div style={{ position: "absolute", width: 500 * sc, height: 500 * sc, borderRadius: "50%", background: `radial-gradient(circle, ${BRAND.accent}35, transparent)`, transform: `translate(${orb2X}px, ${orb2Y}px)`, bottom: 50 * sc, right: 200 * sc, filter: "blur(80px)" }} />

      <div style={{ opacity: logoOpacity, transform: `scale(${logoScale})`, display: "flex", flexDirection: "column", alignItems: "center", gap: 40 * sc }}>
        <Img src={staticFile("assets/bookednow-logo.png")} style={{ width: 500 * sc, objectFit: "contain" }} />
        <div style={{ opacity: badgeOpacity, transform: `scale(${badgeScale})`, background: `${BRAND.accent}20`, border: `2px solid ${BRAND.accent}50`, borderRadius: 40 * sc, padding: `${14 * sc}px ${36 * sc}px`, fontSize: 30 * fs, color: BRAND.accent, fontFamily: "system-ui, sans-serif", fontWeight: 600, letterSpacing: 2 }}>
          Agent Integration
        </div>
      </div>

      <div style={{ position: "absolute", bottom: 180 * sc, opacity: taglineOpacity, transform: `translateY(${taglineY}px)`, fontSize: 42 * fs, color: BRAND.textMuted, fontFamily: "system-ui, sans-serif", textAlign: "center", fontWeight: 500 }}>
        Smart Offers That Convert Callers to Customers
      </div>
    </AbsoluteFill>
  );
};
