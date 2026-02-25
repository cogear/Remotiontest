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

if (!API_KEY || API_KEY === "your-api-key-here") {
  console.error("ERROR: Set ELEVENLABS_API_KEY in .env.local");
  process.exit(1);
}
if (!VOICE_ID || VOICE_ID === "your-voice-id-here") {
  console.error("ERROR: Set ELEVENLABS_VOICE_ID in .env.local");
  process.exit(1);
}

// Full voiceover as a single script with natural pauses between sections.
// ElevenLabs respects "..." and paragraph breaks for pacing.
const FULL_SCRIPT = `BookedNow. AI-powered voice booking for service businesses.

...

Every missed call is lost revenue. Service businesses lose over two thousand dollars a month from unanswered calls. That's fifteen to twenty missed opportunities every single week.

...

BookedNow changes everything. Our AI voice assistant answers every call, twenty-four seven. It books appointments and manages your schedule, so you never miss another customer.

...

Watch how it works. A customer calls to book a haircut. Our AI checks real-time availability, offers open time slots, confirms the booking, and sends an SMS confirmation. All in under a minute, with zero human involvement.

...

One platform with everything you need to grow. AI voice assistant, smart scheduling, analytics dashboard, staff and resource management, SMS reminders that reduce no-shows by eighty percent, and automated review follow-ups.

...

Getting started is simple. Sign up, configure your services and hours, go live with your AI phone number, and watch your bookings grow. Setup takes just five minutes.

...

Simple, transparent pricing starting at just eighty-nine dollars a month. Every plan includes a fourteen-day free trial. No credit card required.

...

Ready to never miss another call? Start your free trial today at bookednow dot ai.`;

async function main() {
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  console.log(`Using voice ID: ${VOICE_ID}`);
  console.log("Generating full voiceover track...\n");

  const response = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`,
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

  const buffer = Buffer.from(await response.arrayBuffer());
  const outputPath = path.join(outputDir, "voiceover.mp3");
  fs.writeFileSync(outputPath, buffer);
  console.log(`Saved: ${outputPath} (${(buffer.length / 1024).toFixed(1)}KB)`);
  console.log("\nDone! Single voiceover track generated.");
}

main().catch((err) => {
  console.error("Failed:", err.message);
  process.exit(1);
});
