import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND } from "./constants";
import { useSceneFade } from "../bookednow/useSceneFade";
import { useLayout } from "../bookednow/useLayout";

type OfferStep = { icon: string; title: string; description: string; color: string; delay: number };

const STEPS: OfferStep[] = [
  {
    icon: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z",
    title: "Customer Calls In",
    description: "AI agent answers instantly, 24/7",
    color: BRAND.primary,
    delay: 40,
  },
  {
    icon: "M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3zM19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8",
    title: "Agent Detects Interest",
    description: 'Recognizes "I want to learn more" signals',
    color: BRAND.accent,
    delay: 100,
  },
  {
    icon: "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z",
    title: "Schedules a Callback",
    description: "Finds a time that works for both parties",
    color: "#8B5CF6",
    delay: 160,
  },
  {
    icon: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
    title: "Owner Gets Notified",
    description: "SMS alert with caller details + preferred time",
    color: BRAND.success,
    delay: 220,
  },
];

export const ScenePhoneOffer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { isPortrait, fs } = useLayout();

  const titleOpacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [0, 15], [30, 0], { extrapolateRight: "clamp" });
  const exitOpacity = useSceneFade(25);

  if (isPortrait) {
    return (
      <AbsoluteFill style={{ backgroundColor: BRAND.dark, opacity: exitOpacity }}>
        {/* Background glow */}
        <div style={{ position: "absolute", width: 700, height: 700, borderRadius: "50%", background: `radial-gradient(circle, #8B5CF620, transparent)`, top: "40%", left: "50%", transform: "translate(-50%, -50%)", filter: "blur(80px)" }} />

        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", height: "100%", padding: "80px 40px", gap: 50 }}>
          {/* Title */}
          <div style={{ textAlign: "center", opacity: titleOpacity, transform: `translateY(${titleY}px)` }}>
            <div style={{ fontSize: 26 * fs, color: "#8B5CF6", fontWeight: 700, fontFamily: "system-ui", letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>Phone Offers</div>
            <div style={{ fontSize: 60 * fs, fontWeight: 900, color: BRAND.white, fontFamily: "system-ui" }}>Turn Interest Into Callbacks</div>
            <div style={{ fontSize: 28 * fs, color: BRAND.textMuted, fontFamily: "system-ui", marginTop: 12, fontWeight: 500 }}>Your AI agent captures leads even when you can&apos;t answer</div>
          </div>

          {/* Steps in 2x2 grid */}
          <div style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "flex-start",
            gap: 30,
          }}>
            {STEPS.map((step, i) => {
              const localFrame = Math.max(0, frame - step.delay);
              if (localFrame < 0) return <div key={i} style={{ width: 420 }} />;
              const scale = spring({ frame: localFrame, fps, config: { damping: 12, stiffness: 150 } });
              const opacity = interpolate(localFrame, [0, 15], [0, 1], { extrapolateRight: "clamp" });

              return (
                <div key={i} style={{ opacity, transform: `scale(${scale})`, display: "flex", flexDirection: "column", alignItems: "center", width: 420, textAlign: "center" }}>
                  <div style={{ width: 80, height: 80, borderRadius: "50%", background: `linear-gradient(135deg, ${step.color}, ${step.color}99)`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20, boxShadow: `0 10px 30px ${step.color}40` }}>
                    <svg width={34} height={34} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={step.icon} /></svg>
                  </div>
                  <div style={{ fontSize: 28 * fs, fontWeight: 800, color: BRAND.white, fontFamily: "system-ui", marginBottom: 8 }}>{step.title}</div>
                  <div style={{ fontSize: 20 * fs, color: BRAND.textMuted, fontFamily: "system-ui", lineHeight: 1.4, fontWeight: 500 }}>{step.description}</div>
                </div>
              );
            })}
          </div>

          {/* Bottom stat badge */}
          <div style={{ textAlign: "center", opacity: interpolate(frame, [280, 295], [0, 1], { extrapolateRight: "clamp" }) }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 14, backgroundColor: `${BRAND.success}15`, border: `2px solid ${BRAND.success}30`, borderRadius: 40, padding: "16px 36px" }}>
              <svg width={26 * fs} height={26 * fs} viewBox="0 0 24 24" fill="none" stroke={BRAND.success} strokeWidth="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /></svg>
              <span style={{ fontSize: 26 * fs, color: BRAND.success, fontWeight: 700, fontFamily: "system-ui" }}>Recover up to 40% of missed opportunities</span>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  const stepWidth = 260;
  const iconSize = 90;
  const svgSize = 38;

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.dark, opacity: exitOpacity }}>
      {/* Background glow */}
      <div style={{ position: "absolute", width: 700, height: 700, borderRadius: "50%", background: `radial-gradient(circle, #8B5CF620, transparent)`, top: "40%", left: "50%", transform: "translate(-50%, -50%)", filter: "blur(80px)" }} />

      {/* Title */}
      <div style={{ position: "absolute", top: 50, width: "100%", textAlign: "center", opacity: titleOpacity, transform: `translateY(${titleY}px)`, padding: "0 40px" }}>
        <div style={{ fontSize: 26 * fs, color: "#8B5CF6", fontWeight: 700, fontFamily: "system-ui", letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>Phone Offers</div>
        <div style={{ fontSize: 60 * fs, fontWeight: 900, color: BRAND.white, fontFamily: "system-ui" }}>Turn Interest Into Callbacks</div>
        <div style={{ fontSize: 28 * fs, color: BRAND.textMuted, fontFamily: "system-ui", marginTop: 12, fontWeight: 500 }}>Your AI agent captures leads even when you can&apos;t answer</div>
      </div>

      {/* Steps flow */}
      <div style={{
        position: "absolute",
        top: 340,
        width: "100%",
        display: "flex",
        flexWrap: "nowrap",
        justifyContent: "center",
        alignItems: "flex-start",
        gap: 28,
        padding: "0 60px",
      }}>
        {STEPS.map((step, i) => {
          const localFrame = Math.max(0, frame - step.delay);
          if (localFrame < 0) return <div key={i} style={{ width: stepWidth }} />;
          const scale = spring({ frame: localFrame, fps, config: { damping: 12, stiffness: 150 } });
          const opacity = interpolate(localFrame, [0, 15], [0, 1], { extrapolateRight: "clamp" });
          const lineProgress = interpolate(frame, [step.delay + 20, step.delay + 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

          return (
            <div key={i} style={{ display: "flex", alignItems: "flex-start" }}>
              <div style={{ opacity, transform: `scale(${scale})`, display: "flex", flexDirection: "column", alignItems: "center", width: stepWidth, textAlign: "center" }}>
                <div style={{ width: iconSize, height: iconSize, borderRadius: "50%", background: `linear-gradient(135deg, ${step.color}, ${step.color}99)`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20, boxShadow: `0 10px 30px ${step.color}40` }}>
                  <svg width={svgSize} height={svgSize} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={step.icon} /></svg>
                </div>
                <div style={{ fontSize: 28 * fs, fontWeight: 800, color: BRAND.white, fontFamily: "system-ui", marginBottom: 8 }}>{step.title}</div>
                <div style={{ fontSize: 20 * fs, color: BRAND.textMuted, fontFamily: "system-ui", lineHeight: 1.4, fontWeight: 500 }}>{step.description}</div>
              </div>
              {i < STEPS.length - 1 && (
                <div style={{ width: 50, height: 3, marginTop: 44, position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", height: "100%", width: `${lineProgress * 100}%`, background: `linear-gradient(90deg, ${step.color}, ${STEPS[i + 1].color})`, borderRadius: 2 }} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom stat */}
      <div style={{ position: "absolute", bottom: 80, width: "100%", textAlign: "center", opacity: interpolate(frame, [280, 295], [0, 1], { extrapolateRight: "clamp" }), padding: "0 20px" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 14, backgroundColor: `${BRAND.success}15`, border: `2px solid ${BRAND.success}30`, borderRadius: 40, padding: `${16 * fs}px ${36 * fs}px` }}>
          <svg width={26 * fs} height={26 * fs} viewBox="0 0 24 24" fill="none" stroke={BRAND.success} strokeWidth="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /></svg>
          <span style={{ fontSize: 26 * fs, color: BRAND.success, fontWeight: 700, fontFamily: "system-ui" }}>Recover up to 40% of missed opportunities</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
