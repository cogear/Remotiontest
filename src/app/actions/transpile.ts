"use server";

import * as esbuild from "esbuild";
import path from "path";

const GENERATED_DIR = path.join(
  process.cwd(),
  "src",
  "remotion",
  "compositions",
  "generated"
);

/** esbuild plugin that externalizes react and remotion imports */
function externalsPlugin(): esbuild.Plugin {
  return {
    name: "externals",
    setup(build) {
      build.onResolve(
        { filter: /^(react|react\/jsx-runtime|react\/jsx-dev-runtime|remotion)$/ },
        (args) => ({
          path: args.path,
          namespace: "externals",
        })
      );

      build.onLoad({ filter: /.*/, namespace: "externals" }, (args) => {
        const mapping: Record<string, string> = {
          react: '__require("react")',
          "react/jsx-runtime": '__require("react/jsx-runtime")',
          "react/jsx-dev-runtime": '__require("react/jsx-runtime")',
          remotion: '__require("remotion")',
        };
        const ref = mapping[args.path] ?? `__require("${args.path}")`;
        return {
          contents: `module.exports = ${ref}`,
          loader: "js",
        };
      });
    },
  };
}

export async function transpileComposition(
  videoId: string
): Promise<{ js: string | null; error: string | null }> {
  const videoDir = path.join(GENERATED_DIR, videoId);
  const entryPoint = path.join(videoDir, "Main.tsx");

  try {
    const result = await esbuild.build({
      entryPoints: [entryPoint],
      bundle: true,
      write: false,
      format: "cjs",
      target: ["es2020"],
      jsx: "automatic",
      loader: { ".tsx": "tsx", ".ts": "ts" },
      plugins: [externalsPlugin()],
    });

    if (result.errors.length > 0) {
      return {
        js: null,
        error: result.errors.map((e) => e.text).join("\n"),
      };
    }

    return { js: result.outputFiles[0].text, error: null };
  } catch (e) {
    return {
      js: null,
      error: e instanceof Error ? e.message : "Transpilation failed",
    };
  }
}
