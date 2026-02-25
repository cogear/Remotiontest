import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

type HelloWorldProps = {
  title: string;
  color: string;
};

export const HelloWorld: React.FC<HelloWorldProps> = ({ title, color }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  const scale = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 200 },
  });

  const rotation = interpolate(frame, [0, 150], [0, 360]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "white",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Animated background circle */}
      <div
        style={{
          position: "absolute",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: `linear-gradient(${rotation}deg, ${color}, ${color}88)`,
          opacity: opacity * 0.3,
          transform: `scale(${scale * 1.5})`,
        }}
      />

      {/* Title text */}
      <div
        style={{
          opacity,
          transform: `scale(${scale})`,
          fontSize: 80,
          fontWeight: "bold",
          color,
          textAlign: "center",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {title}
      </div>

      {/* Frame counter */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          opacity: interpolate(frame, [20, 40], [0, 0.5], {
            extrapolateRight: "clamp",
          }),
          fontSize: 20,
          color: "#666",
          fontFamily: "monospace",
        }}
      >
        Frame {frame}
      </div>
    </AbsoluteFill>
  );
};
