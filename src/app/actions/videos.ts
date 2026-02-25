"use server";

import fs from "fs";
import path from "path";
import type { DynamicVideoMeta } from "@/remotion/types";

const DATA_PATH = path.join(process.cwd(), "data", "videos.json");

type VideosStore = {
  videos: DynamicVideoMeta[];
  builtinThumbnails: Record<string, string | null>;
};

function ensureStore(): VideosStore {
  const dir = path.dirname(DATA_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(DATA_PATH)) {
    const initial: VideosStore = {
      videos: [],
      builtinThumbnails: {
        BookedNowExplainer: null,
        AgentIntegration: null,
      },
    };
    fs.writeFileSync(DATA_PATH, JSON.stringify(initial, null, 2));
    return initial;
  }
  return JSON.parse(fs.readFileSync(DATA_PATH, "utf-8"));
}

function writeStore(store: VideosStore) {
  fs.writeFileSync(DATA_PATH, JSON.stringify(store, null, 2));
}

export async function getDynamicVideos(): Promise<DynamicVideoMeta[]> {
  const store = ensureStore();
  return store.videos;
}

export async function createVideo(
  title: string,
  description: string
): Promise<DynamicVideoMeta> {
  const store = ensureStore();
  const meta: DynamicVideoMeta = {
    id: `custom-${Date.now()}`,
    title,
    description,
    fps: 30,
    durationInFrames: 900,
    width: 1920,
    height: 1080,
    scenes: [],
    source: "dynamic",
    thumbnailPath: null,
    createdAt: new Date().toISOString(),
  };
  store.videos.push(meta);
  writeStore(store);
  return meta;
}

export async function updateVideoThumbnail(
  videoId: string,
  thumbnailPath: string
): Promise<void> {
  const store = ensureStore();
  const video = store.videos.find((v) => v.id === videoId);
  if (video) {
    video.thumbnailPath = thumbnailPath;
  }
  // Also check builtin thumbnails
  if (videoId in store.builtinThumbnails) {
    store.builtinThumbnails[videoId] = thumbnailPath;
  }
  writeStore(store);
}

export async function getBuiltinThumbnails(): Promise<
  Record<string, string | null>
> {
  const store = ensureStore();
  return store.builtinThumbnails;
}

export async function createGeneratedVideo(
  videoId: string,
  title: string,
  description: string,
  meta: {
    fps: number;
    durationInFrames: number;
    width: number;
    height: number;
    scenes: Array<{
      time: string;
      name: string;
      description: string;
      startFrame: number;
    }>;
  }
): Promise<DynamicVideoMeta> {
  const store = ensureStore();
  // Check if it already exists (re-generation)
  const existing = store.videos.find((v) => v.id === videoId);
  if (existing) {
    existing.title = title;
    existing.description = description;
    existing.fps = meta.fps;
    existing.durationInFrames = meta.durationInFrames;
    existing.width = meta.width;
    existing.height = meta.height;
    existing.scenes = meta.scenes;
    writeStore(store);
    return existing;
  }

  const entry: DynamicVideoMeta = {
    id: videoId,
    title,
    description,
    fps: meta.fps,
    durationInFrames: meta.durationInFrames,
    width: meta.width,
    height: meta.height,
    scenes: meta.scenes,
    source: "dynamic",
    thumbnailPath: null,
    createdAt: new Date().toISOString(),
  };
  store.videos.push(entry);
  writeStore(store);
  return entry;
}

export async function updateGeneratedVideoMeta(
  videoId: string,
  meta: {
    title?: string;
    description?: string;
    fps?: number;
    durationInFrames?: number;
    width?: number;
    height?: number;
    scenes?: Array<{
      time: string;
      name: string;
      description: string;
      startFrame: number;
    }>;
  }
): Promise<void> {
  const store = ensureStore();
  const video = store.videos.find((v) => v.id === videoId);
  if (!video) return;
  if (meta.title) video.title = meta.title;
  if (meta.description) video.description = meta.description;
  if (meta.fps) video.fps = meta.fps;
  if (meta.durationInFrames) video.durationInFrames = meta.durationInFrames;
  if (meta.width) video.width = meta.width;
  if (meta.height) video.height = meta.height;
  if (meta.scenes) video.scenes = meta.scenes;
  writeStore(store);
}

export async function setBuiltinThumbnail(
  id: string,
  thumbnailPath: string
): Promise<void> {
  const store = ensureStore();
  store.builtinThumbnails[id] = thumbnailPath;
  writeStore(store);
}
