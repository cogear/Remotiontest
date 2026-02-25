import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND } from "./constants";
import { useSceneFade } from "./useSceneFade";
import { useLayout } from "./useLayout";

type Step = { number: number; title: string; description: string; icon: string };

const STEPS: Step[] = [
  { number: 1, title: "Sign Up", description: "Create your account in minutes", icon: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M12 3a4 4 0 1 1-4 4" },
  { number: 2, title: "Configure", description: "Set services, hours & preferences", icon: "M12 20V10M18 20V4M6 20v-4" },
  { number: 3, title: "Go Live", description: "Get your AI phone number instantly", icon: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" },
  { number: 4, title: "Grow", description: "Watch bookings increase automatically", icon: "M23 6l-9.5 9.5-5-5L1 18" },
];

export const SceneHowItWorks: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { isPortrait, fs } = useLayout();
  const titleOpacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [0, 15], [30, 0], { extrapolateRight: "clamp" });
  const exitOpacity = useSceneFade(25);

  const stepWidth = isPortrait ? 420 : 260;
  const iconSize = isPortrait ? 80 : 100;
  const svgSize = isPortrait ? 34 : 42;

  const badgeOpacity = interpolate(frame, [160, 175], [0, 1], { extrapolateRight: "clamp" });

  if (isPortrait) {
    return (
      <AbsoluteFill style={{ backgroundColor: BRAND.dark, opacity: exitOpacity }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", height: "100%", padding: "80px 40px", gap: 50 }}>
          {/* Title */}
          <div style={{ textAlign: "center", opacity: titleOpacity, transform: `translateY(${titleY}px)` }}>
            <div style={{ fontSize: 28 * fs, color: BRAND.accent, fontWeight: 700, fontFamily: "system-ui", letterSpacing: 3, textTransform: "uppercase", marginBottom: 14 }}>How It Works</div>
            <div style={{ fontSize: 62 * fs, fontWeight: 900, color: BRAND.white, fontFamily: "system-ui" }}>Get Started in Four Simple Steps</div>
          </div>

          {/* Steps in 2x2 grid */}
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 30 }}>
            {STEPS.map((step, i) => {
              const delay = 25 + i * 30;
              const localFrame = Math.max(0, frame - delay);
              const scale = spring({ frame: localFrame, fps, config: { damping: 12, stiffness: 150 } });
              const opacity = interpolate(localFrame, [0, 15], [0, 1], { extrapolateRight: "clamp" });

              return (
                <div key={i} style={{ opacity, transform: `scale(${scale})`, display: "flex", flexDirection: "column", alignItems: "center", width: stepWidth, textAlign: "center" }}>
                  <div style={{ width: iconSize, height: iconSize, borderRadius: "50%", background: `linear-gradient(135deg, ${BRAND.primary}, ${BRAND.accent})`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 24, boxShadow: `0 10px 30px ${BRAND.primary}40` }}>
                    <svg width={svgSize} height={svgSize} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={step.icon} /></svg>
                  </div>
                  <div style={{ fontSize: 18 * fs, color: BRAND.primary, fontWeight: 800, fontFamily: "system-ui", marginBottom: 10, letterSpacing: 2 }}>STEP {step.number}</div>
                  <div style={{ fontSize: 34 * fs, fontWeight: 800, color: BRAND.white, fontFamily: "system-ui", marginBottom: 10 }}>{step.title}</div>
                  <div style={{ fontSize: 22 * fs, color: BRAND.textMuted, fontFamily: "system-ui", lineHeight: 1.4, fontWeight: 500 }}>{step.description}</div>
                </div>
              );
            })}
          </div>

          {/* Badge */}
          <div style={{ textAlign: "center", opacity: badgeOpacity }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 14, backgroundColor: `${BRAND.success}15`, border: `2px solid ${BRAND.success}30`, borderRadius: 40, padding: `${16 * fs}px ${36 * fs}px` }}>
              <svg width={26 * fs} height={26 * fs} viewBox="0 0 24 24" fill="none" stroke={BRAND.success} strokeWidth="2"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
              <span style={{ fontSize: 26 * fs, color: BRAND.success, fontWeight: 700, fontFamily: "system-ui" }}>Setup in just 5 minutes — No credit card required</span>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.dark, opacity: exitOpacity }}>
      <div style={{ position: "absolute", top: 80, width: "100%", textAlign: "center", opacity: titleOpacity, transform: `translateY(${titleY}px)`, padding: "0 40px" }}>
        <div style={{ fontSize: 28 * fs, color: BRAND.accent, fontWeight: 700, fontFamily: "system-ui", letterSpacing: 3, textTransform: "uppercase", marginBottom: 14 }}>How It Works</div>
        <div style={{ fontSize: 62 * fs, fontWeight: 900, color: BRAND.white, fontFamily: "system-ui" }}>Get Started in Four Simple Steps</div>
      </div>

      <div style={{
        position: "absolute",
        top: 320,
        width: "100%",
        display: "flex",
        flexWrap: "nowrap",
        justifyContent: "center",
        alignItems: "flex-start",
        gap: 36,
        padding: "0 80px",
      }}>
        {STEPS.map((step, i) => {
          const delay = 25 + i * 30;
          const localFrame = Math.max(0, frame - delay);
          const scale = spring({ frame: localFrame, fps, config: { damping: 12, stiffness: 150 } });
          const opacity = interpolate(localFrame, [0, 15], [0, 1], { extrapolateRight: "clamp" });
          const lineProgress = interpolate(frame, [delay + 20, delay + 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

          return (
            <div key={i} style={{ display: "flex", alignItems: "flex-start" }}>
              <div style={{ opacity, transform: `scale(${scale})`, display: "flex", flexDirection: "column", alignItems: "center", width: stepWidth, textAlign: "center" }}>
                <div style={{ width: iconSize, height: iconSize, borderRadius: "50%", background: `linear-gradient(135deg, ${BRAND.primary}, ${BRAND.accent})`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 24, boxShadow: `0 10px 30px ${BRAND.primary}40` }}>
                  <svg width={svgSize} height={svgSize} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={step.icon} /></svg>
                </div>
                <div style={{ fontSize: 18 * fs, color: BRAND.primary, fontWeight: 800, fontFamily: "system-ui", marginBottom: 10, letterSpacing: 2 }}>STEP {step.number}</div>
                <div style={{ fontSize: 34 * fs, fontWeight: 800, color: BRAND.white, fontFamily: "system-ui", marginBottom: 10 }}>{step.title}</div>
                <div style={{ fontSize: 22 * fs, color: BRAND.textMuted, fontFamily: "system-ui", lineHeight: 1.4, fontWeight: 500 }}>{step.description}</div>
              </div>
              {i < STEPS.length - 1 && (
                <div style={{ width: 70, height: 3, marginTop: 50, position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", height: "100%", width: `${lineProgress * 100}%`, background: `linear-gradient(90deg, ${BRAND.primary}, ${BRAND.accent})`, borderRadius: 2 }} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div style={{ position: "absolute", bottom: 100, width: "100%", textAlign: "center", opacity: badgeOpacity, padding: "0 20px" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 14, backgroundColor: `${BRAND.success}15`, border: `2px solid ${BRAND.success}30`, borderRadius: 40, padding: `${16 * fs}px ${36 * fs}px` }}>
          <svg width={26 * fs} height={26 * fs} viewBox="0 0 24 24" fill="none" stroke={BRAND.success} strokeWidth="2"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
          <span style={{ fontSize: 26 * fs, color: BRAND.success, fontWeight: 700, fontFamily: "system-ui" }}>Setup in just 5 minutes — No credit card required</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
