import { AbsoluteFill, Audio, Sequence, interpolate, useCurrentFrame } from "remotion";
import { staticFile } from "remotion";
import { DURATION_FRAMES, FPS, SCENES } from "./constants";
import { SceneIntro } from "./SceneIntro";
import { SceneProblem } from "./SceneProblem";
import { SceneSolution } from "./SceneSolution";
import { SceneVoiceDemo } from "./SceneVoiceDemo";
import { SceneFeatures } from "./SceneFeatures";
import { SceneHowItWorks } from "./SceneHowItWorks";
import { ScenePricing } from "./ScenePricing";
import { SceneCTA } from "./SceneCTA";
import { ScrollingMontage } from "./ScrollingMontage";

const MUSIC_VOLUME = 0.12; // low background level under voiceover

export const BookedNowExplainer: React.FC = () => {
  const frame = useCurrentFrame();

  // Fade music out in the last 3 seconds
  const musicFade = interpolate(
    frame,
    [DURATION_FRAMES - 90, DURATION_FRAMES],
    [MUSIC_VOLUME, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Fade music in during first second
  const musicIn = interpolate(
    frame,
    [0, 30],
    [0, MUSIC_VOLUME],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const currentMusicVol = Math.min(musicIn, musicFade);

  return (
    <AbsoluteFill style={{ backgroundColor: "#1E2A3A" }}>
      {/* === VOICEOVER — single continuous track starting at frame 5 === */}
      <Sequence from={5} durationInFrames={DURATION_FRAMES - 5}>
        <Audio src={staticFile("assets/audio/voiceover.mp3")} volume={1} />
      </Sequence>

      {/* === BACKGROUND MUSIC — 3 segments stitched together === */}
      {/* Music A: 0-30s (frames 0-900) */}
      <Sequence from={0} durationInFrames={30 * FPS}>
        <Audio src={staticFile("assets/audio/music-a.mp3")} volume={currentMusicVol} />
      </Sequence>
      {/* Music B: 30-60s (frames 900-1800) */}
      <Sequence from={30 * FPS} durationInFrames={30 * FPS}>
        <Audio src={staticFile("assets/audio/music-b.mp3")} volume={currentMusicVol} />
      </Sequence>
      {/* Music C: 60-75s (frames 1800-end) — outro */}
      <Sequence from={60 * FPS} durationInFrames={15 * FPS}>
        <Audio src={staticFile("assets/audio/music-c.mp3")} volume={currentMusicVol} />
      </Sequence>

      {/* === VISUAL SCENES === */}

      <Sequence from={SCENES.intro.start} durationInFrames={SCENES.intro.duration}>
        <SceneIntro />
      </Sequence>

      <Sequence from={SCENES.problem.start} durationInFrames={SCENES.problem.duration}>
        <SceneProblem />
      </Sequence>

      <Sequence from={SCENES.solution.start} durationInFrames={SCENES.solution.duration}>
        <SceneSolution />
      </Sequence>

      <Sequence from={SCENES.voiceDemo.start} durationInFrames={SCENES.voiceDemo.duration}>
        <SceneVoiceDemo />
      </Sequence>

      <Sequence from={SCENES.features.start} durationInFrames={SCENES.features.duration}>
        <SceneFeatures />
      </Sequence>

      <Sequence from={SCENES.howItWorks.start} durationInFrames={SCENES.howItWorks.duration}>
        <SceneHowItWorks />
      </Sequence>

      <Sequence from={SCENES.pricing.start} durationInFrames={SCENES.pricing.duration}>
        <ScenePricing />
      </Sequence>

      <Sequence from={SCENES.cta.start} durationInFrames={SCENES.cta.duration}>
        <SceneCTA />
      </Sequence>

      {/* === SCROLLING IMAGE MONTAGE — overlay on top of scenes at low opacity === */}
      <ScrollingMontage />
    </AbsoluteFill>
  );
};
