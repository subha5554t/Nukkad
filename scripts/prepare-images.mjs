import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const zipRoot =
  "C:/Users/VICTUS/AppData/Local/Temp/opencode/nukkad_zip/stitch_nukkad_indian_e_commerce_homepage";
const homeDir = path.join(zipRoot, "nukkad_homepage_1440px");
const outDir = path.resolve("public/images");

const names = {
  1: "smartphone-5g",
  2: "sneakers-running",
  3: "banner-mobiles",
  4: "banner-beauty",
  5: "dept-mobiles",
  6: "dept-laptops",
  7: "dept-fashion",
  8: "dept-footwear",
  9: "dept-home",
  10: "dept-beauty",
  11: "dept-grocery",
  12: "dept-sports",
  13: "headphones-main",
  14: "headphones-alt",
  15: "smartphone-alt",
  16: "laptop-main",
  17: "dinner-set",
  18: "yoga-mat",
  19: "kettle",
  20: "smartwatch",
  21: "kadhai",
  22: "banner-5g",
  23: "earbuds",
  24: "powerbank",
  25: "tablet",
  26: "speaker",
  27: "banner-fashion",
  28: "shirt-main",
  29: "watch",
  30: "kurta",
  31: "backpack",
  32: "sunglasses",
  33: "jeans",
  34: "banner-kitchen",
  35: "basmati-rice",
  36: "glass-jars",
  37: "assam-tea",
  38: "mixer-grinder",
  39: "banner-beauty",
  40: "vitamin-c-serum",
  41: "sunscreen",
  42: "face-cleanser",
  43: "night-cream",
  44: "trimmer",
  45: "almonds",
  46: "mustard-oil",
  47: "banner-tech",
  48: "banner-dining",
};

await fs.mkdir(outDir, { recursive: true });

async function optimize(inputBuffer, outName, maxWidth = 1024) {
  const outPath = path.join(outDir, `${outName}.webp`);
  const meta = await sharp(inputBuffer).metadata();
  const pipeline = sharp(inputBuffer).resize({
    width: Math.min(meta.width ?? maxWidth, maxWidth),
    withoutEnlargement: true,
  });
  await pipeline.webp({ quality: 82, effort: 4 }).toFile(outPath);
  return { outName, width: meta.width, height: meta.height, bytes: (await fs.stat(outPath)).size };
}

const results = [];
for (let i = 1; i <= 48; i += 1) {
  const buffer = await fs.readFile(path.join(homeDir, "images", `image_${i}.png`));
  results.push(await optimize(buffer, names[i]));
}

// The hero product cluster in the Stitch export uses an inline base64 PNG.
const homeHtml = await fs.readFile(path.join(homeDir, "code.html"), "utf8");
const dataUri = homeHtml.match(/src="data:image\/png;base64,([^"]+)"/);
if (dataUri) {
  const heroBuffer = Buffer.from(dataUri[1], "base64");
  results.push(await optimize(heroBuffer, "hero-headphones"));
}

const totalKb = Math.round(results.reduce((sum, r) => sum + r.bytes, 0) / 1024);
console.log(`Optimized ${results.length} images (${totalKb} KB total)`);
for (const r of results) console.log(`${r.outName}.webp  ${r.width}x${r.height}  ${Math.round(r.bytes / 1024)} KB`);
