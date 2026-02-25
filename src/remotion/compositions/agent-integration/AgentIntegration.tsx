import { AbsoluteFill, Sequence } from "remotion";
import { BRAND, SCENES } from "./constants";
import { SceneIntro } from "./SceneIntro";
import { SceneAgentSetup } from "./SceneAgentSetup";
import { ScenePhoneOffer } from "./ScenePhoneOffer";
import { SceneTextOffer } from "./SceneTextOffer";
import { SceneLiveDemo } from "./SceneLiveDemo";
import { SceneCTA } from "./SceneCTA";

export const AgentIntegration: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.dark }}>
      {/* Audio placeholder — uncomment when voiceover/music assets are ready:
      <Sequence from={5} durationInFrames={DURATION_FRAMES - 5}>
        <Audio src={staticFile("assets/agent-integration/audio/voiceover.mp3")} volume={1} />
      </Sequence>
      */}

      <Sequence from={SCENES.intro.start} durationInFrames={SCENES.intro.duration}>
        <SceneIntro />
      </Sequence>

      <Sequence from={SCENES.agentSetup.start} durationInFrames={SCENES.agentSetup.duration}>
        <SceneAgentSetup />
      </Sequence>

      <Sequence from={SCENES.phoneOffer.start} durationInFrames={SCENES.phoneOffer.duration}>
        <ScenePhoneOffer />
      </Sequence>

      <Sequence from={SCENES.textOffer.start} durationInFrames={SCENES.textOffer.duration}>
        <SceneTextOffer />
      </Sequence>

      <Sequence from={SCENES.liveDemo.start} durationInFrames={SCENES.liveDemo.duration}>
        <SceneLiveDemo />
      </Sequence>

      <Sequence from={SCENES.cta.start} durationInFrames={SCENES.cta.duration}>
        <SceneCTA />
      </Sequence>
    </AbsoluteFill>
  );
};
