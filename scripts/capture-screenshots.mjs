import puppeteer from "puppeteer";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outputDir = path.join(__dirname, "..", "public", "assets", "screenshots");

const SCREENSHOTS = [
  { name: "hero", scrollY: 0, width: 1920, height: 1080 },
  { name: "features", scrollY: 850, width: 1920, height: 1080 },
  { name: "howitworks", scrollY: 1900, width: 1920, height: 900 },
  { name: "categories", scrollY: 2400, width: 1920, height: 1080 },
  { name: "pricing", scrollY: 3600, width: 1920, height: 1080 },
  { name: "cta", scrollY: 4200, width: 1920, height: 700 },
];

async function main() {
  console.log("Launching browser...");
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 2 });

  console.log("Navigating to bookednow.ai...");
  await page.goto("https://bookednow.ai", { waitUntil: "networkidle2", timeout: 30000 });

  // Wait for animations to settle
  await new Promise((r) => setTimeout(r, 3000));

  for (const shot of SCREENSHOTS) {
    console.log(`Capturing: ${shot.name}...`);
    await page.evaluate((y) => window.scrollTo(0, y), shot.scrollY);
    await new Promise((r) => setTimeout(r, 1000)); // wait for scroll animations

    const outputPath = path.join(outputDir, `${shot.name}.png`);
    await page.screenshot({
      path: outputPath,
      clip: { x: 0, y: 0, width: shot.width, height: shot.height },
    });
    console.log(`  Saved: ${outputPath}`);
  }

  await browser.close();
  console.log("Done! All screenshots captured.");
}

main().catch(console.error);
