import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Parse MP3 frame headers to estimate duration
function getMp3Duration(filePath) {
  const buf = fs.readFileSync(filePath);
  const fileSize = buf.length;

  // Check for ID3v2 tag and skip it
  let offset = 0;
  if (buf[0] === 0x49 && buf[1] === 0x44 && buf[2] === 0x33) {
    const tagSize =
      ((buf[6] & 0x7f) << 21) |
      ((buf[7] & 0x7f) << 14) |
      ((buf[8] & 0x7f) << 7) |
      (buf[9] & 0x7f);
    offset = tagSize + 10;
  }

  // MPEG bitrate table for Layer III
  const bitrates = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 0];
  const sampleRates = [44100, 48000, 32000, 0];

  // Find first valid frame
  let totalFrames = 0;
  let totalDuration = 0;
  let samplesPerFrame = 1152; // MPEG1 Layer III

  while (offset < fileSize - 4) {
    if (buf[offset] === 0xff && (buf[offset + 1] & 0xe0) === 0xe0) {
      const bitrateIdx = (buf[offset + 2] >> 4) & 0x0f;
      const srIdx = (buf[offset + 2] >> 2) & 0x03;
      const padding = (buf[offset + 2] >> 1) & 0x01;

      const bitrate = bitrates[bitrateIdx];
      const sampleRate = sampleRates[srIdx];

      if (bitrate > 0 && sampleRate > 0) {
        const frameSize = Math.floor((samplesPerFrame * bitrate * 1000) / (8 * sampleRate)) + padding;
        totalDuration += samplesPerFrame / sampleRate;
        totalFrames++;
        offset += frameSize;
        continue;
      }
    }
    offset++;
  }

  return { duration: totalDuration, frames: totalFrames };
}

const files = process.argv.slice(2);
if (files.length === 0) {
  // Default: check all audio files
  const audioDir = path.join(__dirname, "..", "public", "assets", "audio");
  const audioFiles = fs.readdirSync(audioDir).filter((f) => f.endsWith(".mp3"));
  for (const f of audioFiles) {
    const result = getMp3Duration(path.join(audioDir, f));
    console.log(`${f}: ${result.duration.toFixed(2)}s (${result.frames} MP3 frames)`);
  }
} else {
  for (const f of files) {
    const result = getMp3Duration(f);
    console.log(`${path.basename(f)}: ${result.duration.toFixed(2)}s`);
  }
}
