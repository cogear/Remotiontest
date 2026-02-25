import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outputDir = path.join(__dirname, "..", "public", "assets", "audio");

// Load env vars from .env.local
const envPath = path.join(__dirname, "..", ".env.local");
const envContent = fs.readFileSync(envPath, "utf-8");
const env = {};
for (const line of envContent.split("\n")) {
  const match = line.match(/^([A-Z_]+)=(.+)$/);
  if (match) env[match[1]] = match[2].trim();
}

const API_KEY = env.ELEVENLABS_API_KEY;
const VOICE_ID = env.ELEVENLABS_VOICE_ID;

// Tighter, punchier script that fits ~60 seconds
// Each section marked with [SCENE_NAME] for timing extraction
const FULL_SCRIPT = `BookedNow. AI-powered voice booking.

Every missed call is lost revenue. Service businesses lose over two thousand dollars a month from unanswered calls.

BookedNow changes everything. Our AI answers every call twenty-four seven, books appointments, and manages your schedule automatically.

A customer calls to book a haircut. The AI checks availability, offers time slots, confirms the booking, and sends a text. All in under a minute.

One platform with everything you need. Voice AI, smart scheduling, analytics, staff management, and SMS reminders that cut no-shows by eighty percent.

Sign up, configure your services, go live with your AI phone number, and watch bookings grow. Setup takes five minutes.

Transparent pricing from eighty-nine dollars a month. Fourteen-day free trial, no credit card required.

Start your free trial at bookednow dot ai.`;

async function main() {
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  console.log(`Using voice ID: ${VOICE_ID}`);
  console.log("Generating voiceover with timestamps...\n");

  const response = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}/with-timestamps`,
    {
      method: "POST",
      headers: {
        "xi-api-key": API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text: FULL_SCRIPT,
        model_id: "eleven_multilingual_v2",
        voice_settings: {
          stability: 0.6,
          similarity_boost: 0.8,
          style: 0.15,
          use_speaker_boost: true,
        },
      }),
    }
  );

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`ElevenLabs API error (${response.status}): ${errorText}`);
  }

  const data = await response.json();

  // Save the audio
  const audioBuffer = Buffer.from(data.audio_base64, "base64");
  const audioPath = path.join(outputDir, "voiceover.mp3");
  fs.writeFileSync(audioPath, audioBuffer);
  console.log(`Audio saved: ${audioPath} (${(audioBuffer.length / 1024).toFixed(1)}KB)`);

  // Extract alignment data
  const alignment = data.alignment;
  if (alignment) {
    // Find paragraph boundaries by matching key phrases
    const chars = alignment.characters;
    const charStarts = alignment.character_start_times_seconds;
    const charEnds = alignment.character_end_times_seconds;

    // Reconstruct text with timing for each character
    const fullText = chars.join("");

    // Key phrases to find section boundaries
    const sectionMarkers = [
      { name: "intro", phrase: "BookedNow" },
      { name: "problem", phrase: "Every missed call" },
      { name: "solution", phrase: "BookedNow changes" },
      { name: "voiceDemo", phrase: "A customer calls" },
      { name: "features", phrase: "One platform" },
      { name: "howItWorks", phrase: "Sign up" },
      { name: "pricing", phrase: "Transparent pricing" },
      { name: "cta", phrase: "Start your free" },
    ];

    console.log("\n=== SECTION TIMINGS (at 30fps) ===\n");

    const timings = {};
    for (const marker of sectionMarkers) {
      const idx = fullText.indexOf(marker.phrase);
      if (idx >= 0) {
        const startTime = charStarts[idx];
        const startFrame = Math.round(startTime * 30);
        timings[marker.name] = { startTime, startFrame };
        console.log(`${marker.name}: starts at ${startTime.toFixed(2)}s (frame ${startFrame})`);
      }
    }

    // Find total duration
    const lastEnd = charEnds[charEnds.length - 1];
    console.log(`\nTotal voiceover duration: ${lastEnd.toFixed(2)}s (${Math.ceil(lastEnd * 30)} frames)`);
    console.log(`Video should be at least: ${Math.ceil(lastEnd + 2)}s (${Math.ceil((lastEnd + 2) * 30)} frames)`);

    // Save timings as JSON for use in constants
    const timingsPath = path.join(outputDir, "timings.json");
    fs.writeFileSync(timingsPath, JSON.stringify({
      totalDuration: lastEnd,
      totalFrames: Math.ceil(lastEnd * 30),
      sections: timings,
    }, null, 2));
    console.log(`\nTimings saved: ${timingsPath}`);

    // Generate suggested constants.ts scene config
    console.log("\n=== SUGGESTED SCENE CONFIG ===\n");
    const entries = Object.entries(timings);
    for (let i = 0; i < entries.length; i++) {
      const [name, timing] = entries[i];
      const nextStart = i < entries.length - 1
        ? entries[i + 1][1].startFrame
        : Math.ceil((lastEnd + 2) * 30);
      // Start scene a few frames before the audio to give visual elements time to enter
      const sceneStart = Math.max(0, timing.startFrame - 10);
      const duration = nextStart - sceneStart + 10;
      console.log(`  ${name}: { start: ${sceneStart}, duration: ${duration} },`);
    }
  }

  console.log("\nDone!");
}

main().catch((err) => {
  console.error("Failed:", err.message);
  process.exit(1);
});
