import type { VideoConfig, DynamicVideoMeta, VideoEntry } from "./types";
import { bookednowConfig } from "./compositions/bookednow/config";
import { agentIntegrationConfig } from "./compositions/agent-integration/config";
import { DynamicComposition } from "./compositions/DynamicComposition";

/** All built-in video configs (landscape only — portrait handled separately) */
export const builtInVideos: VideoConfig[] = [
  bookednowConfig,
  agentIntegrationConfig,
];

/** Legacy export for backwards compat */
export const videos: VideoConfig[] = builtInVideos;

export function getVideoById(id: string): VideoConfig | undefined {
  return builtInVideos.find((v) => v.id === id);
}

/** Returns built-in configs typed as VideoEntry */
export function getBuiltInVideos(): VideoEntry[] {
  return builtInVideos.map((v) => ({
    ...v,
    source: "builtin" as const,
    thumbnailPath: v.thumbnailPath ?? null,
  }));
}

/** Attaches DynamicComposition component to a DynamicVideoMeta */
export function hydrateDynamic(meta: DynamicVideoMeta): VideoEntry {
  return {
    ...meta,
    component: DynamicComposition,
  };
}

/** Combines built-in + dynamic videos into a single VideoEntry[] */
export function mergeVideos(dynamicMetas: DynamicVideoMeta[]): VideoEntry[] {
  const builtIn = getBuiltInVideos();
  const dynamic = dynamicMetas.map(hydrateDynamic);
  return [...builtIn, ...dynamic];
}
