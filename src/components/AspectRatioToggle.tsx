"use client";

import type { AspectRatio } from "@/remotion/types";

type Props = {
  value: AspectRatio;
  onChange: (ratio: AspectRatio) => void;
};

export function AspectRatioToggle({ value, onChange }: Props) {
  const options: AspectRatio[] = ["16:9", "9:16"];

  return (
    <div className="inline-flex rounded-lg border border-zinc-700 bg-zinc-900 p-1">
      {options.map((ratio) => (
        <button
          key={ratio}
          onClick={() => onChange(ratio)}
          className={`rounded-md px-4 py-1.5 text-sm font-medium transition-all ${
            value === ratio
              ? "bg-indigo-600 text-white shadow-sm"
              : "text-zinc-400 hover:text-zinc-200"
          }`}
        >
          {ratio}
        </button>
      ))}
    </div>
  );
}
