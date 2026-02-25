import { AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { staticFile } from "remotion";
import { BRAND } from "./constants";
import { useLayout } from "../bookednow/useLayout";

export const SceneCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { isPortrait, sc, fs } = useLayout();

  const bgPulse = Math.sin(frame * 0.04) * 0.1 + 0.9;
  const logoOpacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: "clamp" });
  const logoScale = spring({ frame, fps, config: { damping: 10, stiffness: 100 } });
  const headOpacity = interpolate(frame, [15, 30], [0, 1], { extrapolateRight: "clamp" });
  const headY = interpolate(frame, [15, 30], [30, 0], { extrapolateRight: "clamp" });
  const ctaOpacity = interpolate(frame, [40, 55], [0, 1], { extrapolateRight: "clamp" });
  const ctaScale = spring({ frame: Math.max(0, frame - 40), fps, config: { damping: 10, stiffness: 200 } });
  const phoneOpacity = interpolate(frame, [60, 75], [0, 1], { extrapolateRight: "clamp" });
  const subOpacity = interpolate(frame, [75, 90], [0, 1], { extrapolateRight: "clamp" });
  const orb1X = Math.sin(frame * 0.025) * 80 * sc;
  const orb1Y = Math.cos(frame * 0.02) * 60 * sc;
  const orb2X = Math.cos(frame * 0.02) * 100 * sc;
  const orb2Y = Math.sin(frame * 0.028) * 50 * sc;
  const glowIntensity = Math.sin(frame * 0.1) * 0.5 + 0.5;

  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at center, ${BRAND.darkSurface} 0%, ${BRAND.dark} 100%)` }}>
      <div style={{ position: "absolute", width: 800 * sc, height: 800 * sc, borderRadius: "50%", background: `radial-gradient(circle, ${BRAND.accent}30, transparent)`, top: "50%", left: "30%", transform: `translate(-50%, -50%) translate(${orb1X}px, ${orb1Y}px) scale(${bgPulse})`, filter: `blur(${100 * sc}px)` }} />
      <div style={{ position: "absolute", width: 600 * sc, height: 600 * sc, borderRadius: "50%", background: `radial-gradient(circle, ${BRAND.primary}25, transparent)`, top: "40%", right: "20%", transform: `translate(${orb2X}px, ${orb2Y}px)`, filter: `blur(${80 * sc}px)` }} />

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", gap: isPortrait ? 28 : 28 * fs, position: "relative", padding: isPortrait ? "0 40px" : 0 }}>
        <div style={{ opacity: logoOpacity, transform: `scale(${logoScale})`, marginBottom: isPortrait ? 10 : 10 * fs }}>
          <Img src={staticFile("assets/bookednow-logo.png")} style={{ width: isPortrait ? 400 : 400, objectFit: "contain" }} />
        </div>

        <div style={{ opacity: headOpacity, transform: `translateY(${headY}px)`, fontSize: 72 * fs, fontWeight: 900, color: BRAND.white, fontFamily: "system-ui, sans-serif", textAlign: "center", lineHeight: 1.15 }}>
          Every Call Becomes
          <br />
          <span style={{ background: `linear-gradient(135deg, ${BRAND.accent}, ${BRAND.primary})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>An Opportunity</span>
        </div>

        <div style={{ opacity: ctaOpacity, transform: `scale(${ctaScale})`, marginTop: isPortrait ? 10 : 10 * fs }}>
          <div style={{ background: `linear-gradient(135deg, ${BRAND.accent}, ${BRAND.primary})`, borderRadius: 50, padding: isPortrait ? "24px 60px" : "24px 72px", fontSize: 34 * fs, fontWeight: 800, color: BRAND.white, fontFamily: "system-ui", boxShadow: `0 ${10 + glowIntensity * 10}px ${35 + glowIntensity * 25}px ${BRAND.accent}${Math.round(40 + glowIntensity * 30).toString(16)}`, letterSpacing: 1 }}>
            Try Agent Integration Free
          </div>
        </div>

        <div style={{ opacity: phoneOpacity, display: "flex", alignItems: "center", gap: 12, marginTop: 8 }}>
          <svg width={26 * fs} height={26 * fs} viewBox="0 0 24 24" fill="none" stroke={BRAND.textMuted} strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
          <span style={{ fontSize: 28 * fs, color: BRAND.textMuted, fontFamily: "system-ui", fontWeight: 500 }}>Call Live Demo: 1-321-485-8255</span>
        </div>

        <div style={{ opacity: subOpacity, fontSize: 24 * fs, color: BRAND.textMuted, fontFamily: "system-ui", fontWeight: 500 }}>
          Phone offers + Text offers + AI voice — all included
        </div>

        <div style={{ opacity: subOpacity, fontSize: 38 * fs, color: BRAND.accent, fontWeight: 800, fontFamily: "system-ui", marginTop: isPortrait ? 16 : 16 * fs, letterSpacing: 2 }}>
          bookednow.ai
        </div>
      </div>
    </AbsoluteFill>
  );
};
