import { useVideoConfig } from "remotion";

/**
 * Provides responsive layout values for scenes that need to work
 * in both 16:9 (1920x1080) and 9:16 (1080x1920) aspect ratios.
 */
export function useLayout() {
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;
  // Scale factor for pixel dimensions relative to 1920px landscape baseline
  const sc = width / 1920;
  // Font scale — boosted slightly above raw scale so text stays readable
  const fs = isPortrait ? 1 : 1;

  return { isPortrait, sc, fs, width, height };
}
