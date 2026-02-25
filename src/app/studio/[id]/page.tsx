"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { ChatPanel } from "@/components/studio/ChatPanel";
import { PreviewPanel } from "@/components/studio/PreviewPanel";
import { useGeneratedComponent } from "@/hooks/useGeneratedComponent";
import { generateVideoCode } from "@/app/actions/claude";
import { loadChat } from "@/app/actions/chat-history";
import { transpileComposition } from "@/app/actions/transpile";
import type { ChatMessage, SceneInfo } from "@/remotion/types";
import Link from "next/link";

type VideoMeta = {
  title: string;
  description: string;
  fps: number;
  durationInFrames: number;
  width: number;
  height: number;
  scenes: SceneInfo[];
};

export default function StudioPage() {
  const params = useParams();
  const router = useRouter();
  const paramId = params.id as string;

  const [videoId, setVideoId] = useState<string>(
    paramId === "new" ? `gen-${Date.now()}` : paramId
  );
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [showSetup, setShowSetup] = useState(paramId === "new");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [bundledJs, setBundledJs] = useState<string | null>(null);
  const [videoMeta, setVideoMeta] = useState<VideoMeta | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationCount, setGenerationCount] = useState(0);

  const { component, error: evalError } = useGeneratedComponent(bundledJs);

  // Load existing chat on mount (for editing)
  useEffect(() => {
    if (paramId !== "new") {
      loadChat(paramId).then(async (data) => {
        setMessages(data.messages);
        if (data.videoMeta) {
          setVideoMeta(data.videoMeta);
          setTitle(data.videoMeta.title);
          setDescription(data.videoMeta.description);
          setShowSetup(false);
          // Re-transpile existing code
          const result = await transpileComposition(paramId);
          if (result.js) {
            setBundledJs(result.js);
            setGenerationCount((c) => c + 1);
          }
        }
      });
    }
  }, [paramId]);

  const handleSend = useCallback(
    async (userMessage: string) => {
      if (isGenerating) return;

      // For new video, if title/description not set, extract from first message
      const effectiveTitle = title || "Untitled Video";
      const effectiveDesc = description || userMessage.slice(0, 200);

      if (!title) setTitle(effectiveTitle);
      if (!description) setDescription(effectiveDesc);

      setIsGenerating(true);

      // Optimistically add user message
      const userMsg: ChatMessage = {
        role: "user",
        content: userMessage,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, userMsg]);

      try {
        const result = await generateVideoCode(
          videoId,
          userMessage,
          effectiveTitle,
          effectiveDesc
        );

        if (result.error && !result.bundledJs) {
          toast.error(result.error);
          setMessages((prev) => [
            ...prev,
            {
              role: "assistant",
              content:
                result.assistantMessage || `Error: ${result.error}`,
              timestamp: new Date().toISOString(),
            },
          ]);
        } else {
          // Update messages from server (replace optimistic ones)
          const chatData = await loadChat(videoId);
          setMessages(chatData.messages);

          if (result.bundledJs) {
            setBundledJs(result.bundledJs);
            setGenerationCount((c) => c + 1);
          }

          if (result.videoMeta) {
            setVideoMeta({
              title: result.videoMeta.title || effectiveTitle,
              description:
                result.videoMeta.description || effectiveDesc,
              fps: result.videoMeta.fps,
              durationInFrames: result.videoMeta.durationInFrames,
              width: result.videoMeta.width || 1920,
              height: result.videoMeta.height || 1080,
              scenes: result.videoMeta.scenes as SceneInfo[],
            });
          }

          // Update URL if this was a new video
          if (paramId === "new") {
            router.replace(`/studio/${videoId}`);
          }
        }
      } catch (err) {
        toast.error(
          err instanceof Error ? err.message : "Failed to generate"
        );
      } finally {
        setIsGenerating(false);
      }
    },
    [videoId, title, description, isGenerating, paramId, router]
  );

  const handleSendError = useCallback(
    (error: string) => {
      handleSend(
        `The generated code has a runtime error:\n\`\`\`\n${error}\n\`\`\`\nPlease fix the code.`
      );
    },
    [handleSend]
  );

  // Setup form for new videos
  if (showSetup) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950 text-white">
        <div className="w-full max-w-lg p-6">
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-1 text-sm text-zinc-400 hover:text-zinc-200"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back
          </Link>
          <h1 className="mb-2 text-2xl font-bold">Create Video with AI</h1>
          <p className="mb-6 text-zinc-400 text-sm">
            Give your video a title and description, then chat with Claude to
            build it.
          </p>
          <div className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-300">
                Title
              </label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-200 placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none"
                placeholder="e.g. Fitness App Explainer"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-300">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                className="w-full resize-none rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-200 placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none"
                placeholder="Brief description of what the video should cover..."
              />
            </div>
            <button
              onClick={() => setShowSetup(false)}
              disabled={!title.trim()}
              className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Start Building
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-zinc-950 text-white">
      {/* Left: Chat */}
      <div className="flex w-1/2 flex-col border-r border-zinc-800">
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-zinc-800 px-4 py-3">
          <Link
            href="/"
            className="text-zinc-400 hover:text-zinc-200"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </Link>
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-sm font-semibold">
              {title || "Untitled Video"}
            </h1>
            <p className="truncate text-xs text-zinc-500">
              {description || "AI Video Studio"}
            </p>
          </div>
        </div>

        <ChatPanel
          messages={messages}
          isGenerating={isGenerating}
          onSend={handleSend}
        />
      </div>

      {/* Right: Preview */}
      <div className="flex w-1/2 flex-col p-4 overflow-y-auto">
        <PreviewPanel
          component={component}
          evalError={evalError}
          videoMeta={videoMeta}
          generationCount={generationCount}
          onSendError={handleSendError}
        />
      </div>
    </div>
  );
}
