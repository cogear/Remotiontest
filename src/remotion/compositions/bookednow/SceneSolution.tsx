import { AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { staticFile } from "remotion";
import { BRAND } from "./constants";
import { ScreenshotFrame } from "./ScreenshotFrame";
import { useSceneFade } from "./useSceneFade";
import { useLayout } from "./useLayout";

export const SceneSolution: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { isPortrait, fs } = useLayout();

  const flashOpacity = interpolate(frame, [0, 8, 20], [0.8, 0.8, 0], { extrapolateRight: "clamp" });
  const logoScale = spring({ frame: Math.max(0, frame - 5), fps, config: { damping: 10, stiffness: 150 } });
  const logoOpacity = interpolate(frame, [5, 20], [0, 1], { extrapolateRight: "clamp" });
  const headOpacity = interpolate(frame, [30, 50], [0, 1], { extrapolateRight: "clamp" });
  const headY = interpolate(frame, [30, 50], [40, 0], { extrapolateRight: "clamp" });
  const subOpacity = interpolate(frame, [55, 70], [0, 1], { extrapolateRight: "clamp" });
  const screenshotX = interpolate(frame, [80, 110], [400, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const screenshotOpacity = interpolate(frame, [80, 100], [0, 1], { extrapolateRight: "clamp" });
  const glowPulse = Math.sin(frame * 0.06) * 0.3 + 0.7;
  const orb1X = Math.sin(frame * 0.02) * 60;
  const orb1Y = Math.cos(frame * 0.018) * 40;
  const exitOpacity = useSceneFade(25);

  if (isPortrait) {
    return (
      <AbsoluteFill style={{ backgroundColor: BRAND.dark, opacity: exitOpacity }}>
        <AbsoluteFill style={{ backgroundColor: BRAND.primary, opacity: flashOpacity }} />
        <div style={{ position: "absolute", width: 500, height: 500, borderRadius: "50%", background: `radial-gradient(circle, ${BRAND.primary}25, transparent)`, top: "30%", left: "50%", transform: `translate(calc(-50% + ${orb1X}px), calc(-50% + ${orb1Y}px))`, filter: "blur(60px)" }} />

        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", height: "100%", padding: "80px 50px", gap: 40, textAlign: "center" }}>
          <div style={{ opacity: logoOpacity, transform: `scale(${logoScale})`, position: "relative" }}>
            <div style={{ position: "absolute", inset: -30, borderRadius: "50%", background: `radial-gradient(circle, ${BRAND.primary}${Math.round(glowPulse * 40).toString(16).padStart(2, "0")}, transparent)`, filter: "blur(20px)" }} />
            <Img src={staticFile("assets/bookednow-logo.png")} style={{ width: 300, objectFit: "contain", position: "relative" }} />
          </div>

          <div style={{ opacity: headOpacity, transform: `translateY(${headY}px)` }}>
            <div style={{ fontSize: 72 * fs, fontWeight: 900, fontFamily: "system-ui, sans-serif", lineHeight: 1.15, color: BRAND.white }}>
              Never Lose a Customer to a{" "}
              <span style={{ background: `linear-gradient(135deg, ${BRAND.primary}, ${BRAND.accent})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Missed Call</span>{" "}
              Again
            </div>
          </div>

          <div style={{ opacity: subOpacity, fontSize: 32 * fs, color: BRAND.textMuted, fontFamily: "system-ui, sans-serif", lineHeight: 1.5, fontWeight: 500 }}>
            AI voice assistant answers every call 24/7, books appointments, and manages your schedule
          </div>

          <div style={{ opacity: screenshotOpacity, transform: `translateX(${screenshotX * 0.5}px)`, marginTop: 20 }}>
            <ScreenshotFrame src="hero.png" delay={0} width={900} scale={0.85} rotate={1} />
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.dark, opacity: exitOpacity }}>
      <AbsoluteFill style={{ backgroundColor: BRAND.primary, opacity: flashOpacity }} />
      <div style={{ position: "absolute", width: 700, height: 700, borderRadius: "50%", background: `radial-gradient(circle, ${BRAND.primary}25, transparent)`, top: "50%", left: "30%", transform: `translate(calc(-50% + ${orb1X}px), calc(-50% + ${orb1Y}px))`, filter: "blur(60px)" }} />

      <div style={{ position: "absolute", left: 100, top: 0, bottom: 0, width: 850, display: "flex", flexDirection: "column", justifyContent: "center", gap: 30 }}>
        <div style={{ opacity: logoOpacity, transform: `scale(${logoScale})`, position: "relative" }}>
          <div style={{ position: "absolute", inset: -30, borderRadius: "50%", background: `radial-gradient(circle, ${BRAND.primary}${Math.round(glowPulse * 40).toString(16).padStart(2, "0")}, transparent)`, filter: "blur(20px)" }} />
          <Img src={staticFile("assets/bookednow-logo.png")} style={{ width: 380, objectFit: "contain", position: "relative" }} />
        </div>

        <div style={{ opacity: headOpacity, transform: `translateY(${headY}px)` }}>
          <div style={{ fontSize: 72, fontWeight: 900, fontFamily: "system-ui, sans-serif", lineHeight: 1.15, color: BRAND.white }}>
            Never Lose a Customer
            <br />
            to a{" "}
            <span style={{ background: `linear-gradient(135deg, ${BRAND.primary}, ${BRAND.accent})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Missed Call</span>{" "}
            Again
          </div>
        </div>

        <div style={{ opacity: subOpacity, fontSize: 32, color: BRAND.textMuted, fontFamily: "system-ui, sans-serif", lineHeight: 1.5, maxWidth: 700, fontWeight: 500 }}>
          AI voice assistant answers every call 24/7, books appointments, and manages your schedule
        </div>
      </div>

      <div style={{ position: "absolute", right: 20, top: "50%", transform: `translateY(-50%) translateX(${screenshotX}px)`, opacity: screenshotOpacity }}>
        <ScreenshotFrame src="hero.png" delay={0} width={800} scale={0.9} rotate={1} />
      </div>
    </AbsoluteFill>
  );
};
