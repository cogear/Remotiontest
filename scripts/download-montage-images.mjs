import fs from "fs";
import https from "https";
import path from "path";

const OUT_DIR = path.join(process.cwd(), "public/assets/montage");
fs.mkdirSync(OUT_DIR, { recursive: true });

const IMAGES = [
  // Categories (9)
  { name: "cat-home-services", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/categories/25b3e0ea-1219-4d74-a280-620045fb87cb.png" },
  { name: "cat-personal-care", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/categories/cd4bdc6e-139a-40f1-a9aa-d6e02e5df4dc.png" },
  { name: "cat-health-wellness", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/categories/80500ea2-c8c3-4ec7-b585-9e9de87f7fca.png" },
  { name: "cat-automotive", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/categories/0c9fd426-e988-4a82-82df-9de75aefca59.png" },
  { name: "cat-professional", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/categories/bf0070cc-e61e-4259-8d5d-f71cc8e76337.png" },
  { name: "cat-pet-services", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/categories/cd16118f-4384-4f3e-9ba4-392a60f5f4b7.png" },
  { name: "cat-fitness", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/categories/e33f4e87-8e01-4c0a-9d66-12e15e8584cf.png" },
  { name: "cat-hospitality", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/categories/faa00aed-b06b-4fa5-a7d5-aa26d22a3160.png" },
  { name: "cat-lessons", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/categories/79b169a6-ec70-4cea-aa26-4200478bb0e7.png" },
  // Home Services (15)
  { name: "biz-plumbers", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/f4ce4ee4-a34d-48c0-9ca8-07c1b0a8b203.png" },
  { name: "biz-hvac", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/71960ef1-11ad-4305-9206-14d99b73bdeb.png" },
  { name: "biz-electricians", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/4654bb8c-9c7b-4fcb-928e-36b0efaee0e4.png" },
  { name: "biz-landscapers", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/f7857d5b-7e31-4fbd-8b14-40b76cb61bff.png" },
  { name: "biz-pest-control", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/b88d74e7-6635-4050-a1fc-47b8f5f634d2.png" },
  { name: "biz-house-cleaning", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/72c30bd0-d967-4720-b644-1bff69b4bc23.png" },
  { name: "biz-handyman", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/90ea7ffb-f2a4-441f-8a9f-fa24890db4f6.png" },
  { name: "biz-appliance-repair", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/0f791ddd-bb59-4eb9-9fef-f03d93685953.png" },
  { name: "biz-roofing", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/dad8b58e-f3be-42cc-9492-89c49cfb3a88.png" },
  { name: "biz-pool-service", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/b6a0da8a-9e36-44d1-835a-5cb63885eecf.png" },
  { name: "biz-carpet-cleaners", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/748d71d8-1af8-425e-a2a7-dd5db0a7aabd.png" },
  { name: "biz-window-washing", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/9addb5ad-1e49-4a9b-a354-36660399194e.png" },
  { name: "biz-garage-door", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/52a1da6c-15b4-4161-8727-999299445ffd.png" },
  { name: "biz-junk-removal", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/ee6c11d4-3642-4c05-bf60-c563faa1f404.png" },
  { name: "biz-tree-service", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/372f159a-cfce-41c2-8721-6b626c850f24.png" },
  // Personal Care & Beauty (7)
  { name: "biz-hair-salons", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/51c63fb1-6376-467a-8bff-f77f06764772.png" },
  { name: "biz-nail-salons", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/782bb5fb-2a3d-4ab3-b544-a93da0351d5e.png" },
  { name: "biz-day-spas", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/41650e66-957f-481a-aea7-5857b58b74bd.png" },
  { name: "biz-medspas", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/45d26685-7346-43e1-a36b-579d90191a08.png" },
  { name: "biz-tattoo", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/bf60522c-f0fc-44bf-93ee-f4a6ea12fb11.png" },
  { name: "biz-tanning", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/f7fb8011-30c3-49c5-a94f-1f7f9587e887.png" },
  { name: "biz-eyelash", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/45129ed4-fd6d-46d8-90d9-027b164c7733.png" },
  // Health & Wellness (7)
  { name: "biz-dental", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/851df890-50fc-4c69-8215-1686c263e570.png" },
  { name: "biz-chiropractors", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/4a80e293-f7f5-4a77-843e-0bbdb8215340.png" },
  { name: "biz-physical-therapy", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/6244db94-0d6a-4c1d-9cb2-349c7301b02a.png" },
  { name: "biz-optometrists", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/03080837-6f3b-4826-bf17-6d235f53dd7d.png" },
  { name: "biz-acupuncturists", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/a67b46e7-fa19-41ae-8d81-0be5e5845ce9.png" },
  { name: "biz-mental-health", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/34817631-ec57-45c0-9282-d4cc8bb8bd3f.png" },
  { name: "biz-nutritionists", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/5bc993cb-5d6c-4fca-a656-29b64eca01b4.png" },
  // Automotive (5)
  { name: "biz-auto-repair", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/bdca1dcd-cc10-4635-b842-a9f319dedb23.png" },
  { name: "biz-tire-shops", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/3d15c04f-70c7-4649-85f9-9251d2c79384.png" },
  { name: "biz-auto-detailing", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/9f693736-91d0-4a85-a1dd-7c39af82f93c.png" },
  { name: "biz-oil-change", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/289fac36-8e52-41e8-b600-2c9f49436bed.png" },
  { name: "biz-smog-check", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/a4adb8c4-c4e8-4ed8-8fae-f52c8fbbde8a.png" },
  // Professional Services (7)
  { name: "biz-law-firms", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/4f65a9cd-b5a8-4b28-ae61-630955157bbe.png" },
  { name: "biz-accounting", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/73f5e816-cda6-4528-9da2-fd51a78a1dd9.png" },
  { name: "biz-financial-advisors", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/64b55558-fa44-4359-83f4-687871e653f0.png" },
  { name: "biz-real-estate", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/30023e1d-2c36-44f5-9a89-cf3e8235490f.png" },
  { name: "biz-insurance", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/79051802-05f5-40bd-8b32-3cf787774950.png" },
  { name: "biz-consultants", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/16ef72c3-e574-47bc-8372-9717c3062954.png" },
  { name: "biz-home-inspectors", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/b3d3afa9-ec3a-41e4-94b1-7ddec6eecc58.png" },
  // Pet Services (4)
  { name: "biz-veterinarian", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/da25a3a8-a9d3-4102-84ed-d7ce3525d7ef.png" },
  { name: "biz-pet-groomers", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/fd64bf17-68d9-4d74-aab3-3cedb00effd0.png" },
  { name: "biz-doggy-daycare", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/a77aa578-5ecb-40b0-b474-581833de3046.png" },
  { name: "biz-dog-trainers", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/ec96f450-1440-4294-acb4-c6aef93bbc1a.png" },
  // Fitness & Recreation (5)
  { name: "biz-personal-trainers", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/da5949a2-4a56-47a0-bdcf-1e50cdfc84a7.png" },
  { name: "biz-yoga-pilates", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/26dbb090-49e8-4c5e-a6c1-6ee429d4657f.png" },
  { name: "biz-gyms", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/e3176234-0e2b-4dc4-832b-ae8c7a3ce58f.png" },
  { name: "biz-tennis-pickleball", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/f89d3c54-69c4-4908-8b3c-87a959226d68.png" },
  { name: "biz-martial-arts", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/a77bf14b-f2ed-442d-9470-b7a18097ca34.png" },
  // Hospitality & Entertainment (5)
  { name: "biz-restaurants", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/ebf3005d-ad2c-464d-a584-54d8eaa07a5c.png" },
  { name: "biz-boutique-hotels", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/a73048a4-4a02-4244-8cb1-e215f3267123.png" },
  { name: "biz-event-venues", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/d2ad8976-a7a1-4554-850a-be11a78ee7de.png" },
  { name: "biz-tour-operators", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/bd6d81bf-ac53-4d12-bed7-46e365179609.png" },
  { name: "biz-escape-rooms", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/b62115f8-8bda-42db-8ce2-29767cc7445d.png" },
  // Lessons & Education (4)
  { name: "biz-music-teachers", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/7a74a2c3-7ce0-45eb-b55b-5422f43f8edd.png" },
  { name: "biz-tutors", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/dbdf006d-964e-48b9-8029-4a243d9e1d1d.png" },
  { name: "biz-driving-schools", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/1f612957-f77f-4890-a6b7-329e597a38cd.png" },
  { name: "biz-dance-studios", url: "https://bookednow.s3.us-east-1.amazonaws.com/images/business-types/c39ffee2-b387-404c-b23c-cc8fdec4161f.png" },
];

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        file.close();
        fs.unlinkSync(dest);
        return download(res.headers.location, dest).then(resolve).catch(reject);
      }
      res.pipe(file);
      file.on("finish", () => { file.close(); resolve(); });
    }).on("error", (err) => { fs.unlinkSync(dest); reject(err); });
  });
}

console.log(`Downloading ${IMAGES.length} images...`);
let done = 0;
const BATCH = 8;
for (let i = 0; i < IMAGES.length; i += BATCH) {
  const batch = IMAGES.slice(i, i + BATCH);
  await Promise.all(batch.map(async (img) => {
    const dest = path.join(OUT_DIR, `${img.name}.png`);
    if (fs.existsSync(dest)) { done++; return; }
    await download(img.url, dest);
    done++;
    process.stdout.write(`\r  ${done}/${IMAGES.length}`);
  }));
}
console.log(`\nDone! ${done} images in ${OUT_DIR}`);
