import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outputDir = path.join(__dirname, "..", "public", "assets", "audio");

// Load env vars
const envPath = path.join(__dirname, "..", ".env.local");
const envContent = fs.readFileSync(envPath, "utf-8");
const env = {};
for (const line of envContent.split("\n")) {
  const match = line.match(/^([A-Z_]+)=(.+)$/);
  if (match) env[match[1]] = match[2].trim();
}

const API_KEY = env.ELEVENLABS_API_KEY;

const SEGMENTS = [
  {
    name: "music-a",
    text: "soft ambient corporate background music with gentle synthesizer pads, calm and professional, inspiring technology feel",
    duration: 30,
  },
  {
    name: "music-b",
    text: "uplifting ambient background music, soft warm synthesizer pads building gradually, optimistic and modern corporate feel",
    duration: 30,
  },
  {
    name: "music-c",
    text: "gentle ambient corporate outro music, soft piano with warm synthesizer pads fading out, professional and calming",
    duration: 15,
  },
];

async function generateSegment(segment) {
  console.log(`Generating: ${segment.name} (${segment.duration}s)...`);

  const response = await fetch("https://api.elevenlabs.io/v1/sound-generation", {
    method: "POST",
    headers: {
      "xi-api-key": API_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      text: segment.text,
      duration_seconds: segment.duration,
      prompt_influence: 0.4,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`API error for ${segment.name} (${response.status}): ${errorText}`);
  }

  const buffer = Buffer.from(await response.arrayBuffer());
  const outputPath = path.join(outputDir, `${segment.name}.mp3`);
  fs.writeFileSync(outputPath, buffer);
  console.log(`  Saved: ${outputPath} (${(buffer.length / 1024).toFixed(1)}KB)`);
}

async function main() {
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  console.log("Generating background music segments...\n");

  for (const segment of SEGMENTS) {
    await generateSegment(segment);
  }

  console.log("\nAll music segments generated!");
}

main().catch((err) => {
  console.error("Failed:", err.message);
  process.exit(1);
});
