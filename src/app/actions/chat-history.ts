"use server";

import fs from "fs";
import path from "path";
import type { ChatData } from "@/remotion/types";

const CHATS_DIR = path.join(process.cwd(), "data", "chats");

function ensureDir() {
  if (!fs.existsSync(CHATS_DIR)) {
    fs.mkdirSync(CHATS_DIR, { recursive: true });
  }
}

export async function loadChat(videoId: string): Promise<ChatData> {
  ensureDir();
  const filePath = path.join(CHATS_DIR, `${videoId}.json`);
  if (!fs.existsSync(filePath)) {
    return {
      videoId,
      messages: [],
      currentFiles: [],
      videoMeta: null,
    };
  }
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw) as ChatData;
}

export async function saveChat(
  videoId: string,
  data: ChatData
): Promise<void> {
  ensureDir();
  const filePath = path.join(CHATS_DIR, `${videoId}.json`);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}
