"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { createVideo } from "@/app/actions/videos";

type Props = {
  onCreated: () => void;
};

export function CreateVideoForm({ onCreated }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    startTransition(async () => {
      await createVideo(title.trim(), description.trim());
      toast.success(`"${title.trim()}" created!`);
      setTitle("");
      setDescription("");
      setIsOpen(false);
      onCreated();
    });
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="flex h-full min-h-[200px] items-center justify-center rounded-xl border-2 border-dashed border-zinc-700 bg-zinc-900/50 text-zinc-500 transition-all hover:border-zinc-500 hover:text-zinc-300"
      >
        <div className="text-center">
          <div className="text-4xl mb-2">+</div>
          <div className="text-sm font-medium">Create New Video</div>
        </div>
      </button>
    );
  }

  return (
    <div className="rounded-xl border border-zinc-700 bg-zinc-900 p-4">
      <h3 className="mb-3 font-semibold text-zinc-100">New Video</h3>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Video title"
          autoFocus
          className="w-full rounded-md border border-zinc-600 bg-zinc-800 px-3 py-2 text-sm text-zinc-200 placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none"
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Brief description..."
          rows={2}
          className="w-full rounded-md border border-zinc-600 bg-zinc-800 px-3 py-2 text-sm text-zinc-200 placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none resize-none"
        />
        <div className="flex gap-2">
          <button
            type="submit"
            disabled={isPending || !title.trim()}
            className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isPending ? "Creating..." : "Create"}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsOpen(false);
              setTitle("");
              setDescription("");
            }}
            className="rounded-md px-4 py-2 text-sm text-zinc-400 hover:text-zinc-200 transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
      <p className="mt-3 text-xs text-zinc-500">
        Creates a 30fps, 30-second scaffold video. Edit scenes later.
      </p>
    </div>
  );
}
