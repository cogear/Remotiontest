// BookedNow brand colors
export const BRAND = {
  primary: "#4D8DC9", // soft blue
  primaryDark: "#3A7ABF",
  accent: "#5CB8A5", // soft teal
  dark: "#1E2A3A", // charcoal background
  darkSurface: "#253347",
  darkSurface2: "#2C3B50",
  light: "#F5F7FA",
  text: "#E8ECF1",
  textMuted: "#8B9BB4",
  success: "#22C55E",
  warning: "#F59E0B",
  white: "#FFFFFF",
  gradient: "linear-gradient(135deg, #4D8DC9, #5CB8A5)",
};

// Video settings
export const FPS = 30;
export const DURATION_FRAMES = 1950; // ~65s to give breathing room after voiceover ends at ~62s

// Scene timings synced to voiceover timestamps
// Voiceover section starts are offset -10 frames so visuals appear before the VO begins
export const SCENES = {
  // Scene 1: Logo intro (VO starts at frame 0)
  intro: { start: 0, duration: 123 },
  // Scene 2: The Problem (VO starts at frame 113)
  problem: { start: 103, duration: 239 },
  // Scene 3: Solution reveal (VO starts at frame 332)
  solution: { start: 322, duration: 324 },
  // Scene 4: AI Voice Demo (VO starts at frame 636)
  voiceDemo: { start: 626, duration: 357 },
  // Scene 5: Features showcase (VO starts at frame 973)
  features: { start: 963, duration: 359 },
  // Scene 6: How it works (VO starts at frame 1312)
  howItWorks: { start: 1302, duration: 280 },
  // Scene 7: Pricing (VO starts at frame 1572)
  pricing: { start: 1562, duration: 216 },
  // Scene 8: CTA (VO starts at frame 1768)
  cta: { start: 1758, duration: 192 },
};
