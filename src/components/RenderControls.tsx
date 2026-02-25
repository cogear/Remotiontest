"use client";

import { useState, useTransition } from "react";
import { renderVideo, RenderState } from "@/app/actions/render";
import type { AspectRatio } from "@/remotion/types";

type RenderControlsProps = {
  compositionId: string;
  inputProps: Record<string, unknown>;
  aspectRatio?: AspectRatio;
};

export function RenderControls({
  compositionId,
  inputProps,
  aspectRatio = "16:9",
}: RenderControlsProps) {
  const [renderState, setRenderState] = useState<RenderState>({
    status: "idle",
  });
  const [isPending, startTransition] = useTransition();

  const effectiveId =
    aspectRatio === "9:16" ? `${compositionId}-portrait` : compositionId;

  const handleRender = () => {
    setRenderState({ status: "rendering", message: "Rendering video..." });

    startTransition(async () => {
      const result = await renderVideo(effectiveId, inputProps);
      setRenderState(result);
    });
  };

  const isRendering = renderState.status === "rendering" || isPending;

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
      <h2 className="mb-4 text-lg font-semibold">Render Video</h2>

      <p className="mb-3 text-xs text-zinc-500">
        Rendering: <span className="text-zinc-300">{effectiveId}</span>
        {aspectRatio === "9:16" && (
          <span className="ml-2 rounded bg-zinc-800 px-1.5 py-0.5 text-zinc-400">
            Portrait
          </span>
        )}
      </p>

      <button
        onClick={handleRender}
        disabled={isRendering}
        className="w-full rounded-lg bg-indigo-600 px-4 py-3 font-medium text-white transition-colors hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isRendering ? "Rendering..." : "Render MP4"}
      </button>

      {/* Status */}
      {renderState.status === "rendering" && (
        <div className="mt-4 flex items-center gap-2 text-sm text-zinc-400">
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-600 border-t-indigo-500" />
          {renderState.message}
        </div>
      )}

      {renderState.status === "done" && renderState.outputPath && (
        <div className="mt-4 space-y-3">
          <p className="text-sm text-green-400">{renderState.message}</p>
          <a
            href={renderState.outputPath}
            download
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
          >
            Download Video
          </a>
        </div>
      )}

      {renderState.status === "error" && (
        <div className="mt-4 rounded-lg bg-red-500/10 p-3">
          <p className="text-sm text-red-400">{renderState.message}</p>
        </div>
      )}

      <p className="mt-4 text-xs text-zinc-500">
        Renders locally using the Remotion CLI. This may take a moment.
      </p>
    </div>
  );
}
