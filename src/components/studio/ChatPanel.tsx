"use client";

import { useEffect, useRef, useState } from "react";
import type { ChatMessage } from "@/remotion/types";

type Props = {
  messages: ChatMessage[];
  isGenerating: boolean;
  onSend: (message: string) => void;
};

export function ChatPanel({ messages, isGenerating, onSend }: Props) {
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isGenerating]);

  const handleSubmit = () => {
    const trimmed = input.trim();
    if (!trimmed || isGenerating) return;
    onSend(trimmed);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="flex h-full flex-col">
      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && !isGenerating && (
          <div className="flex h-full items-center justify-center text-zinc-500 text-sm">
            Describe the video you want to create
          </div>
        )}

        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] rounded-xl px-4 py-3 text-sm leading-relaxed ${
                msg.role === "user"
                  ? "bg-indigo-600 text-white"
                  : "bg-zinc-800 text-zinc-200"
              }`}
            >
              <div className="whitespace-pre-wrap">{msg.content}</div>
              {msg.files && msg.files.length > 0 && (
                <FilesIndicator files={msg.files} />
              )}
            </div>
          </div>
        ))}

        {isGenerating && (
          <div className="flex justify-start">
            <div className="rounded-xl bg-zinc-800 px-4 py-3 text-sm text-zinc-400">
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-zinc-500 [animation-delay:0ms]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-zinc-500 [animation-delay:150ms]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-zinc-500 [animation-delay:300ms]" />
                </div>
                Generating video code...
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="border-t border-zinc-800 p-4">
        <div className="flex gap-2">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              messages.length === 0
                ? "Describe your video (e.g. 'A 30-second explainer for a fitness app')"
                : "Ask for changes (e.g. 'Make the intro text bigger')"
            }
            rows={2}
            className="flex-1 resize-none rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-200 placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none"
            disabled={isGenerating}
          />
          <button
            onClick={handleSubmit}
            disabled={!input.trim() || isGenerating}
            className="self-end rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Send
          </button>
        </div>
        <p className="mt-1.5 text-[11px] text-zinc-600">
          Enter to send, Shift+Enter for newline
        </p>
      </div>
    </div>
  );
}

function FilesIndicator({
  files,
}: {
  files: Array<{ name: string; content: string }>;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="mt-2 border-t border-zinc-700 pt-2">
      <button
        onClick={() => setExpanded(!expanded)}
        className="text-xs text-indigo-400 hover:text-indigo-300"
      >
        {expanded ? "Hide" : "Show"} {files.length} generated file
        {files.length !== 1 ? "s" : ""}
      </button>
      {expanded && (
        <div className="mt-2 space-y-1">
          {files.map((f) => (
            <div
              key={f.name}
              className="rounded bg-zinc-900 px-2 py-1 text-xs text-zinc-400"
            >
              {f.name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
