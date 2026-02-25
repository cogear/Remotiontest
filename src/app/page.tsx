"use client";

import { Player, PlayerRef } from "@remotion/player";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { RenderControls } from "@/components/RenderControls";
import { VideoCard } from "@/components/VideoCard";
import { CreateVideoForm } from "@/components/CreateVideoForm";
import { AspectRatioToggle } from "@/components/AspectRatioToggle";
import { mergeVideos } from "@/remotion/registry";
import { getDynamicVideos, getBuiltinThumbnails } from "@/app/actions/videos";
import { BookedNowExplainerPortrait } from "@/remotion/compositions/bookednow/BookedNowExplainerPortrait";
import { AgentIntegrationPortrait } from "@/remotion/compositions/agent-integration/AgentIntegrationPortrait";
import { DynamicComposition } from "@/remotion/compositions/DynamicComposition";
import type { AspectRatio, VideoEntry } from "@/remotion/types";

/** Map of portrait components by base video ID — scenes are self-responsive via useLayout() */
const portraitComponents: Record<string, React.FC> = {
  BookedNowExplainer: BookedNowExplainerPortrait,
  AgentIntegration: AgentIntegrationPortrait,
};

export default function Home() {
  const playerRef = useRef<PlayerRef>(null);
  const [allVideos, setAllVideos] = useState<VideoEntry[]>([]);
  const [selectedId, setSelectedId] = useState<string>("");
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>("16:9");
  const [loaded, setLoaded] = useState(false);

  const loadVideos = useCallback(async () => {
    const [dynamicMetas, builtinThumbs] = await Promise.all([
      getDynamicVideos(),
      getBuiltinThumbnails(),
    ]);
    const merged = mergeVideos(dynamicMetas);
    // Apply stored builtin thumbnails
    for (const v of merged) {
      if (v.source === "builtin" && builtinThumbs[v.id]) {
        v.thumbnailPath = builtinThumbs[v.id];
      }
    }
    setAllVideos(merged);
    if (!selectedId || !merged.find((v) => v.id === selectedId)) {
      setSelectedId(merged[0]?.id ?? "");
    }
    setLoaded(true);
  }, [selectedId]);

  useEffect(() => {
    loadVideos();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const video = allVideos.find((v) => v.id === selectedId);

  const getComponent = (): React.FC | null => {
    if (!video) return null;
    if (aspectRatio === "16:9") return video.component;
    // Portrait: use known portrait component or dynamic portrait wrapper
    if (video.source === "builtin" && portraitComponents[video.id]) {
      return portraitComponents[video.id];
    }
    return DynamicComposition;
  };

  const getPlayerDimensions = () => {
    if (aspectRatio === "9:16") return { width: 1080, height: 1920 };
    return { width: video?.width ?? 1920, height: video?.height ?? 1080 };
  };

  if (!loaded) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950 text-zinc-400">
        Loading...
      </div>
    );
  }

  const component = getComponent();
  const dims = getPlayerDimensions();

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <h1 className="mb-2 text-3xl font-bold tracking-tight">
          Remotion Video Studio
        </h1>
        <p className="mb-6 text-zinc-400">
          Select a video to preview and render
        </p>

        {/* Video Selector Grid */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {allVideos.map((v) => (
            <VideoCard
              key={v.id}
              video={v}
              isSelected={v.id === selectedId}
              onSelect={() => setSelectedId(v.id)}
              onThumbnailGenerated={loadVideos}
            />
          ))}
          <Link
            href="/studio/new"
            className="flex min-h-[200px] items-center justify-center rounded-xl border-2 border-dashed border-indigo-700 bg-indigo-950/20 text-indigo-400 transition-all hover:border-indigo-500 hover:bg-indigo-950/30 hover:text-indigo-300"
          >
            <div className="text-center px-4">
              <svg className="mx-auto mb-2 h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456Z" />
              </svg>
              <div className="text-sm font-medium">Create with AI</div>
              <div className="mt-1 text-xs text-indigo-500">
                Chat with Claude to build a video
              </div>
            </div>
          </Link>
          <CreateVideoForm onCreated={loadVideos} />
        </div>

        {video && component && (
          <>
            {/* Aspect Ratio Toggle */}
            <div className="mb-4 flex items-center gap-4">
              <AspectRatioToggle
                value={aspectRatio}
                onChange={setAspectRatio}
              />
              <span className="text-sm text-zinc-500">
                {dims.width}x{dims.height}
              </span>
            </div>

            {/* Player */}
            <div
              className="mb-8 overflow-hidden rounded-xl border border-zinc-800 bg-black"
              style={{
                maxWidth: aspectRatio === "9:16" ? 400 : undefined,
                margin: aspectRatio === "9:16" ? "0 auto 2rem" : undefined,
              }}
            >
              <Player
                key={`${video.id}-${aspectRatio}`}
                ref={playerRef}
                component={component}
                durationInFrames={video.durationInFrames}
                fps={video.fps}
                compositionWidth={dims.width}
                compositionHeight={dims.height}
                style={{ width: "100%" }}
                controls
                loop
                acknowledgeRemotionLicense
              />
            </div>

            {/* Info + Render */}
            <div className="grid gap-6 md:grid-cols-2">
              {/* Scene breakdown */}
              <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
                <h2 className="mb-4 text-lg font-semibold">Scene Breakdown</h2>
                {video.scenes.length === 0 ? (
                  <p className="text-sm text-zinc-500">
                    No scene data available.
                  </p>
                ) : (
                  <div className="space-y-2 text-sm">
                    {video.scenes.map((scene, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-zinc-800 cursor-pointer"
                        onClick={() => {
                          playerRef.current?.seekTo(scene.startFrame);
                        }}
                      >
                        <span className="w-24 shrink-0 font-mono text-zinc-500">
                          {scene.time}
                        </span>
                        <span className="font-medium text-zinc-200">
                          {scene.name}
                        </span>
                        <span className="text-zinc-500">
                          — {scene.description}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Render Controls */}
              <RenderControls
                compositionId={video.id}
                inputProps={{}}
                aspectRatio={aspectRatio}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
