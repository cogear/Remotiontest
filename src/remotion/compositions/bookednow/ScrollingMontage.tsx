import { AbsoluteFill, Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { staticFile } from "remotion";
import { BRAND } from "./constants";

const ALL_IMAGES = [
  "biz-hair-salons.png", "biz-plumbers.png", "cat-fitness.png", "biz-restaurants.png",
  "biz-yoga-pilates.png", "biz-dental.png", "cat-home-services.png", "biz-pet-groomers.png",
  "biz-electricians.png", "biz-auto-repair.png", "cat-personal-care.png", "biz-music-teachers.png",
  "biz-hvac.png", "biz-day-spas.png", "cat-hospitality.png", "biz-gyms.png",
  "biz-landscapers.png", "biz-nail-salons.png", "cat-automotive.png", "biz-veterinarian.png",
  "biz-pest-control.png", "biz-medspas.png", "cat-professional.png", "biz-personal-trainers.png",
  "biz-house-cleaning.png", "biz-tattoo.png", "cat-health-wellness.png", "biz-martial-arts.png",
  "biz-handyman.png", "biz-tanning.png", "cat-pet-services.png", "biz-dance-studios.png",
  "biz-appliance-repair.png", "biz-eyelash.png", "cat-lessons.png", "biz-driving-schools.png",
  "biz-roofing.png", "biz-chiropractors.png", "biz-boutique-hotels.png", "biz-tutors.png",
  "biz-pool-service.png", "biz-physical-therapy.png", "biz-event-venues.png", "biz-dog-trainers.png",
  "biz-carpet-cleaners.png", "biz-optometrists.png", "biz-tour-operators.png", "biz-doggy-daycare.png",
  "biz-window-washing.png", "biz-acupuncturists.png", "biz-escape-rooms.png", "biz-tennis-pickleball.png",
  "biz-garage-door.png", "biz-mental-health.png", "biz-law-firms.png", "biz-oil-change.png",
  "biz-junk-removal.png", "biz-nutritionists.png", "biz-accounting.png", "biz-smog-check.png",
  "biz-tree-service.png", "biz-financial-advisors.png", "biz-real-estate.png", "biz-auto-detailing.png",
  "biz-insurance.png", "biz-consultants.png", "biz-home-inspectors.png", "biz-tire-shops.png",
];


const MontageRow: React.FC<{
  images: string[];
  direction: 1 | -1;
  speed: number;
  y: number;
  frame: number;
  totalFrames: number;
  tileW: number;
  tileH: number;
  gap: number;
}> = ({ images, direction, speed, y, frame, totalFrames, tileW, tileH, gap }) => {
  const doubled = [...images, ...images];
  const rowWidth = images.length * (tileW + gap);
  const scroll = interpolate(frame, [0, totalFrames], [0, rowWidth * speed], { extrapolateRight: "clamp" });
  const offset = (scroll * direction) % rowWidth;

  return (
    <div style={{ position: "absolute", top: y, left: -tileW, display: "flex", gap, transform: `translateX(${-offset}px)` }}>
      {doubled.map((img, i) => (
        <div key={`${img}-${i}`} style={{ width: tileW, height: tileH, borderRadius: 16, overflow: "hidden", flexShrink: 0 }}>
          <Img src={staticFile(`assets/montage/${img}`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      ))}
    </div>
  );
};

export const ScrollingMontage: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames, width, height } = useVideoConfig();
  const isPortrait = height > width;
  const opacity = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: "clamp" });

  const tileW = isPortrait ? 180 : 260;
  const tileH = isPortrait ? 125 : 180;
  const gap = isPortrait ? 10 : 14;
  const numRows = isPortrait ? 8 : 5;

  const rowSpacing = tileH + gap;
  const totalHeight = numRows * rowSpacing;
  const startY = (height - totalHeight) / 2;

  // Distribute images across rows
  const perRow = Math.ceil(ALL_IMAGES.length / numRows);
  const rows: string[][] = [];
  for (let i = 0; i < numRows; i++) {
    rows.push(ALL_IMAGES.slice(i * perRow, (i + 1) * perRow));
  }

  return (
    <AbsoluteFill style={{ opacity: opacity * 0.12 }}>
      <div style={{ position: "absolute", inset: -100, transform: `rotate(${isPortrait ? -5 : -8}deg) scale(1.15)`, transformOrigin: "center center" }}>
        {rows.map((images, i) => (
          <MontageRow key={i} images={images} direction={i % 2 === 0 ? 1 : -1} speed={0.6 + i * 0.1} y={startY + i * rowSpacing} frame={frame} totalFrames={durationInFrames} tileW={tileW} tileH={tileH} gap={gap} />
        ))}
      </div>
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at center, transparent 30%, ${BRAND.dark} 90%)` }} />
    </AbsoluteFill>
  );
};
