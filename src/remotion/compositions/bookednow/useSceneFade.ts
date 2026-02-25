import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";

/**
 * Returns an opacity value that fades out in the last `fadeFrames` of the scene.
 * Uses the Sequence's durationInFrames from useVideoConfig().
 */
export function useSceneFade(fadeFrames = 20): number {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  return interpolate(
    frame,
    [durationInFrames - fadeFrames, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
}
