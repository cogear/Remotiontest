import { AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND } from "./constants";
import { staticFile } from "remotion";
import { useSceneFade } from "./useSceneFade";
import { useLayout } from "./useLayout";

export const SceneIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { isPortrait, sc, fs } = useLayout();

  const logoScale = spring({ frame, fps, config: { damping: 12, stiffness: 100 } });
  const logoOpacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: "clamp" });
  const taglineOpacity = interpolate(frame, [40, 60], [0, 1], { extrapolateRight: "clamp" });
  const taglineY = interpolate(frame, [40, 60], [30, 0], { extrapolateRight: "clamp" });
  const badgeOpacity = interpolate(frame, [70, 85], [0, 1], { extrapolateRight: "clamp" });
  const badgeScale = spring({ frame: Math.max(0, frame - 70), fps, config: { damping: 10, stiffness: 200 } });
  const orb1X = Math.sin(frame * 0.02) * 80 * sc;
  const orb1Y = Math.cos(frame * 0.015) * 60 * sc;
  const orb2X = Math.cos(frame * 0.018) * 100 * sc;
  const orb2Y = Math.sin(frame * 0.025) * 50 * sc;
  const exitOpacity = useSceneFade(20);

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.dark, justifyContent: "center", alignItems: "center", opacity: exitOpacity }}>
      <div style={{ position: "absolute", width: 600 * sc, height: 600 * sc, borderRadius: "50%", background: `radial-gradient(circle, ${BRAND.primary}40, transparent)`, transform: `translate(${orb1X}px, ${orb1Y}px)`, top: "5%", left: "10%", filter: "blur(80px)" }} />
      <div style={{ position: "absolute", width: 500 * sc, height: 500 * sc, borderRadius: "50%", background: `radial-gradient(circle, ${BRAND.accent}35, transparent)`, transform: `translate(${orb2X}px, ${orb2Y}px)`, bottom: "5%", right: "10%", filter: "blur(80px)" }} />

      <div style={{ opacity: logoOpacity, transform: `scale(${logoScale})`, display: "flex", flexDirection: "column", alignItems: "center", gap: isPortrait ? 50 : 40 }}>
        <Img src={staticFile("assets/bookednow-logo.png")} style={{ width: isPortrait ? 420 : 550, objectFit: "contain" }} />
        <div style={{ opacity: badgeOpacity, transform: `scale(${badgeScale})`, background: `${BRAND.primary}20`, border: `2px solid ${BRAND.primary}50`, borderRadius: 40, padding: `${14 * fs}px ${36 * fs}px`, fontSize: 30 * fs, color: BRAND.primary, fontFamily: "system-ui, sans-serif", fontWeight: 600, letterSpacing: 2 }}>
          AI-Powered Voice Booking
        </div>
        {isPortrait && (
          <div style={{ opacity: taglineOpacity, transform: `translateY(${taglineY}px)`, fontSize: 42 * fs, color: BRAND.textMuted, fontFamily: "system-ui, sans-serif", textAlign: "center", fontWeight: 500, padding: "0 40px", marginTop: 20 }}>
            Your AI Receptionist That Never Sleeps
          </div>
        )}
      </div>

      {!isPortrait && (
        <div style={{ position: "absolute", bottom: 180, opacity: taglineOpacity, transform: `translateY(${taglineY}px)`, fontSize: 42 * fs, color: BRAND.textMuted, fontFamily: "system-ui, sans-serif", textAlign: "center", fontWeight: 500, padding: "0 40px" }}>
          Your AI Receptionist That Never Sleeps
        </div>
      )}
    </AbsoluteFill>
  );
};
