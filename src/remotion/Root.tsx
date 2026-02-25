import { Composition } from "remotion";
import { builtInVideos } from "./registry";
import { bookednowPortraitConfig } from "./compositions/bookednow/config";
import { agentIntegrationPortraitConfig } from "./compositions/agent-integration/config";
import { DynamicComposition } from "./compositions/DynamicComposition";
import { generatedCompositions } from "./compositions/generated/registry";
import type { DynamicVideoMeta } from "./types";

// Try to load dynamic videos from JSON (Node.js context for Remotion CLI)
let dynamicVideos: DynamicVideoMeta[] = [];
try {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const fs = require("fs");
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const path = require("path");
  const dataPath = path.join(process.cwd(), "data", "videos.json");
  if (fs.existsSync(dataPath)) {
    const data = JSON.parse(fs.readFileSync(dataPath, "utf-8"));
    dynamicVideos = data.videos || [];
  }
} catch {
  // Not in Node.js context (browser), dynamic videos loaded via server actions
}

// Portrait configs for built-in videos
const portraitConfigs = [bookednowPortraitConfig, agentIntegrationPortraitConfig];

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Built-in landscape compositions */}
      {builtInVideos.map((video) => (
        <Composition
          key={video.id}
          id={video.id}
          component={video.component}
          durationInFrames={video.durationInFrames}
          fps={video.fps}
          width={video.width}
          height={video.height}
        />
      ))}

      {/* Built-in portrait compositions */}
      {portraitConfigs.map((video) => (
        <Composition
          key={video.id}
          id={video.id}
          component={video.component}
          durationInFrames={video.durationInFrames}
          fps={video.fps}
          width={video.width}
          height={video.height}
        />
      ))}

      {/* Dynamic landscape compositions */}
      {dynamicVideos.map((meta) => (
        <Composition
          key={meta.id}
          id={meta.id}
          component={DynamicComposition}
          durationInFrames={meta.durationInFrames}
          fps={meta.fps}
          width={meta.width}
          height={meta.height}
        />
      ))}

      {/* Dynamic portrait compositions — DynamicComposition is responsive via useVideoConfig() */}
      {dynamicVideos.map((meta) => (
        <Composition
          key={`${meta.id}-portrait`}
          id={`${meta.id}-portrait`}
          component={DynamicComposition}
          durationInFrames={meta.durationInFrames}
          fps={meta.fps}
          width={1080}
          height={1920}
        />
      ))}

      {/* Generated compositions from AI studio */}
      {generatedCompositions.map(({ id, component }) => {
        const meta = dynamicVideos.find((v) => v.id === id);
        if (!meta) return null;
        return (
          <Composition
            key={id}
            id={id}
            component={component}
            durationInFrames={meta.durationInFrames}
            fps={meta.fps}
            width={meta.width}
            height={meta.height}
          />
        );
      })}
    </>
  );
};
