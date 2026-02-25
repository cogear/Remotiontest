import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND } from "./constants";
import { useSceneFade } from "./useSceneFade";
import { useLayout } from "./useLayout";

type ChatMessage = { text: string; isAI: boolean; delay: number };

const MESSAGES: ChatMessage[] = [
  { text: "Hi, I'd like to book a haircut for Saturday", isAI: false, delay: 30 },
  { text: "I have 10am, 1pm, and 3:30pm available this Saturday. Which works best?", isAI: true, delay: 75 },
  { text: "1pm sounds great!", isAI: false, delay: 130 },
  { text: "You're all set for Saturday at 1pm. You'll get a confirmation text shortly.", isAI: true, delay: 165 },
];

const WaveformBar: React.FC<{ index: number; frame: number; active: boolean }> = ({ index, frame, active }) => {
  const height = active ? 16 + Math.sin(frame * 0.3 + index * 1.5) * 14 + Math.cos(frame * 0.5 + index) * 8 : 5;
  return <div style={{ width: 6, height: Math.max(4, height), backgroundColor: active ? BRAND.primary : `${BRAND.primary}40`, borderRadius: 3 }} />;
};

const ChatBubble: React.FC<{ message: ChatMessage; frame: number; fps: number; fs: number }> = ({ message, frame, fps, fs }) => {
  const localFrame = frame - message.delay;
  if (localFrame < 0) return null;
  const scale = spring({ frame: localFrame, fps, config: { damping: 12, stiffness: 200 } });
  const opacity = interpolate(localFrame, [0, 10], [0, 1], { extrapolateRight: "clamp" });

  return (
    <div style={{ display: "flex", justifyContent: message.isAI ? "flex-start" : "flex-end", opacity, transform: `scale(${scale})`, transformOrigin: message.isAI ? "left center" : "right center" }}>
      <div style={{
        maxWidth: "85%", padding: `${20 * fs}px ${28 * fs}px`, borderRadius: 20, fontSize: 28 * fs, lineHeight: 1.5, fontFamily: "system-ui, sans-serif", fontWeight: 500,
        ...(message.isAI
          ? { backgroundColor: BRAND.darkSurface2, color: BRAND.text, borderBottomLeftRadius: 4 }
          : { backgroundColor: BRAND.primary, color: BRAND.white, borderBottomRightRadius: 4 }),
      }}>
        {message.isAI && <div style={{ fontSize: 16 * fs, color: BRAND.accent, marginBottom: 8, fontWeight: 700 }}>BookedNow AI</div>}
        {message.text}
      </div>
    </div>
  );
};

export const SceneVoiceDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { isPortrait, fs } = useLayout();

  const titleOpacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [0, 15], [30, 0], { extrapolateRight: "clamp" });
  const cardOpacity = interpolate(frame, [10, 25], [0, 1], { extrapolateRight: "clamp" });
  const cardScale = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 12, stiffness: 120 } });
  const isAISpeaking = (frame > 75 && frame < 130) || (frame > 165 && frame < 230);
  const connectedOpacity = interpolate(frame, [18, 28], [0, 1], { extrapolateRight: "clamp" });
  const smsOpacity = interpolate(frame, [230, 245], [0, 1], { extrapolateRight: "clamp" });
  const smsScale = spring({ frame: Math.max(0, frame - 230), fps, config: { damping: 10, stiffness: 200 } });
  const exitOpacity = useSceneFade(25);

  const cardWidth = isPortrait ? 920 : 760;

  if (isPortrait) {
    return (
      <AbsoluteFill style={{ backgroundColor: BRAND.dark, opacity: exitOpacity }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", height: "100%", padding: "80px 40px", gap: 40 }}>
          {/* Title */}
          <div style={{ textAlign: "center", opacity: titleOpacity, transform: `translateY(${titleY}px)` }}>
            <div style={{ fontSize: 26 * fs, color: BRAND.accent, fontWeight: 700, fontFamily: "system-ui", letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>See It In Action</div>
            <div style={{ fontSize: 62 * fs, fontWeight: 900, color: BRAND.white, fontFamily: "system-ui" }}>AI That Actually Books Appointments</div>
          </div>

          {/* Chat card */}
          <div style={{ transform: `scale(${cardScale})`, opacity: cardOpacity, width: cardWidth, backgroundColor: BRAND.darkSurface, borderRadius: 28, border: `2px solid ${BRAND.primary}30`, overflow: "hidden", boxShadow: `0 25px 70px ${BRAND.dark}80` }}>
            <div style={{ padding: "22px 30px", borderBottom: `1px solid ${BRAND.primary}20`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ width: 52, height: 52, borderRadius: "50%", background: `linear-gradient(135deg, ${BRAND.primary}, ${BRAND.accent})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                </div>
                <div>
                  <div style={{ fontSize: 24 * fs, fontWeight: 800, color: BRAND.white, fontFamily: "system-ui" }}>Sunshine Salon</div>
                  <div style={{ fontSize: 16 * fs, color: BRAND.textMuted, fontFamily: "system-ui" }}>BookedNow AI Assistant</div>
                </div>
              </div>
              <div style={{ opacity: connectedOpacity, display: "flex", alignItems: "center", gap: 8, backgroundColor: `${BRAND.success}20`, padding: "8px 18px", borderRadius: 24 }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: BRAND.success }} />
                <span style={{ fontSize: 16 * fs, color: BRAND.success, fontWeight: 700, fontFamily: "system-ui" }}>Connected</span>
              </div>
            </div>

            <div style={{ padding: "24px 30px", display: "flex", flexDirection: "column", gap: 20, minHeight: 500 }}>
              {MESSAGES.map((msg, i) => <ChatBubble key={i} message={msg} frame={frame} fps={fps} fs={fs} />)}
            </div>

            <div style={{ padding: "16px 30px", borderTop: `1px solid ${BRAND.primary}20`, display: "flex", alignItems: "center", justifyContent: "center", gap: 4 }}>
              {Array.from({ length: 28 }).map((_, i) => <WaveformBar key={i} index={i} frame={frame} active={isAISpeaking} />)}
            </div>
          </div>

          {/* SMS confirmation */}
          <div style={{ transform: `scale(${smsScale})`, opacity: smsOpacity, backgroundColor: BRAND.darkSurface2, borderRadius: 20, padding: "20px 30px", border: `2px solid ${BRAND.success}40`, display: "flex", alignItems: "center", gap: 18, boxShadow: `0 12px 40px ${BRAND.dark}60` }}>
            <div style={{ width: 48, height: 48, borderRadius: "50%", backgroundColor: `${BRAND.success}20`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={BRAND.success} strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>
            </div>
            <div>
              <div style={{ fontSize: 22 * fs, fontWeight: 800, color: BRAND.white, fontFamily: "system-ui" }}>SMS Confirmation Sent</div>
              <div style={{ fontSize: 17 * fs, color: BRAND.textMuted, fontFamily: "system-ui" }}>Appointment booked for Saturday at 1pm</div>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.dark, opacity: exitOpacity }}>
      <div style={{ position: "absolute", top: 40, width: "100%", textAlign: "center", opacity: titleOpacity, transform: `translateY(${titleY}px)`, padding: "0 40px" }}>
        <div style={{ fontSize: 26 * fs, color: BRAND.accent, fontWeight: 700, fontFamily: "system-ui", letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>See It In Action</div>
        <div style={{ fontSize: 62 * fs, fontWeight: 900, color: BRAND.white, fontFamily: "system-ui" }}>AI That Actually Books Appointments</div>
      </div>

      <div style={{ position: "absolute", top: 210, left: "50%", transform: `translateX(-50%) scale(${cardScale})`, opacity: cardOpacity, width: cardWidth, backgroundColor: BRAND.darkSurface, borderRadius: 28, border: `2px solid ${BRAND.primary}30`, overflow: "hidden", boxShadow: `0 25px 70px ${BRAND.dark}80` }}>
        <div style={{ padding: "22px 30px", borderBottom: `1px solid ${BRAND.primary}20`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 52, height: 52, borderRadius: "50%", background: `linear-gradient(135deg, ${BRAND.primary}, ${BRAND.accent})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
            </div>
            <div>
              <div style={{ fontSize: 24 * fs, fontWeight: 800, color: BRAND.white, fontFamily: "system-ui" }}>Sunshine Salon</div>
              <div style={{ fontSize: 16 * fs, color: BRAND.textMuted, fontFamily: "system-ui" }}>BookedNow AI Assistant</div>
            </div>
          </div>
          <div style={{ opacity: connectedOpacity, display: "flex", alignItems: "center", gap: 8, backgroundColor: `${BRAND.success}20`, padding: "8px 18px", borderRadius: 24 }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: BRAND.success }} />
            <span style={{ fontSize: 16 * fs, color: BRAND.success, fontWeight: 700, fontFamily: "system-ui" }}>Connected</span>
          </div>
        </div>

        <div style={{ padding: "24px 30px", display: "flex", flexDirection: "column", gap: 20, minHeight: 380 }}>
          {MESSAGES.map((msg, i) => <ChatBubble key={i} message={msg} frame={frame} fps={fps} fs={fs} />)}
        </div>

        <div style={{ padding: "16px 30px", borderTop: `1px solid ${BRAND.primary}20`, display: "flex", alignItems: "center", justifyContent: "center", gap: 4 }}>
          {Array.from({ length: 28 }).map((_, i) => <WaveformBar key={i} index={i} frame={frame} active={isAISpeaking} />)}
        </div>
      </div>

      <div style={{ position: "absolute", bottom: 60, left: "50%", transform: `translateX(-50%) scale(${smsScale})`, opacity: smsOpacity, backgroundColor: BRAND.darkSurface2, borderRadius: 20, padding: "20px 30px", border: `2px solid ${BRAND.success}40`, display: "flex", alignItems: "center", gap: 18, boxShadow: `0 12px 40px ${BRAND.dark}60` }}>
        <div style={{ width: 48, height: 48, borderRadius: "50%", backgroundColor: `${BRAND.success}20`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={BRAND.success} strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>
        </div>
        <div>
          <div style={{ fontSize: 22 * fs, fontWeight: 800, color: BRAND.white, fontFamily: "system-ui" }}>SMS Confirmation Sent</div>
          <div style={{ fontSize: 17 * fs, color: BRAND.textMuted, fontFamily: "system-ui" }}>Appointment booked for Saturday at 1pm</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
