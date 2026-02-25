"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { generateThumbnail, generateHookText } from "@/app/actions/thumbnail";
import type { SceneInfo } from "@/remotion/types";

type Props = {
  videoId: string;
  videoTitle: string;
  videoDescription: string;
  scenes: SceneInfo[];
  isBuiltin: boolean;
  onGenerated: (path: string) => void;
};

const builtinPrompts: Record<string, string> = {
  BookedNowExplainer:
    "Cinematic 16:9 thumbnail, futuristic AI voice assistant concept, glowing smartphone with colorful sound waves emanating outward, dramatic blue and teal neon lighting, dark studio background with subtle bokeh, shallow depth of field, professional product photography, ultra detailed, 4K",
  AgentIntegration:
    "Cinematic 16:9 thumbnail, AI agent connecting multiple business tools, glowing network of connected app icons floating in space, dramatic purple and blue neon lighting, dark studio background with subtle light rays, shallow depth of field, professional tech product photography, ultra detailed, 4K",
};

function getDefaultPrompt(videoId: string, videoTitle: string): string {
  if (builtinPrompts[videoId]) return builtinPrompts[videoId];
  return `Cinematic 16:9 thumbnail, single bold subject centered, dramatic studio lighting with rim light, shallow depth of field, clean dark gradient background, vibrant blue and purple accent colors, professional product photography style, ultra detailed, 4K quality. Subject: ${videoTitle}`;
}

export function ThumbnailGenerator({
  videoId,
  videoTitle,
  videoDescription,
  scenes,
  isBuiltin,
  onGenerated,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [prompt, setPrompt] = useState(
    getDefaultPrompt(videoId, videoTitle)
  );
  const [hookText, setHookText] = useState("");
  const [isPending, startTransition] = useTransition();
  const [isGeneratingHook, setIsGeneratingHook] = useState(false);

  const handleGenerateHook = async () => {
    setIsGeneratingHook(true);
    const sceneDescriptions = scenes.map(
      (s) => `${s.name}: ${s.description}`
    );
    const result = await generateHookText(
      videoTitle,
      videoDescription,
      sceneDescriptions
    );
    if (result.status === "success") {
      setHookText(result.hookText);
      toast.success("Hook text generated!");
    } else {
      toast.error(result.message);
    }
    setIsGeneratingHook(false);
  };

  const handleGenerate = () => {
    startTransition(async () => {
      const result = await generateThumbnail(videoId, prompt, isBuiltin, hookText || undefined);
      if (result.status === "success") {
        toast.success("Thumbnail generated!");
        onGenerated(result.path);
      } else {
        toast.error(result.message);
      }
    });
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="mt-2 text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
      >
        Generate AI Thumbnail
      </button>
    );
  }

  return (
    <div className="mt-3 space-y-2 rounded-lg border border-zinc-700 bg-zinc-800/50 p-3">
      <div>
        <div className="mb-1 flex items-center justify-between">
          <label className="text-[11px] font-medium text-zinc-400">
            Hook text (overlaid on image)
          </label>
          <button
            onClick={handleGenerateHook}
            disabled={isGeneratingHook}
            className="text-[11px] text-indigo-400 hover:text-indigo-300 disabled:text-zinc-600 transition-colors"
          >
            {isGeneratingHook ? "Generating..." : "Auto-generate"}
          </button>
        </div>
        <input
          value={hookText}
          onChange={(e) => setHookText(e.target.value)}
          className="w-full rounded-md border border-zinc-600 bg-zinc-900 px-3 py-1.5 text-sm text-zinc-200 placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none"
          placeholder="e.g. Never Miss Calls"
          maxLength={30}
        />
      </div>
      <div>
        <label className="mb-1 block text-[11px] font-medium text-zinc-400">
          Image prompt
        </label>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          rows={3}
          className="w-full rounded-md border border-zinc-600 bg-zinc-900 px-3 py-2 text-sm text-zinc-200 placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none resize-none"
          placeholder="Describe the thumbnail background..."
        />
      </div>
      <div className="flex gap-2">
        <button
          onClick={handleGenerate}
          disabled={isPending || !prompt.trim()}
          className="rounded-md bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isPending ? (
            <span className="flex items-center gap-1.5">
              <span className="h-3 w-3 animate-spin rounded-full border-2 border-zinc-400 border-t-white" />
              Generating...
            </span>
          ) : (
            "Generate Thumbnail"
          )}
        </button>
        <button
          onClick={() => setIsOpen(false)}
          className="rounded-md px-3 py-1.5 text-xs text-zinc-400 hover:text-zinc-200 transition-colors"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
