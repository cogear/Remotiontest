"use client";

import { Player } from "@remotion/player";
import { PlayerErrorBoundary } from "./PlayerErrorBoundary";
import type { SceneInfo } from "@/remotion/types";

type Props = {
  component: React.FC | null;
  evalError: string | null;
  videoMeta: {
    fps: number;
    durationInFrames: number;
    width: number;
    height: number;
    scenes: Array<SceneInfo>;
  } | null;
  generationCount: number;
  onSendError?: (error: string) => void;
};

export function PreviewPanel({
  component,
  evalError,
  videoMeta,
  generationCount,
  onSendError,
}: Props) {
  if (evalError) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-xl border border-red-800 bg-red-950/20 p-8">
        <div className="mb-2 text-sm font-medium text-red-400">
          Build Error
        </div>
        <pre className="mb-4 max-w-full overflow-auto rounded bg-red-950 p-4 text-xs text-red-300">
          {evalError}
        </pre>
        {onSendError && (
          <button
            onClick={() => onSendError(evalError)}
            className="rounded-md bg-indigo-600 px-3 py-1.5 text-xs text-white hover:bg-indigo-500"
          >
            Send Error to Claude
          </button>
        )}
      </div>
    );
  }

  if (!component || !videoMeta) {
    return (
      <div className="flex h-full items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900">
        <div className="text-center text-zinc-500">
          <div className="mb-2 text-4xl">
            <svg
              className="mx-auto h-12 w-12"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z"
              />
            </svg>
          </div>
          <p className="text-sm">Preview will appear here</p>
          <p className="mt-1 text-xs text-zinc-600">
            Describe your video to get started
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col gap-4">
      {/* Player */}
      <div className="overflow-hidden rounded-xl border border-zinc-800 bg-black">
        <PlayerErrorBoundary
          key={generationCount}
          onError={onSendError}
        >
          <Player
            key={generationCount}
            component={component}
            durationInFrames={videoMeta.durationInFrames}
            fps={videoMeta.fps}
            compositionWidth={videoMeta.width}
            compositionHeight={videoMeta.height}
            style={{ width: "100%" }}
            controls
            loop
            acknowledgeRemotionLicense
          />
        </PlayerErrorBoundary>
      </div>

      {/* Scene breakdown */}
      {videoMeta.scenes.length > 0 && (
        <div className="overflow-y-auto rounded-xl border border-zinc-800 bg-zinc-900 p-4">
          <h3 className="mb-2 text-xs font-medium text-zinc-400 uppercase tracking-wider">
            Scenes
          </h3>
          <div className="space-y-1">
            {videoMeta.scenes.map((scene, i) => (
              <div
                key={i}
                className="flex items-center gap-2 rounded-md px-2 py-1.5 text-xs hover:bg-zinc-800"
              >
                <span className="w-20 shrink-0 font-mono text-zinc-500">
                  {scene.time}
                </span>
                <span className="font-medium text-zinc-300">{scene.name}</span>
                <span className="truncate text-zinc-500">
                  {scene.description}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
