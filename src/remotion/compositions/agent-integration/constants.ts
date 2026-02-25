// Reuse BookedNow brand — same product, new video
export { BRAND } from "../bookednow/constants";

// Video settings
export const FPS = 30;
export const DURATION_FRAMES = 1800; // 60s

// Scene timings (will sync to voiceover once recorded)
export const SCENES = {
  intro: { start: 0, duration: 150 },       // 0:00–0:05
  agentSetup: { start: 140, duration: 360 }, // 0:05–0:17
  phoneOffer: { start: 490, duration: 370 }, // 0:17–0:29
  textOffer: { start: 850, duration: 370 },  // 0:29–0:41
  liveDemo: { start: 1210, duration: 310 },  // 0:41–0:51
  cta: { start: 1510, duration: 290 },       // 0:51–1:00
};
