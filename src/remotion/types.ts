import type React from "react";

/** Scene entry for sidebar navigation + seek */
export type SceneInfo = {
  time: string;
  name: string;
  description: string;
  startFrame: number;
};

/** Aspect ratio variants */
export type AspectRatio = "16:9" | "9:16";

/** Config describing a built-in video composition */
export type BuiltInVideoConfig = {
  id: string;
  title: string;
  description: string;
  fps: number;
  durationInFrames: number;
  width: number;
  height: number;
  component: React.FC;
  scenes: SceneInfo[];
  source: "builtin";
  thumbnailPath: string | null;
};

/** JSON-serializable metadata for dynamically created videos (no component) */
export type DynamicVideoMeta = {
  id: string;
  title: string;
  description: string;
  fps: number;
  durationInFrames: number;
  width: number;
  height: number;
  scenes: SceneInfo[];
  source: "dynamic";
  thumbnailPath: string | null;
  createdAt: string;
};

/** Union type used by the UI — dynamic entries get component attached at runtime */
export type VideoEntry = BuiltInVideoConfig | (DynamicVideoMeta & { component: React.FC });

/** Chat message in video generation conversation */
export type ChatMessage = {
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  files?: Array<{ name: string; content: string }>;
};

/** Chat session data persisted to disk */
export type ChatData = {
  videoId: string;
  messages: ChatMessage[];
  currentFiles: Array<{ name: string; content: string }>;
  videoMeta: {
    title: string;
    description: string;
    fps: number;
    durationInFrames: number;
    width: number;
    height: number;
    scenes: SceneInfo[];
  } | null;
};

/** Legacy alias for backwards compat with existing code */
export type VideoConfig = {
  id: string;
  title: string;
  description: string;
  fps: number;
  durationInFrames: number;
  width: number;
  height: number;
  component: React.FC;
  scenes: SceneInfo[];
  source?: "builtin" | "dynamic";
  thumbnailPath?: string | null;
  createdAt?: string;
};
