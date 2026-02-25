import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND } from "./constants";
import { ScreenshotFrame } from "./ScreenshotFrame";
import { useSceneFade } from "./useSceneFade";
import { useLayout } from "./useLayout";

type Feature = { icon: string; title: string; description: string; color: string };

const FEATURES: Feature[] = [
  { icon: "M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3zM19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8", title: "AI Voice Assistant", description: "Answers calls 24/7, books in real time", color: BRAND.primary },
  { icon: "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z", title: "Smart Scheduling", description: "Conflict-free availability detection", color: BRAND.accent },
  { icon: "M18 20V10M12 20V4M6 20v-6", title: "Analytics", description: "Real-time booking & revenue insights", color: "#8B5CF6" },
  { icon: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75", title: "Staff & Resources", description: "Manage teams, rooms & equipment", color: "#F59E0B" },
  { icon: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", title: "SMS Reminders", description: "80% fewer no-shows", color: BRAND.success },
  { icon: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z", title: "Review Follow-Up", description: "Automated rating requests", color: "#EC4899" },
];

const FeatureCard: React.FC<{ feature: Feature; index: number; frame: number; fps: number; fs: number }> = ({ feature, index, frame, fps, fs }) => {
  const delay = 30 + index * 18;
  const localFrame = frame - delay;
  if (localFrame < 0) return <div style={{ width: "100%", height: 70 * fs }} />;
  const scale = spring({ frame: localFrame, fps, config: { damping: 12, stiffness: 180 } });
  const opacity = interpolate(localFrame, [0, 12], [0, 1], { extrapolateRight: "clamp" });
  const xSlide = interpolate(localFrame, [0, 12], [-30, 0], { extrapolateRight: "clamp" });

  return (
    <div style={{ opacity, transform: `scale(${scale}) translateX(${xSlide}px)`, padding: `${16 * fs}px ${20 * fs}px`, backgroundColor: BRAND.darkSurface, borderRadius: 16, border: `1px solid ${feature.color}25`, display: "flex", alignItems: "center", gap: 16 }}>
      <div style={{ width: 50 * fs, height: 50 * fs, borderRadius: 14, backgroundColor: `${feature.color}18`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <svg width={26 * fs} height={26 * fs} viewBox="0 0 24 24" fill="none" stroke={feature.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={feature.icon} /></svg>
      </div>
      <div>
        <div style={{ fontSize: 24 * fs, fontWeight: 800, color: BRAND.white, fontFamily: "system-ui", marginBottom: 2 }}>{feature.title}</div>
        <div style={{ fontSize: 17 * fs, color: BRAND.textMuted, fontFamily: "system-ui", fontWeight: 500 }}>{feature.description}</div>
      </div>
    </div>
  );
};

export const SceneFeatures: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { isPortrait, fs } = useLayout();
  const titleOpacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [0, 15], [30, 0], { extrapolateRight: "clamp" });
  const ssOpacity = interpolate(frame, [20, 40], [0, 1], { extrapolateRight: "clamp" });
  const ssX = interpolate(frame, [20, 50], [100, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const exitOpacity = useSceneFade(25);

  if (isPortrait) {
    return (
      <AbsoluteFill style={{ backgroundColor: BRAND.dark, opacity: exitOpacity }}>
        <div style={{ position: "absolute", width: 800, height: 800, borderRadius: "50%", background: `radial-gradient(circle, ${BRAND.primary}10, transparent)`, top: "50%", left: "50%", transform: "translate(-50%, -50%)", filter: "blur(60px)" }} />

        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", height: "100%", padding: "60px 40px", gap: 30 }}>
          {/* Title */}
          <div style={{ textAlign: "center", opacity: titleOpacity, transform: `translateY(${titleY}px)` }}>
            <div style={{ fontSize: 60 * fs, fontWeight: 900, color: BRAND.white, fontFamily: "system-ui" }}>Everything You Need to Grow</div>
          </div>

          {/* Features list */}
          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 12 }}>
            {FEATURES.map((feature, i) => <FeatureCard key={i} feature={feature} index={i} frame={frame} fps={fps} fs={fs} />)}
          </div>

          {/* Screenshot */}
          <div style={{ opacity: ssOpacity, transform: `translateX(${ssX}px)` }}>
            <ScreenshotFrame src="features.png" delay={0} width={900} scale={0.9} rotate={-1} />
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.dark, opacity: exitOpacity }}>
      <div style={{ position: "absolute", width: 800, height: 800, borderRadius: "50%", background: `radial-gradient(circle, ${BRAND.primary}10, transparent)`, top: "50%", left: "50%", transform: "translate(-50%, -50%)", filter: "blur(60px)" }} />

      <div style={{ position: "absolute", top: 40, width: "100%", textAlign: "center", opacity: titleOpacity, transform: `translateY(${titleY}px)` }}>
        <div style={{ fontSize: 60, fontWeight: 900, color: BRAND.white, fontFamily: "system-ui" }}>Everything You Need to Grow</div>
      </div>

      <div style={{ position: "absolute", left: 60, top: 140, width: 580, display: "flex", flexDirection: "column", gap: 14 }}>
        {FEATURES.map((feature, i) => <FeatureCard key={i} feature={feature} index={i} frame={frame} fps={fps} fs={1} />)}
      </div>

      <div style={{ position: "absolute", right: 20, top: 130, opacity: ssOpacity, transform: `translateX(${ssX}px)` }}>
        <ScreenshotFrame src="features.png" delay={0} width={850} scale={0.95} rotate={-1} />
      </div>
    </AbsoluteFill>
  );
};
