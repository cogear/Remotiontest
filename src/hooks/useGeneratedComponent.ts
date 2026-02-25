"use client";

import { useMemo } from "react";
import * as React from "react";
import * as jsxRuntime from "react/jsx-runtime";
import * as remotion from "remotion";

const deps: Record<string, unknown> = {
  react: React,
  "react/jsx-runtime": jsxRuntime,
  remotion,
};

function fakeRequire(id: string): unknown {
  if (deps[id]) return deps[id];
  throw new Error(`Unknown module: ${id}`);
}

export function useGeneratedComponent(bundledJs: string | null): {
  component: React.FC | null;
  error: string | null;
} {
  return useMemo(() => {
    if (!bundledJs) return { component: null, error: null };
    try {
      const module = { exports: {} as Record<string, unknown> };
      const fn = new Function(
        "__require",
        "module",
        "exports",
        bundledJs
      );
      fn(fakeRequire, module, module.exports);
      const comp =
        (module.exports.default as React.FC) ??
        (module.exports.Main as React.FC);
      if (!comp) {
        return { component: null, error: "No default or Main export found" };
      }
      return { component: comp, error: null };
    } catch (e) {
      return {
        component: null,
        error: e instanceof Error ? e.message : "Component eval failed",
      };
    }
  }, [bundledJs]);
}
