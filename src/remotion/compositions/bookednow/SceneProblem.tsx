import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND } from "./constants";
import { useSceneFade } from "./useSceneFade";
import { useLayout } from "./useLayout";

const PhoneIcon: React.FC<{ size: number; style?: React.CSSProperties }> = ({ size, style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const XIcon: React.FC<{ size: number; style?: React.CSSProperties }> = ({ size, style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={style}>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

export const SceneProblem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { isPortrait, fs } = useLayout();

  const headOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const headY = interpolate(frame, [0, 20], [40, 0], { extrapolateRight: "clamp" });
  const ringPhase = Math.sin(frame * 0.8) * (frame < 100 ? 1 : 0);
  const phoneRotate = ringPhase * 15;
  const phoneOpacity = interpolate(frame, [25, 40], [0, 1], { extrapolateRight: "clamp" });
  const xOpacity = interpolate(frame, [80, 95], [0, 1], { extrapolateRight: "clamp" });
  const xScale = spring({ frame: Math.max(0, frame - 80), fps, config: { damping: 8, stiffness: 300 } });
  const stat1Opacity = interpolate(frame, [100, 115], [0, 1], { extrapolateRight: "clamp" });
  const stat1Y = interpolate(frame, [100, 115], [30, 0], { extrapolateRight: "clamp" });
  const stat2Opacity = interpolate(frame, [120, 135], [0, 1], { extrapolateRight: "clamp" });
  const stat2Y = interpolate(frame, [120, 135], [30, 0], { extrapolateRight: "clamp" });
  const stat3Opacity = interpolate(frame, [140, 155], [0, 1], { extrapolateRight: "clamp" });
  const stat3Y = interpolate(frame, [140, 155], [30, 0], { extrapolateRight: "clamp" });
  const exitOpacity = useSceneFade(25);

  if (isPortrait) {
    return (
      <AbsoluteFill style={{ backgroundColor: BRAND.dark, opacity: exitOpacity }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", height: "100%", padding: "100px 60px", gap: 60 }}>
          {/* Title section */}
          <div style={{ textAlign: "center", opacity: headOpacity, transform: `translateY(${headY}px)` }}>
            <div style={{ fontSize: 88 * fs, fontWeight: 900, color: BRAND.white, fontFamily: "system-ui, sans-serif", lineHeight: 1.15 }}>
              Every Missed Call Is
              <br />
              <span style={{ color: "#EF4444" }}>Lost Revenue</span>
            </div>
          </div>

          {/* Phone icon */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
            <div style={{ opacity: phoneOpacity, transform: `rotate(${phoneRotate}deg)`, color: BRAND.textMuted }}>
              <PhoneIcon size={120} />
            </div>
            <div style={{ position: "absolute", opacity: xOpacity, transform: `scale(${xScale})` }}>
              <XIcon size={80} />
            </div>
          </div>

          {/* Stats - vertical column */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 50 }}>
            <div style={{ opacity: stat1Opacity, transform: `translateY(${stat1Y}px)`, textAlign: "center" }}>
              <div style={{ fontSize: 76 * fs, fontWeight: 900, color: "#EF4444", fontFamily: "system-ui" }}>15-20</div>
              <div style={{ fontSize: 28 * fs, color: BRAND.textMuted, fontFamily: "system-ui", marginTop: 8, fontWeight: 500 }}>Missed calls / week</div>
            </div>
            <div style={{ opacity: stat2Opacity, transform: `translateY(${stat2Y}px)`, textAlign: "center" }}>
              <div style={{ fontSize: 76 * fs, fontWeight: 900, color: "#EF4444", fontFamily: "system-ui" }}>$2,000+</div>
              <div style={{ fontSize: 28 * fs, color: BRAND.textMuted, fontFamily: "system-ui", marginTop: 8, fontWeight: 500 }}>Lost revenue / month</div>
            </div>
            <div style={{ opacity: stat3Opacity, transform: `translateY(${stat3Y}px)`, textAlign: "center" }}>
              <div style={{ fontSize: 76 * fs, fontWeight: 900, color: "#EF4444", fontFamily: "system-ui" }}>10+ hrs</div>
              <div style={{ fontSize: 28 * fs, color: BRAND.textMuted, fontFamily: "system-ui", marginTop: 8, fontWeight: 500 }}>On the phone / week</div>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.dark, opacity: exitOpacity }}>
      <div style={{ position: "absolute", top: 80, width: "100%", textAlign: "center", opacity: headOpacity, transform: `translateY(${headY}px)`, padding: "0 40px" }}>
        <div style={{ fontSize: 88 * fs, fontWeight: 900, color: BRAND.white, fontFamily: "system-ui, sans-serif", lineHeight: 1.15 }}>
          Every Missed Call Is
          <br />
          <span style={{ color: "#EF4444" }}>Lost Revenue</span>
        </div>
      </div>

      <div style={{ position: "absolute", top: 380, left: "50%", transform: "translateX(-50%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ opacity: phoneOpacity, transform: `rotate(${phoneRotate}deg)`, color: BRAND.textMuted }}>
          <PhoneIcon size={120} />
        </div>
        <div style={{ position: "absolute", opacity: xOpacity, transform: `scale(${xScale})` }}>
          <XIcon size={80} />
        </div>
      </div>

      <div style={{
        position: "absolute",
        bottom: 140,
        width: "100%",
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        gap: 120,
      }}>
        <div style={{ opacity: stat1Opacity, transform: `translateY(${stat1Y}px)`, textAlign: "center" }}>
          <div style={{ fontSize: 76 * fs, fontWeight: 900, color: "#EF4444", fontFamily: "system-ui" }}>15-20</div>
          <div style={{ fontSize: 28 * fs, color: BRAND.textMuted, fontFamily: "system-ui", marginTop: 8, fontWeight: 500 }}>Missed calls / week</div>
        </div>
        <div style={{ opacity: stat2Opacity, transform: `translateY(${stat2Y}px)`, textAlign: "center" }}>
          <div style={{ fontSize: 76 * fs, fontWeight: 900, color: "#EF4444", fontFamily: "system-ui" }}>$2,000+</div>
          <div style={{ fontSize: 28 * fs, color: BRAND.textMuted, fontFamily: "system-ui", marginTop: 8, fontWeight: 500 }}>Lost revenue / month</div>
        </div>
        <div style={{ opacity: stat3Opacity, transform: `translateY(${stat3Y}px)`, textAlign: "center" }}>
          <div style={{ fontSize: 76 * fs, fontWeight: 900, color: "#EF4444", fontFamily: "system-ui" }}>10+ hrs</div>
          <div style={{ fontSize: 28 * fs, color: BRAND.textMuted, fontFamily: "system-ui", marginTop: 8, fontWeight: 500 }}>On the phone / week</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
