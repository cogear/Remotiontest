"use server";

import { exec } from "child_process";
import { promisify } from "util";
import path from "path";
import fs from "fs";

const execAsync = promisify(exec);

export type RenderState = {
  status: "idle" | "rendering" | "done" | "error";
  message?: string;
  outputPath?: string;
};

export async function renderVideo(
  compositionId: string,
  inputProps: Record<string, unknown>
): Promise<RenderState> {
  try {
    const outputDir = path.join(process.cwd(), "public", "videos");
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    const timestamp = Date.now();
    const outputFile = `${compositionId}-${timestamp}.mp4`;
    const outputPath = path.join(outputDir, outputFile);

    const propsJson = JSON.stringify(inputProps);

    const { stderr } = await execAsync(
      `npx remotion render src/remotion/index.ts ${compositionId} ${outputPath} --props='${propsJson.replace(/'/g, "'\\''")}'`,
      {
        cwd: process.cwd(),
        timeout: 600_000,
      }
    );

    if (stderr && stderr.includes("Error")) {
      return { status: "error", message: stderr };
    }

    return {
      status: "done",
      outputPath: `/videos/${outputFile}`,
      message: "Video rendered successfully!",
    };
  } catch (error) {
    return {
      status: "error",
      message: error instanceof Error ? error.message : "Render failed",
    };
  }
}
