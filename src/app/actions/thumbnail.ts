"use server";

import fs from "fs";
import path from "path";
import sharp from "sharp";
import { updateVideoThumbnail, setBuiltinThumbnail } from "./videos";

type ThumbnailResult =
  | { status: "success"; path: string }
  | { status: "error"; message: string };

function escapeXml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildTextOverlay(hookText: string, width: number, height: number): Buffer {
  const escaped = escapeXml(hookText.toUpperCase());
  const fontSize = Math.round(width * 0.065);
  const strokeWidth = Math.round(fontSize * 0.08);
  const y = Math.round(height * 0.82);

  const svg = `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
        <feDropShadow dx="0" dy="4" stdDeviation="8" flood-color="rgba(0,0,0,0.7)"/>
      </filter>
    </defs>
    <text
      x="50%" y="${y}"
      text-anchor="middle"
      font-family="Arial Black, Impact, sans-serif"
      font-size="${fontSize}"
      font-weight="900"
      fill="white"
      stroke="black"
      stroke-width="${strokeWidth}"
      paint-order="stroke"
      filter="url(#shadow)"
      letter-spacing="2"
    >${escaped}</text>
  </svg>`;

  return Buffer.from(svg);
}

type HookResult =
  | { status: "success"; hookText: string }
  | { status: "error"; message: string };

export async function generateHookText(
  videoTitle: string,
  videoDescription: string,
  sceneDescriptions: string[]
): Promise<HookResult> {
  const apiKey = process.env.WAVESPEED_API_KEY;
  if (!apiKey) {
    return { status: "error", message: "WAVESPEED_API_KEY not set" };
  }

  const sceneSummary = sceneDescriptions.join(", ");

  try {
    const res = await fetch(
      "https://api.wavespeed.ai/api/v3/wavespeed-ai/any-llm",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: `You are a YouTube thumbnail copywriter. Given a video's details, generate ONE short hook text (1-4 words max) for the thumbnail. The hook must be punchy, create curiosity or urgency, and make people want to click. Return ONLY the hook text, nothing else.

Video title: ${videoTitle}
Video description: ${videoDescription}
Scenes: ${sceneSummary}`,
          model: "google/gemini-2.5-flash",
          max_tokens: 20,
          temperature: 0.8,
          enable_sync_mode: true,
        }),
      }
    );

    if (!res.ok) {
      const errText = await res.text();
      return { status: "error", message: `LLM API failed: ${errText}` };
    }

    const data = await res.json();
    const outputs = data.data?.outputs;
    const text = Array.isArray(outputs) ? outputs[0] : outputs;

    if (!text || typeof text !== "string") {
      return { status: "error", message: "No text returned from LLM" };
    }

    // Clean up: remove quotes, trim, take first line only
    const cleaned = text.replace(/^["']|["']$/g, "").split("\n")[0].trim();
    return { status: "success", hookText: cleaned };
  } catch (error) {
    return {
      status: "error",
      message: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

export async function generateThumbnail(
  videoId: string,
  prompt: string,
  isBuiltin: boolean,
  hookText?: string
): Promise<ThumbnailResult> {
  const apiKey = process.env.WAVESPEED_API_KEY;
  if (!apiKey) {
    return {
      status: "error",
      message: "WAVESPEED_API_KEY not set in environment",
    };
  }

  try {
    // Submit generation request
    const submitRes = await fetch(
      "https://api.wavespeed.ai/api/v3/wavespeed-ai/flux-dev",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt,
          size: "1408x768",
          num_inference_steps: 28,
          guidance_scale: 3.5,
          enable_sync_mode: true,
        }),
      }
    );

    if (!submitRes.ok) {
      const errText = await submitRes.text();
      return { status: "error", message: `API submit failed: ${errText}` };
    }

    const submitData = await submitRes.json();
    console.log(`[thumbnail] Submit response:`, JSON.stringify(submitData).slice(0, 500));

    // With enable_sync_mode, result should be available immediately
    let imageUrl: string | null = null;
    const syncOutputs = submitData.data?.outputs;
    if (syncOutputs) {
      imageUrl = Array.isArray(syncOutputs) ? syncOutputs[0] : syncOutputs;
      console.log(`[thumbnail] Got sync result: ${imageUrl}`);
    }

    // Fall back to polling if sync mode didn't return outputs
    if (!imageUrl) {
      const taskId = submitData.data?.id;
      if (!taskId) {
        return { status: "error", message: "No task ID or outputs returned from API" };
      }

      console.log(`[thumbnail] Falling back to polling task ${taskId}...`);
      for (let i = 0; i < 30; i++) {
        await new Promise((r) => setTimeout(r, 2000));

        const pollRes = await fetch(
          `https://api.wavespeed.ai/api/v3/predictions/${taskId}`,
          {
            headers: { Authorization: `Bearer ${apiKey}` },
          }
        );

        if (!pollRes.ok) {
          console.log(`[thumbnail] Poll ${i} failed: ${pollRes.status}`);
          continue;
        }

        const pollData = await pollRes.json();
        const status = pollData.data?.status;
        console.log(`[thumbnail] Poll ${i}: status=${status}`);

        if (status === "completed") {
          const outputs = pollData.data?.outputs;
          console.log(`[thumbnail] Outputs:`, JSON.stringify(outputs).slice(0, 300));
          imageUrl = Array.isArray(outputs) ? outputs[0] : outputs;
          break;
        }
        if (status === "failed") {
          return {
            status: "error",
            message: pollData.data?.error || "Generation failed",
          };
        }
      }
    }

    if (!imageUrl) {
      return { status: "error", message: "Thumbnail generation timed out" };
    }

    // Download and save image
    console.log(`[thumbnail] Downloading image from: ${imageUrl}`);
    const imgRes = await fetch(imageUrl);
    if (!imgRes.ok) {
      return { status: "error", message: `Failed to download generated image: ${imgRes.status}` };
    }

    let imageBuffer: Buffer = Buffer.from(await imgRes.arrayBuffer());
    console.log(`[thumbnail] Downloaded ${imageBuffer.length} bytes`);

    // Composite text hook overlay if provided
    if (hookText && hookText.trim()) {
      const metadata = await sharp(imageBuffer).metadata();
      const w = metadata.width || 1408;
      const h = metadata.height || 768;
      const textSvg = buildTextOverlay(hookText.trim(), w, h);
      imageBuffer = await sharp(imageBuffer)
        .composite([{ input: textSvg, top: 0, left: 0 }])
        .png()
        .toBuffer();
    }

    const thumbnailDir = path.join(
      process.cwd(),
      "public",
      "assets",
      "thumbnails"
    );
    if (!fs.existsSync(thumbnailDir)) {
      fs.mkdirSync(thumbnailDir, { recursive: true });
    }

    const filename = `${videoId}.png`;
    const filePath = path.join(thumbnailDir, filename);
    fs.writeFileSync(filePath, imageBuffer);
    console.log(`[thumbnail] Saved ${imageBuffer.length} bytes to ${filePath}`);

    const publicPath = `/assets/thumbnails/${filename}`;

    // Update the store
    if (isBuiltin) {
      await setBuiltinThumbnail(videoId, publicPath);
    } else {
      await updateVideoThumbnail(videoId, publicPath);
    }

    console.log(`[thumbnail] Updated store for ${videoId}, path: ${publicPath}`);
    return { status: "success", path: publicPath };
  } catch (error) {
    console.error(`[thumbnail] Error:`, error);
    return {
      status: "error",
      message: error instanceof Error ? error.message : "Unknown error",
    };
  }
}
