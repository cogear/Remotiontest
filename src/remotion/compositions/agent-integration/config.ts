import type { VideoConfig } from "../../types";
import { AgentIntegration } from "./AgentIntegration";
import { AgentIntegrationPortrait } from "./AgentIntegrationPortrait";
import { DURATION_FRAMES, FPS } from "./constants";

export const agentIntegrationConfig: VideoConfig = {
  id: "AgentIntegration",
  title: "Agent Integration",
  description: "60-second video — AI agent setup, phone offers, text offers, live demo",
  fps: FPS,
  durationInFrames: DURATION_FRAMES,
  width: 1920,
  height: 1080,
  component: AgentIntegration,
  source: "builtin",
  thumbnailPath: null,
  scenes: [
    { time: "0:00 – 0:05", name: "Intro", description: "Logo + agent integration badge", startFrame: 0 },
    { time: "0:05 – 0:17", name: "Agent Setup", description: "Configure your AI agent in minutes", startFrame: 140 },
    { time: "0:17 – 0:29", name: "Phone Offers", description: "Turn interest into scheduled callbacks", startFrame: 490 },
    { time: "0:29 – 0:41", name: "Text Offers", description: "SMS confirmations, reminders, follow-ups", startFrame: 850 },
    { time: "0:41 – 0:51", name: "Live Demo", description: "Phone + text offers working together", startFrame: 1210 },
    { time: "0:51 – 1:00", name: "Call to Action", description: "Try agent integration free", startFrame: 1510 },
  ],
};

export const agentIntegrationPortraitConfig: VideoConfig = {
  ...agentIntegrationConfig,
  id: "AgentIntegration-portrait",
  width: 1080,
  height: 1920,
  component: AgentIntegrationPortrait,
};
