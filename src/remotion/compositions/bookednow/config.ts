import type { VideoConfig } from "../../types";
import { BookedNowExplainer } from "./BookedNowExplainer";
import { BookedNowExplainerPortrait } from "./BookedNowExplainerPortrait";
import { DURATION_FRAMES, FPS } from "./constants";

export const bookednowConfig: VideoConfig = {
  id: "BookedNowExplainer",
  title: "BookedNow Explainer",
  description: "60-second explainer — missed calls, AI receptionist, features, pricing",
  fps: FPS,
  durationInFrames: DURATION_FRAMES,
  width: 1920,
  height: 1080,
  component: BookedNowExplainer,
  source: "builtin",
  thumbnailPath: null,
  scenes: [
    { time: "0:00 – 0:04", name: "Logo Intro", description: "Brand reveal with animated orbs", startFrame: 0 },
    { time: "0:04 – 0:11", name: "The Problem", description: "Missed calls = lost revenue", startFrame: 103 },
    { time: "0:11 – 0:21", name: "The Solution", description: "BookedNow introduction + hero screenshot", startFrame: 322 },
    { time: "0:21 – 0:32", name: "AI Voice Demo", description: "Live conversation simulation", startFrame: 626 },
    { time: "0:32 – 0:44", name: "Features", description: "6 features + screenshot", startFrame: 963 },
    { time: "0:44 – 0:52", name: "How It Works", description: "4-step setup flow", startFrame: 1302 },
    { time: "0:52 – 0:59", name: "Pricing", description: "Plans + screenshot", startFrame: 1562 },
    { time: "0:59 – 1:05", name: "Call to Action", description: "Free trial + contact info", startFrame: 1758 },
  ],
};

export const bookednowPortraitConfig: VideoConfig = {
  ...bookednowConfig,
  id: "BookedNowExplainer-portrait",
  width: 1080,
  height: 1920,
  component: BookedNowExplainerPortrait,
};
