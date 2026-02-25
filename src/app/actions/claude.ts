"use server";

import Anthropic from "@anthropic-ai/sdk";
import fs from "fs";
import path from "path";
import { buildSystemPrompt } from "@/lib/system-prompt";
import { transpileComposition } from "./transpile";
import { loadChat, saveChat } from "./chat-history";
import { createGeneratedVideo, updateGeneratedVideoMeta } from "./videos";
import type { ChatMessage, SceneInfo } from "@/remotion/types";

const GENERATED_DIR = path.join(
  process.cwd(),
  "src",
  "remotion",
  "compositions",
  "generated"
);

// Hooks that are copied into each generated video directory
const HOOKS_DIR = path.join(
  process.cwd(),
  "src",
  "remotion",
  "compositions",
  "bookednow"
);

type VideoMetaFromTool = {
  title?: string;
  description?: string;
  fps: number;
  durationInFrames: number;
  width?: number;
  height?: number;
  scenes: Array<{
    time: string;
    name: string;
    description: string;
    startFrame: number;
  }>;
};

type GenerateResult = {
  assistantMessage: string;
  files: Array<{ name: string; content: string }>;
  bundledJs: string | null;
  videoMeta: VideoMetaFromTool | null;
  error: string | null;
};

const WRITE_VIDEO_FILES_TOOL: Anthropic.Tool = {
  name: "write_video_files",
  description:
    "Write Remotion video composition files. Include constants.ts, Main.tsx (with default export), and Scene*.tsx files.",
  input_schema: {
    type: "object" as const,
    required: ["files", "videoMeta"],
    properties: {
      files: {
        type: "array",
        items: {
          type: "object",
          required: ["filename", "content"],
          properties: {
            filename: {
              type: "string",
              description:
                "File name (e.g. constants.ts, Main.tsx, SceneIntro.tsx)",
            },
            content: {
              type: "string",
              description: "Full TypeScript/TSX file content",
            },
          },
        },
      },
      videoMeta: {
        type: "object",
        required: ["fps", "durationInFrames", "scenes"],
        properties: {
          title: { type: "string" },
          description: { type: "string" },
          fps: { type: "number" },
          durationInFrames: { type: "number" },
          width: { type: "number" },
          height: { type: "number" },
          scenes: {
            type: "array",
            items: {
              type: "object",
              required: ["time", "name", "description", "startFrame"],
              properties: {
                time: { type: "string" },
                name: { type: "string" },
                description: { type: "string" },
                startFrame: { type: "number" },
              },
            },
          },
        },
      },
    },
  },
};

function copyHooks(videoDir: string) {
  const hookFiles = ["useLayout.ts", "useSceneFade.ts"];
  for (const file of hookFiles) {
    const src = path.join(HOOKS_DIR, file);
    const dest = path.join(videoDir, file);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, dest);
    }
  }
}

function writeGeneratedFiles(
  videoId: string,
  files: Array<{ filename: string; content: string }>
) {
  const videoDir = path.join(GENERATED_DIR, videoId);
  if (!fs.existsSync(videoDir)) {
    fs.mkdirSync(videoDir, { recursive: true });
  }

  // Copy shared hooks
  copyHooks(videoDir);

  // Write generated files
  for (const file of files) {
    const filePath = path.join(videoDir, file.filename);
    fs.writeFileSync(filePath, file.content);
  }
}

export async function updateGeneratedRegistry(): Promise<void> {
  const registryPath = path.join(GENERATED_DIR, "registry.ts");

  if (!fs.existsSync(GENERATED_DIR)) {
    fs.mkdirSync(GENERATED_DIR, { recursive: true });
  }

  // Find all generated video directories that have a Main.tsx
  const entries = fs.readdirSync(GENERATED_DIR, { withFileTypes: true });
  const videoDirs = entries.filter(
    (e) =>
      e.isDirectory() &&
      fs.existsSync(path.join(GENERATED_DIR, e.name, "Main.tsx"))
  );

  const imports = videoDirs
    .map(
      (d) =>
        `import { default as Video_${d.name.replace(/-/g, "_")} } from './${d.name}/Main';`
    )
    .join("\n");

  const entries2 = videoDirs
    .map(
      (d) =>
        `  { id: '${d.name}', component: Video_${d.name.replace(/-/g, "_")} },`
    )
    .join("\n");

  const content = `// AUTO-GENERATED - Do not edit manually
import type React from "react";
${imports}

export const generatedCompositions: Array<{
  id: string;
  component: React.FC;
}> = [
${entries2}
];
`;

  fs.writeFileSync(registryPath, content);
}

export async function generateVideoCode(
  videoId: string,
  userMessage: string,
  title: string,
  description: string
): Promise<GenerateResult> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return {
      assistantMessage: "",
      files: [],
      bundledJs: null,
      videoMeta: null,
      error: "ANTHROPIC_API_KEY not set",
    };
  }

  try {
    const anthropic = new Anthropic({ apiKey });
    const systemPrompt = buildSystemPrompt();

    // Load existing chat
    const chatData = await loadChat(videoId);

    // Build messages for API
    const apiMessages: Anthropic.MessageParam[] = chatData.messages.map(
      (m) => ({
        role: m.role,
        content: m.content,
      })
    );

    // If this is a continuation with existing files, include context
    if (chatData.currentFiles.length > 0 && apiMessages.length === 0) {
      // First message after reload — include current files as context
      const fileContext = chatData.currentFiles
        .map((f) => `### ${f.name}\n\`\`\`typescript\n${f.content}\n\`\`\``)
        .join("\n\n");
      apiMessages.push({
        role: "user",
        content: `Here are the current video files:\n\n${fileContext}\n\n${userMessage}`,
      });
    } else {
      apiMessages.push({ role: "user", content: userMessage });
    }

    // Call Claude
    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 16000,
      system: systemPrompt,
      messages: apiMessages,
      tools: [WRITE_VIDEO_FILES_TOOL],
    });

    // Parse response
    let assistantText = "";
    let toolFiles: Array<{ filename: string; content: string }> = [];
    let videoMeta: VideoMetaFromTool | null = null;
    let toolUseId: string | null = null;

    for (const block of response.content) {
      if (block.type === "text") {
        assistantText += block.text;
      } else if (block.type === "tool_use" && block.name === "write_video_files") {
        const input = block.input as {
          files: Array<{ filename: string; content: string }>;
          videoMeta: VideoMetaFromTool;
        };
        toolFiles = input.files;
        videoMeta = input.videoMeta;
        toolUseId = block.id;
      }
    }

    // If Claude used the tool, we need to continue the conversation
    // with a tool_result to get the final assistant message
    if (toolUseId && response.stop_reason === "tool_use") {
      // Write files and transpile
      writeGeneratedFiles(videoId, toolFiles);
      const { js, error: transpileError } = await transpileComposition(videoId);

      // Send tool result back to Claude
      const followUp = await anthropic.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 4000,
        system: systemPrompt,
        messages: [
          ...apiMessages,
          { role: "assistant", content: response.content },
          {
            role: "user",
            content: [
              {
                type: "tool_result",
                tool_use_id: toolUseId,
                content: transpileError
                  ? `Files written but transpilation failed with error:\n${transpileError}\n\nPlease fix the code and try again.`
                  : "Files written and transpiled successfully. The video preview is now rendering.",
              },
            ],
          },
        ],
        tools: [WRITE_VIDEO_FILES_TOOL],
      });

      // Check if Claude fixed the code (used tool again)
      let retryJs = js;
      let retryFiles = toolFiles;
      let retryMeta = videoMeta;
      let followUpText = "";

      for (const block of followUp.content) {
        if (block.type === "text") {
          followUpText += block.text;
        } else if (
          block.type === "tool_use" &&
          block.name === "write_video_files"
        ) {
          // Claude is retrying with fixed code
          const input = block.input as {
            files: Array<{ filename: string; content: string }>;
            videoMeta: VideoMetaFromTool;
          };
          retryFiles = input.files;
          retryMeta = input.videoMeta;
          writeGeneratedFiles(videoId, retryFiles);
          const retry = await transpileComposition(videoId);
          retryJs = retry.js;
        }
      }

      assistantText = followUpText || assistantText;
      toolFiles = retryFiles;
      videoMeta = retryMeta;

      // Update video metadata in store
      if (videoMeta) {
        const meta = {
          title: videoMeta.title || title,
          description: videoMeta.description || description,
          fps: videoMeta.fps,
          durationInFrames: videoMeta.durationInFrames,
          width: videoMeta.width || 1920,
          height: videoMeta.height || 1080,
          scenes: videoMeta.scenes as SceneInfo[],
        };

        // Create or update
        if (chatData.messages.length === 0) {
          await createGeneratedVideo(videoId, meta.title, meta.description, meta);
        } else {
          await updateGeneratedVideoMeta(videoId, meta);
        }
      }

      // Update generated registry for Remotion CLI
      await updateGeneratedRegistry();

      // Save chat
      const newMessages: ChatMessage[] = [
        ...chatData.messages,
        {
          role: "user",
          content: userMessage,
          timestamp: new Date().toISOString(),
        },
        {
          role: "assistant",
          content: assistantText,
          timestamp: new Date().toISOString(),
          files: retryFiles.map((f) => ({
            name: f.filename,
            content: f.content,
          })),
        },
      ];

      await saveChat(videoId, {
        videoId,
        messages: newMessages,
        currentFiles: retryFiles.map((f) => ({
          name: f.filename,
          content: f.content,
        })),
        videoMeta: videoMeta
          ? {
              title: videoMeta.title || title,
              description: videoMeta.description || description,
              fps: videoMeta.fps,
              durationInFrames: videoMeta.durationInFrames,
              width: videoMeta.width || 1920,
              height: videoMeta.height || 1080,
              scenes: videoMeta.scenes as SceneInfo[],
            }
          : chatData.videoMeta,
      });

      return {
        assistantMessage: assistantText,
        files: retryFiles.map((f) => ({
          name: f.filename,
          content: f.content,
        })),
        bundledJs: retryJs,
        videoMeta,
        error: retryJs ? null : "Transpilation failed after retry",
      };
    }

    // No tool use — just a text response (e.g. asking clarifying questions)
    const newMessages: ChatMessage[] = [
      ...chatData.messages,
      {
        role: "user",
        content: userMessage,
        timestamp: new Date().toISOString(),
      },
      {
        role: "assistant",
        content: assistantText,
        timestamp: new Date().toISOString(),
      },
    ];

    await saveChat(videoId, {
      ...chatData,
      messages: newMessages,
    });

    return {
      assistantMessage: assistantText,
      files: [],
      bundledJs: null,
      videoMeta: null,
      error: null,
    };
  } catch (error) {
    return {
      assistantMessage: "",
      files: [],
      bundledJs: null,
      videoMeta: null,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}
