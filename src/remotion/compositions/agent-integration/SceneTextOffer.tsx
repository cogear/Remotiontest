import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND } from "./constants";
import { useSceneFade } from "../bookednow/useSceneFade";
import { useLayout } from "../bookednow/useLayout";

type SMSMessage = { text: string; isOutbound: boolean; delay: number; label?: string };

const MESSAGES: SMSMessage[] = [
  { text: "Hi Sarah! You're confirmed for a haircut on Monday 2/24 at 2pm with Sunshine Salon. Reply CONFIRM or call (321) 485-8255.", isOutbound: true, delay: 40, label: "Booking Confirmation" },
  { text: "CONFIRM", isOutbound: false, delay: 100 },
  { text: "Reminder: Your appointment is tomorrow at 2pm. We look forward to seeing you!", isOutbound: true, delay: 160, label: "Appointment Reminder" },
  { text: "Thanks! See you then 👍", isOutbound: false, delay: 220 },
];

type Feature = { icon: string; title: string; stat: string; color: string; delay: number };

const FEATURES: Feature[] = [
  { icon: "M20 6 9 17l-5-5", title: "Confirmations", stat: "Sent instantly after booking", color: BRAND.success, delay: 60 },
  { icon: "M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83", title: "Reminders", stat: "80% fewer no-shows", color: BRAND.warning, delay: 130 },
  { icon: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z", title: "Review Requests", stat: "Automated follow-up", color: "#EC4899", delay: 200 },
];

const SMSBubble: React.FC<{ message: SMSMessage; frame: number; fps: number; fs?: number }> = ({ message, frame, fps, fs = 1 }) => {
  const localFrame = Math.max(0, frame - message.delay);
  if (localFrame < 0) return null;
  const scale = spring({ frame: localFrame, fps, config: { damping: 12, stiffness: 200 } });
  const opacity = interpolate(localFrame, [0, 10], [0, 1], { extrapolateRight: "clamp" });

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: message.isOutbound ? "flex-start" : "flex-end", opacity, transform: `scale(${scale})`, transformOrigin: message.isOutbound ? "left center" : "right center" }}>
      {message.label && (
        <div style={{ fontSize: 13 * fs, color: BRAND.textMuted, fontFamily: "system-ui", fontWeight: 600, marginBottom: 4, textTransform: "uppercase", letterSpacing: 1 }}>{message.label}</div>
      )}
      <div style={{
        maxWidth: 520 * fs, padding: `${18 * fs}px ${24 * fs}px`, borderRadius: 20, fontSize: 22 * fs, lineHeight: 1.5, fontFamily: "system-ui, sans-serif", fontWeight: 500,
        ...(message.isOutbound
          ? { backgroundColor: BRAND.primary, color: BRAND.white, borderBottomLeftRadius: 4 }
          : { backgroundColor: BRAND.darkSurface2, color: BRAND.text, borderBottomRightRadius: 4 }),
      }}>
        {message.text}
      </div>
    </div>
  );
};

export const SceneTextOffer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { isPortrait, fs } = useLayout();

  const titleOpacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [0, 15], [30, 0], { extrapolateRight: "clamp" });
  const exitOpacity = useSceneFade(25);

  if (isPortrait) {
    return (
      <AbsoluteFill style={{ backgroundColor: BRAND.dark, opacity: exitOpacity }}>
        {/* Vertical stacked layout */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", height: "100%", padding: "80px 50px", gap: 30 }}>
          {/* Title */}
          <div style={{ textAlign: "center", opacity: titleOpacity, transform: `translateY(${titleY}px)` }}>
            <div style={{ fontSize: 26 * fs, color: BRAND.success, fontWeight: 700, fontFamily: "system-ui", letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>Text Offers</div>
            <div style={{ fontSize: 60 * fs, fontWeight: 900, color: BRAND.white, fontFamily: "system-ui" }}>Stay Connected via SMS</div>
          </div>

          {/* SMS conversation mockup - centered, full width */}
          <div style={{ width: 900 }}>
            {/* Phone frame */}
            <div style={{ backgroundColor: BRAND.darkSurface, borderRadius: 28, border: `2px solid ${BRAND.primary}20`, overflow: "hidden", boxShadow: `0 25px 60px ${BRAND.dark}80` }}>
              <div style={{ padding: "14px 24px", borderBottom: `1px solid ${BRAND.primary}15`, display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: `linear-gradient(135deg, ${BRAND.primary}, ${BRAND.accent})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
                </div>
                <div>
                  <div style={{ fontSize: 20 * fs, fontWeight: 800, color: BRAND.white, fontFamily: "system-ui" }}>Sunshine Salon</div>
                  <div style={{ fontSize: 14 * fs, color: BRAND.textMuted, fontFamily: "system-ui" }}>Automated SMS</div>
                </div>
              </div>
              <div style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: 16, minHeight: 300 }}>
                {MESSAGES.map((msg, i) => <SMSBubble key={i} message={msg} frame={frame} fps={fps} fs={fs} />)}
              </div>
            </div>
          </div>

          {/* Feature badges - below SMS frame */}
          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 16 }}>
            {FEATURES.map((feat, i) => {
              const localFrame = Math.max(0, frame - feat.delay);
              if (localFrame < 0) return <div key={i} style={{ height: 70 }} />;
              const scale = spring({ frame: localFrame, fps, config: { damping: 12, stiffness: 180 } });
              const opacity = interpolate(localFrame, [0, 12], [0, 1], { extrapolateRight: "clamp" });
              return (
                <div key={i} style={{ opacity, transform: `scale(${scale})`, padding: "16px 20px", backgroundColor: BRAND.darkSurface, borderRadius: 20, border: `1px solid ${feat.color}25`, display: "flex", alignItems: "center", gap: 16 }}>
                  <div style={{ width: 50, height: 50, borderRadius: 14, backgroundColor: `${feat.color}18`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={feat.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={feat.icon} /></svg>
                  </div>
                  <div>
                    <div style={{ fontSize: 26 * fs, fontWeight: 800, color: BRAND.white, fontFamily: "system-ui", marginBottom: 4 }}>{feat.title}</div>
                    <div style={{ fontSize: 20 * fs, color: BRAND.textMuted, fontFamily: "system-ui", fontWeight: 500 }}>{feat.stat}</div>
                  </div>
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
      {/* Title */}
      <div style={{ position: "absolute", top: 40, width: "100%", textAlign: "center", opacity: titleOpacity, transform: `translateY(${titleY}px)` }}>
        <div style={{ fontSize: 26, color: BRAND.success, fontWeight: 700, fontFamily: "system-ui", letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>Text Offers</div>
        <div style={{ fontSize: 60, fontWeight: 900, color: BRAND.white, fontFamily: "system-ui" }}>Stay Connected via SMS</div>
      </div>

      {/* SMS conversation mockup */}
      <div style={{ position: "absolute", left: 60, top: 200, width: 640 }}>
        {/* Phone frame */}
        <div style={{ backgroundColor: BRAND.darkSurface, borderRadius: 28, border: `2px solid ${BRAND.primary}20`, overflow: "hidden", boxShadow: `0 25px 60px ${BRAND.dark}80` }}>
          <div style={{ padding: "14px 24px", borderBottom: `1px solid ${BRAND.primary}15`, display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: "50%", background: `linear-gradient(135deg, ${BRAND.primary}, ${BRAND.accent})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
            </div>
            <div>
              <div style={{ fontSize: 20, fontWeight: 800, color: BRAND.white, fontFamily: "system-ui" }}>Sunshine Salon</div>
              <div style={{ fontSize: 14, color: BRAND.textMuted, fontFamily: "system-ui" }}>Automated SMS</div>
            </div>
          </div>
          <div style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: 16, minHeight: 400 }}>
            {MESSAGES.map((msg, i) => <SMSBubble key={i} message={msg} frame={frame} fps={fps} />)}
          </div>
        </div>
      </div>

      {/* Feature badges */}
      <div style={{ position: "absolute", right: 60, top: 240, width: 480, display: "flex", flexDirection: "column", gap: 24 }}>
        {FEATURES.map((feat, i) => {
          const localFrame = Math.max(0, frame - feat.delay);
          if (localFrame < 0) return <div key={i} style={{ height: 90 }} />;
          const scale = spring({ frame: localFrame, fps, config: { damping: 12, stiffness: 180 } });
          const opacity = interpolate(localFrame, [0, 12], [0, 1], { extrapolateRight: "clamp" });
          return (
            <div key={i} style={{ opacity, transform: `scale(${scale})`, padding: "22px 26px", backgroundColor: BRAND.darkSurface, borderRadius: 20, border: `1px solid ${feat.color}25`, display: "flex", alignItems: "center", gap: 20 }}>
              <div style={{ width: 60, height: 60, borderRadius: 16, backgroundColor: `${feat.color}18`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke={feat.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={feat.icon} /></svg>
              </div>
              <div>
                <div style={{ fontSize: 26, fontWeight: 800, color: BRAND.white, fontFamily: "system-ui", marginBottom: 4 }}>{feat.title}</div>
                <div style={{ fontSize: 20, color: BRAND.textMuted, fontFamily: "system-ui", fontWeight: 500 }}>{feat.stat}</div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
