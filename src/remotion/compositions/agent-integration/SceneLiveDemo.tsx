import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND } from "./constants";
import { useSceneFade } from "../bookednow/useSceneFade";
import { useLayout } from "../bookednow/useLayout";

type ChatMessage = { text: string; isAI: boolean; delay: number };

const MESSAGES: ChatMessage[] = [
  { text: "I'm interested in your premium package but I need to talk to someone first.", isAI: false, delay: 25 },
  { text: "Absolutely! I can schedule a personal callback. When works best — morning or afternoon?", isAI: true, delay: 70 },
  { text: "Tomorrow afternoon would be great.", isAI: false, delay: 125 },
  { text: "Perfect — you'll get a call tomorrow between 1-3pm, plus a confirmation text right now.", isAI: true, delay: 165 },
];

const WaveformBar: React.FC<{ index: number; frame: number; active: boolean }> = ({ index, frame, active }) => {
  const height = active ? 16 + Math.sin(frame * 0.3 + index * 1.5) * 14 + Math.cos(frame * 0.5 + index) * 8 : 5;
  return <div style={{ width: 6, height: Math.max(4, height), backgroundColor: active ? BRAND.accent : `${BRAND.accent}40`, borderRadius: 3 }} />;
};

const ChatBubble: React.FC<{ message: ChatMessage; frame: number; fps: number; fs?: number; maxWidth?: number }> = ({ message, frame, fps, fs = 1, maxWidth = 560 }) => {
  const localFrame = frame - message.delay;
  if (localFrame < 0) return null;
  const scale = spring({ frame: localFrame, fps, config: { damping: 12, stiffness: 200 } });
  const opacity = interpolate(localFrame, [0, 10], [0, 1], { extrapolateRight: "clamp" });

  return (
    <div style={{ display: "flex", justifyContent: message.isAI ? "flex-start" : "flex-end", opacity, transform: `scale(${scale})`, transformOrigin: message.isAI ? "left center" : "right center" }}>
      <div style={{
        maxWidth, padding: `${18 * fs}px ${24 * fs}px`, borderRadius: 20, fontSize: 24 * fs, lineHeight: 1.5, fontFamily: "system-ui, sans-serif", fontWeight: 500,
        ...(message.isAI
          ? { backgroundColor: BRAND.darkSurface2, color: BRAND.text, borderBottomLeftRadius: 4 }
          : { backgroundColor: BRAND.accent, color: BRAND.white, borderBottomRightRadius: 4 }),
      }}>
        {message.isAI && <div style={{ fontSize: 14 * fs, color: BRAND.primary, marginBottom: 6, fontWeight: 700 }}>BookedNow AI</div>}
        {message.text}
      </div>
    </div>
  );
};

export const SceneLiveDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { isPortrait, fs } = useLayout();

  const titleOpacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [0, 15], [30, 0], { extrapolateRight: "clamp" });
  const cardOpacity = interpolate(frame, [10, 25], [0, 1], { extrapolateRight: "clamp" });
  const cardScale = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 12, stiffness: 120 } });
  const isAISpeaking = (frame > 70 && frame < 125) || (frame > 165 && frame < 230);

  // SMS + callback confirmation popup
  const confirmOpacity = interpolate(frame, [220, 235], [0, 1], { extrapolateRight: "clamp" });
  const confirmScale = spring({ frame: Math.max(0, frame - 220), fps, config: { damping: 10, stiffness: 200 } });
  const smsOpacity = interpolate(frame, [250, 265], [0, 1], { extrapolateRight: "clamp" });
  const smsScale = spring({ frame: Math.max(0, frame - 250), fps, config: { damping: 10, stiffness: 200 } });
  const exitOpacity = useSceneFade(25);

  if (isPortrait) {
    return (
      <AbsoluteFill style={{ backgroundColor: BRAND.dark, opacity: exitOpacity }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", height: "100%", padding: "60px 40px", gap: 30 }}>
          {/* Title */}
          <div style={{ textAlign: "center", opacity: titleOpacity, transform: `translateY(${titleY}px)` }}>
            <div style={{ fontSize: 26 * fs, color: BRAND.accent, fontWeight: 700, fontFamily: "system-ui", letterSpacing: 3, textTransform: "uppercase", marginBottom: 10 }}>See It In Action</div>
            <div style={{ fontSize: 56 * fs, fontWeight: 900, color: BRAND.white, fontFamily: "system-ui" }}>Phone + Text Offers Together</div>
          </div>

          {/* Chat card */}
          <div style={{ transform: `scale(${cardScale})`, opacity: cardOpacity, width: 950, backgroundColor: BRAND.darkSurface, borderRadius: 28, border: `2px solid ${BRAND.accent}30`, overflow: "hidden", boxShadow: `0 25px 70px ${BRAND.dark}80` }}>
            <div style={{ padding: `${18 * fs}px ${28 * fs}px`, borderBottom: `1px solid ${BRAND.accent}20`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 44, height: 44, borderRadius: "50%", background: `linear-gradient(135deg, ${BRAND.accent}, ${BRAND.primary})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                </div>
                <div>
                  <div style={{ fontSize: 22 * fs, fontWeight: 800, color: BRAND.white, fontFamily: "system-ui" }}>Premium Package Inquiry</div>
                  <div style={{ fontSize: 15 * fs, color: BRAND.textMuted, fontFamily: "system-ui" }}>BookedNow AI • Handling offer flow</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, backgroundColor: `${BRAND.success}20`, padding: `${8 * fs}px ${18 * fs}px`, borderRadius: 24 }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: BRAND.success }} />
                <span style={{ fontSize: 15 * fs, color: BRAND.success, fontWeight: 700, fontFamily: "system-ui" }}>Live</span>
              </div>
            </div>

            <div style={{ padding: `${20 * fs}px ${28 * fs}px`, display: "flex", flexDirection: "column", gap: 16, minHeight: 380 }}>
              {MESSAGES.map((msg, i) => <ChatBubble key={i} message={msg} frame={frame} fps={fps} fs={fs} maxWidth={700} />)}
            </div>

            <div style={{ padding: `${14 * fs}px ${28 * fs}px`, borderTop: `1px solid ${BRAND.accent}20`, display: "flex", alignItems: "center", justifyContent: "center", gap: 4 }}>
              {Array.from({ length: 28 }).map((_, i) => <WaveformBar key={i} index={i} frame={frame} active={isAISpeaking} />)}
            </div>
          </div>

          {/* Confirmation popups stacked */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
            {/* Callback scheduled confirmation */}
            <div style={{ opacity: confirmOpacity, transform: `scale(${confirmScale})`, backgroundColor: BRAND.darkSurface2, borderRadius: 20, padding: `${18 * fs}px ${26 * fs}px`, border: `2px solid #8B5CF640`, display: "flex", alignItems: "center", gap: 16, boxShadow: `0 12px 40px ${BRAND.dark}60`, width: 500 }}>
              <div style={{ width: 44, height: 44, borderRadius: "50%", backgroundColor: "#8B5CF620", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8B5CF6" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07" /><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
              </div>
              <div>
                <div style={{ fontSize: 20 * fs, fontWeight: 800, color: BRAND.white, fontFamily: "system-ui" }}>Callback Scheduled</div>
                <div style={{ fontSize: 16 * fs, color: BRAND.textMuted, fontFamily: "system-ui" }}>Tomorrow 1-3pm • Owner notified</div>
              </div>
            </div>

            {/* SMS sent confirmation */}
            <div style={{ opacity: smsOpacity, transform: `scale(${smsScale})`, backgroundColor: BRAND.darkSurface2, borderRadius: 20, padding: `${18 * fs}px ${26 * fs}px`, border: `2px solid ${BRAND.success}40`, display: "flex", alignItems: "center", gap: 16, boxShadow: `0 12px 40px ${BRAND.dark}60`, width: 500 }}>
              <div style={{ width: 44, height: 44, borderRadius: "50%", backgroundColor: `${BRAND.success}20`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={BRAND.success} strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>
              </div>
              <div>
                <div style={{ fontSize: 20 * fs, fontWeight: 800, color: BRAND.white, fontFamily: "system-ui" }}>SMS Confirmation Sent</div>
                <div style={{ fontSize: 16 * fs, color: BRAND.textMuted, fontFamily: "system-ui" }}>Callback details texted to caller</div>
              </div>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.dark, opacity: exitOpacity }}>
      {/* Title */}
      <div style={{ position: "absolute", top: 30, width: "100%", textAlign: "center", opacity: titleOpacity, transform: `translateY(${titleY}px)` }}>
        <div style={{ fontSize: 26, color: BRAND.accent, fontWeight: 700, fontFamily: "system-ui", letterSpacing: 3, textTransform: "uppercase", marginBottom: 10 }}>See It In Action</div>
        <div style={{ fontSize: 56, fontWeight: 900, color: BRAND.white, fontFamily: "system-ui" }}>Phone + Text Offers Together</div>
      </div>

      {/* Chat card */}
      <div style={{ position: "absolute", top: 190, left: "50%", transform: `translateX(-50%) scale(${cardScale})`, opacity: cardOpacity, width: 720, backgroundColor: BRAND.darkSurface, borderRadius: 28, border: `2px solid ${BRAND.accent}30`, overflow: "hidden", boxShadow: `0 25px 70px ${BRAND.dark}80` }}>
        <div style={{ padding: "18px 28px", borderBottom: `1px solid ${BRAND.accent}20`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 48, height: 48, borderRadius: "50%", background: `linear-gradient(135deg, ${BRAND.accent}, ${BRAND.primary})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
            </div>
            <div>
              <div style={{ fontSize: 22, fontWeight: 800, color: BRAND.white, fontFamily: "system-ui" }}>Premium Package Inquiry</div>
              <div style={{ fontSize: 15, color: BRAND.textMuted, fontFamily: "system-ui" }}>BookedNow AI • Handling offer flow</div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, backgroundColor: `${BRAND.success}20`, padding: "8px 18px", borderRadius: 24 }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: BRAND.success }} />
            <span style={{ fontSize: 15, color: BRAND.success, fontWeight: 700, fontFamily: "system-ui" }}>Live</span>
          </div>
        </div>

        <div style={{ padding: "20px 28px", display: "flex", flexDirection: "column", gap: 16, minHeight: 330 }}>
          {MESSAGES.map((msg, i) => <ChatBubble key={i} message={msg} frame={frame} fps={fps} />)}
        </div>

        <div style={{ padding: "14px 28px", borderTop: `1px solid ${BRAND.accent}20`, display: "flex", alignItems: "center", justifyContent: "center", gap: 4 }}>
          {Array.from({ length: 28 }).map((_, i) => <WaveformBar key={i} index={i} frame={frame} active={isAISpeaking} />)}
        </div>
      </div>

      {/* Callback scheduled confirmation */}
      <div style={{ position: "absolute", bottom: 100, left: 100, opacity: confirmOpacity, transform: `scale(${confirmScale})`, backgroundColor: BRAND.darkSurface2, borderRadius: 20, padding: "18px 26px", border: `2px solid #8B5CF640`, display: "flex", alignItems: "center", gap: 16, boxShadow: `0 12px 40px ${BRAND.dark}60` }}>
        <div style={{ width: 44, height: 44, borderRadius: "50%", backgroundColor: "#8B5CF620", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8B5CF6" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07" /><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
        </div>
        <div>
          <div style={{ fontSize: 20, fontWeight: 800, color: BRAND.white, fontFamily: "system-ui" }}>Callback Scheduled</div>
          <div style={{ fontSize: 16, color: BRAND.textMuted, fontFamily: "system-ui" }}>Tomorrow 1-3pm • Owner notified</div>
        </div>
      </div>

      {/* SMS sent confirmation */}
      <div style={{ position: "absolute", bottom: 100, right: 100, opacity: smsOpacity, transform: `scale(${smsScale})`, backgroundColor: BRAND.darkSurface2, borderRadius: 20, padding: "18px 26px", border: `2px solid ${BRAND.success}40`, display: "flex", alignItems: "center", gap: 16, boxShadow: `0 12px 40px ${BRAND.dark}60` }}>
        <div style={{ width: 44, height: 44, borderRadius: "50%", backgroundColor: `${BRAND.success}20`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={BRAND.success} strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>
        </div>
        <div>
          <div style={{ fontSize: 20, fontWeight: 800, color: BRAND.white, fontFamily: "system-ui" }}>SMS Confirmation Sent</div>
          <div style={{ fontSize: 16, color: BRAND.textMuted, fontFamily: "system-ui" }}>Callback details texted to caller</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
