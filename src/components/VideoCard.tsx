"use client";

import { useState } from "react";
import { ThumbnailGenerator } from "./ThumbnailGenerator";
import type { VideoEntry } from "@/remotion/types";

type Props = {
  video: VideoEntry;
  isSelected: boolean;
  onSelect: () => void;
  onThumbnailGenerated?: () => void;
};

export function VideoCard({ video, isSelected, onSelect, onThumbnailGenerated }: Props) {
  const [thumbnailPath, setThumbnailPath] = useState(
    video.thumbnailPath ?? null
  );
  const [cacheBust, setCacheBust] = useState(Date.now());

  const formatDuration = (frames: number, fps: number) => {
    const secs = Math.round(frames / fps);
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <div
      onClick={onSelect}
      className={`rounded-xl border p-4 text-left transition-all cursor-pointer ${
        isSelected
          ? "border-indigo-500 bg-indigo-500/10 ring-1 ring-indigo-500/50"
          : "border-zinc-800 bg-zinc-900 hover:border-zinc-700"
      }`}
    >
      {/* Thumbnail */}
      {thumbnailPath ? (
        <div className="relative mb-3 overflow-hidden rounded-lg aspect-video bg-zinc-800 group">
          <img
            src={`${thumbnailPath}?t=${cacheBust}`}
            alt={video.title}
            className="h-full w-full object-cover"
          />
          <a
            href={`${thumbnailPath}?t=${cacheBust}`}
            download={`${video.id}-thumbnail.png`}
            onClick={(e) => e.stopPropagation()}
            className="absolute bottom-2 right-2 rounded-md bg-black/60 p-1.5 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/80"
            title="Download thumbnail"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
          </a>
        </div>
      ) : (
        <div className="mb-3 flex items-center justify-center rounded-lg aspect-video bg-gradient-to-br from-zinc-800 to-zinc-900">
          <span className="text-3xl text-zinc-600">
            {video.title.charAt(0)}
          </span>
        </div>
      )}

      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold text-zinc-100">{video.title}</h3>
        <span
          className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium ${
            video.source === "builtin"
              ? "bg-indigo-500/20 text-indigo-300"
              : "bg-teal-500/20 text-teal-300"
          }`}
        >
          {video.source === "builtin" ? "Built-in" : "Custom"}
        </span>
      </div>

      <p className="mt-1 text-sm text-zinc-400 line-clamp-2">
        {video.description}
      </p>

      {/* Metadata */}
      <div className="mt-3 flex gap-3 text-xs text-zinc-500">
        <span>
          {video.width}x{video.height}
        </span>
        <span>{video.fps} fps</span>
        <span>{formatDuration(video.durationInFrames, video.fps)}</span>
      </div>

      {/* Thumbnail Generator */}
      <div onClick={(e) => e.stopPropagation()}>
        <ThumbnailGenerator
          videoId={video.id}
          videoTitle={video.title}
          videoDescription={video.description}
          scenes={video.scenes}
          isBuiltin={video.source === "builtin"}
          onGenerated={(path) => {
            setThumbnailPath(path);
            setCacheBust(Date.now());
            onThumbnailGenerated?.();
          }}
        />
      </div>
    </div>
  );
}
