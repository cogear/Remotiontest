import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND } from "./constants";
import { useSceneFade } from "../bookednow/useSceneFade";
import { useLayout } from "../bookednow/useLayout";

type ConfigField = { label: string; value: string; delay: number };

const FIELDS: ConfigField[] = [
  { label: "Agent Name", value: "Front Desk AI", delay: 50 },
  { label: "Opening Greeting", value: '"Hi! Thanks for calling Sunshine Salon..."', delay: 80 },
  { label: "Voice", value: "Estelle — NaturalHD", delay: 110 },
  { label: "Phone Number", value: "+1 (321) 485-8255", delay: 140 },
];

type Capability = { icon: string; text: string; delay: number };

const CAPABILITIES: Capability[] = [
  { icon: "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z", text: "Real-time availability", delay: 190 },
  { icon: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8z", text: "Returning customer recognition", delay: 215 },
  { icon: "M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3zM19 10v2a7 7 0 0 1-14 0v-2", text: "Natural voice conversations", delay: 240 },
  { icon: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07", text: "24/7 call answering", delay: 265 },
];

export const SceneAgentSetup: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { isPortrait, fs } = useLayout();

  const titleOpacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [0, 15], [30, 0], { extrapolateRight: "clamp" });
  const cardOpacity = interpolate(frame, [15, 30], [0, 1], { extrapolateRight: "clamp" });
  const cardScale = spring({ frame: Math.max(0, frame - 15), fps, config: { damping: 12, stiffness: 120 } });
  const exitOpacity = useSceneFade(25);

  if (isPortrait) {
    return (
      <AbsoluteFill style={{ backgroundColor: BRAND.dark, opacity: exitOpacity }}>
        {/* Background glow */}
        <div style={{ position: "absolute", width: 800, height: 800, borderRadius: "50%", background: `radial-gradient(circle, ${BRAND.primary}10, transparent)`, top: "50%", left: "50%", transform: "translate(-50%, -50%)", filter: "blur(60px)" }} />

        {/* Vertical stacked layout */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", height: "100%", padding: "80px 50px", gap: 40 }}>
          {/* Title */}
          <div style={{ textAlign: "center", opacity: titleOpacity, transform: `translateY(${titleY}px)` }}>
            <div style={{ fontSize: 26 * fs, color: BRAND.accent, fontWeight: 700, fontFamily: "system-ui", letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>Setup Your Agent</div>
            <div style={{ fontSize: 60 * fs, fontWeight: 900, color: BRAND.white, fontFamily: "system-ui" }}>Configure in Minutes, Not Days</div>
          </div>

          {/* Agent config card */}
          <div style={{ width: "100%", opacity: cardOpacity, transform: `scale(${cardScale})`, backgroundColor: BRAND.darkSurface, borderRadius: 24, border: `2px solid ${BRAND.primary}25`, overflow: "hidden", boxShadow: `0 25px 70px ${BRAND.dark}80` }}>
            {/* Header */}
            <div style={{ padding: "20px 30px", borderBottom: `1px solid ${BRAND.primary}15`, display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 44, height: 44, borderRadius: "50%", background: `linear-gradient(135deg, ${BRAND.primary}, ${BRAND.accent})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round"><path d="M12 20V10M18 20V4M6 20v-4" /></svg>
              </div>
              <div style={{ fontSize: 24 * fs, fontWeight: 800, color: BRAND.white, fontFamily: "system-ui" }}>New Voice Agent</div>
              <div style={{ marginLeft: "auto", padding: "6px 16px", borderRadius: 20, backgroundColor: `${BRAND.success}20`, color: BRAND.success, fontSize: 14 * fs, fontWeight: 700, fontFamily: "system-ui" }}>Draft</div>
            </div>

            {/* Config fields */}
            <div style={{ padding: "24px 30px", display: "flex", flexDirection: "column", gap: 18 }}>
              {FIELDS.map((field, i) => {
                const localFrame = Math.max(0, frame - field.delay);
                if (localFrame < 0) return <div key={i} style={{ height: 50 }} />;
                const opacity = interpolate(localFrame, [0, 12], [0, 1], { extrapolateRight: "clamp" });
                const xSlide = interpolate(localFrame, [0, 12], [-20, 0], { extrapolateRight: "clamp" });
                return (
                  <div key={i} style={{ opacity, transform: `translateX(${xSlide}px)` }}>
                    <div style={{ fontSize: 14 * fs, color: BRAND.textMuted, fontFamily: "system-ui", fontWeight: 600, marginBottom: 6, textTransform: "uppercase", letterSpacing: 1.5 }}>{field.label}</div>
                    <div style={{ padding: "12px 16px", backgroundColor: BRAND.darkSurface2, borderRadius: 12, border: `1px solid ${BRAND.primary}15`, fontSize: 22 * fs, color: BRAND.text, fontFamily: "system-ui", fontWeight: 500 }}>{field.value}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Capabilities list */}
          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 16 }}>
            {CAPABILITIES.map((cap, i) => {
              const localFrame = Math.max(0, frame - cap.delay);
              if (localFrame < 0) return <div key={i} style={{ height: 50 }} />;
              const scale = spring({ frame: localFrame, fps, config: { damping: 12, stiffness: 180 } });
              const opacity = interpolate(localFrame, [0, 12], [0, 1], { extrapolateRight: "clamp" });
              return (
                <div key={i} style={{ opacity, transform: `scale(${scale})`, padding: "16px 20px", backgroundColor: BRAND.darkSurface, borderRadius: 16, border: `1px solid ${BRAND.accent}20`, display: "flex", alignItems: "center", gap: 16 }}>
                  <div style={{ width: 46, height: 46, borderRadius: 14, backgroundColor: `${BRAND.accent}18`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={BRAND.accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={cap.icon} /></svg>
                  </div>
                  <div style={{ fontSize: 24 * fs, fontWeight: 700, color: BRAND.white, fontFamily: "system-ui" }}>{cap.text}</div>
                </div>
              );
            })}
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.dark, opacity: exitOpacity }}>
      {/* Background glow */}
      <div style={{ position: "absolute", width: 800, height: 800, borderRadius: "50%", background: `radial-gradient(circle, ${BRAND.primary}10, transparent)`, top: "50%", left: "50%", transform: "translate(-50%, -50%)", filter: "blur(60px)" }} />

      {/* Title */}
      <div style={{ position: "absolute", top: 40, width: "100%", textAlign: "center", opacity: titleOpacity, transform: `translateY(${titleY}px)` }}>
        <div style={{ fontSize: 26, color: BRAND.accent, fontWeight: 700, fontFamily: "system-ui", letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>Setup Your Agent</div>
        <div style={{ fontSize: 60, fontWeight: 900, color: BRAND.white, fontFamily: "system-ui" }}>Configure in Minutes, Not Days</div>
      </div>

      {/* Agent config card */}
      <div style={{ position: "absolute", left: 80, top: 210, width: 780, opacity: cardOpacity, transform: `scale(${cardScale})`, backgroundColor: BRAND.darkSurface, borderRadius: 24, border: `2px solid ${BRAND.primary}25`, overflow: "hidden", boxShadow: `0 25px 70px ${BRAND.dark}80` }}>
        {/* Header */}
        <div style={{ padding: "20px 30px", borderBottom: `1px solid ${BRAND.primary}15`, display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 44, height: 44, borderRadius: "50%", background: `linear-gradient(135deg, ${BRAND.primary}, ${BRAND.accent})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round"><path d="M12 20V10M18 20V4M6 20v-4" /></svg>
          </div>
          <div style={{ fontSize: 24, fontWeight: 800, color: BRAND.white, fontFamily: "system-ui" }}>New Voice Agent</div>
          <div style={{ marginLeft: "auto", padding: "6px 16px", borderRadius: 20, backgroundColor: `${BRAND.success}20`, color: BRAND.success, fontSize: 14, fontWeight: 700, fontFamily: "system-ui" }}>Draft</div>
        </div>

        {/* Config fields */}
        <div style={{ padding: "24px 30px", display: "flex", flexDirection: "column", gap: 20 }}>
          {FIELDS.map((field, i) => {
            const localFrame = Math.max(0, frame - field.delay);
            if (localFrame < 0) return <div key={i} style={{ height: 60 }} />;
            const opacity = interpolate(localFrame, [0, 12], [0, 1], { extrapolateRight: "clamp" });
            const xSlide = interpolate(localFrame, [0, 12], [-20, 0], { extrapolateRight: "clamp" });
            return (
              <div key={i} style={{ opacity, transform: `translateX(${xSlide}px)` }}>
                <div style={{ fontSize: 14, color: BRAND.textMuted, fontFamily: "system-ui", fontWeight: 600, marginBottom: 6, textTransform: "uppercase", letterSpacing: 1.5 }}>{field.label}</div>
                <div style={{ padding: "14px 18px", backgroundColor: BRAND.darkSurface2, borderRadius: 12, border: `1px solid ${BRAND.primary}15`, fontSize: 22, color: BRAND.text, fontFamily: "system-ui", fontWeight: 500 }}>{field.value}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Capabilities list */}
      <div style={{ position: "absolute", right: 80, top: 240, width: 500, display: "flex", flexDirection: "column", gap: 20 }}>
        {CAPABILITIES.map((cap, i) => {
          const localFrame = Math.max(0, frame - cap.delay);
          if (localFrame < 0) return <div key={i} style={{ height: 60 }} />;
          const scale = spring({ frame: localFrame, fps, config: { damping: 12, stiffness: 180 } });
          const opacity = interpolate(localFrame, [0, 12], [0, 1], { extrapolateRight: "clamp" });
          return (
            <div key={i} style={{ opacity, transform: `scale(${scale})`, padding: "18px 22px", backgroundColor: BRAND.darkSurface, borderRadius: 16, border: `1px solid ${BRAND.accent}20`, display: "flex", alignItems: "center", gap: 18 }}>
              <div style={{ width: 52, height: 52, borderRadius: 14, backgroundColor: `${BRAND.accent}18`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={BRAND.accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={cap.icon} /></svg>
              </div>
              <div style={{ fontSize: 24, fontWeight: 700, color: BRAND.white, fontFamily: "system-ui" }}>{cap.text}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
