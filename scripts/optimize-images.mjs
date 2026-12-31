#!/usr/bin/env node
/**
 * Optimise work images for the site.
 *
 *   node scripts/optimize-images.mjs <source-dir>
 *
 * <source-dir> holds originals as <slug>/<name>.(png|jpg|jpeg|webp), e.g. nile-ui/cover.png.
 * For each file this writes AVIF + WebP at up to three widths to public/work/<slug>/<name>-<w>.<ext>
 * and records the intrinsic size in content/work-images.json, which MediaStage reads.
 * Reference an image from content/site.ts with `image: "<slug>/<name>"`.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const WIDTHS = [640, 1280, 1920];
const src = process.argv[2];
if (!src) {
  console.error("usage: node scripts/optimize-images.mjs <source-dir>");
  process.exit(1);
}
const root = path.resolve(import.meta.dirname, "..");
const outRoot = path.join(root, "public/work");
const manifestPath = path.join(root, "content/work-images.json");
const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, "utf8")) : {};

for (const slug of fs.readdirSync(src).sort()) {
  const dir = path.join(src, slug);
  if (!fs.statSync(dir).isDirectory()) continue;
  for (const file of fs.readdirSync(dir).sort()) {
    if (!/\.(png|jpe?g|webp)$/i.test(file)) continue;
    const name = file.replace(/\.[^.]+$/, "");
    const input = path.join(dir, file);
    const { width, height } = await sharp(input).metadata();
    const widths = WIDTHS.filter((w) => w < width).concat(width > WIDTHS.at(-1) ? [] : [width]);
    const sizes = [...new Set(widths.length ? widths : [width])].filter((w) => w <= WIDTHS.at(-1));
    fs.mkdirSync(path.join(outRoot, slug), { recursive: true });
    for (const w of sizes) {
      const base = path.join(outRoot, slug, `${name}-${w}`);
      const img = sharp(input).resize({ width: w, withoutEnlargement: true });
      await img.clone().avif({ quality: 55, effort: 6 }).toFile(`${base}.avif`);
      await img.clone().webp({ quality: 78, effort: 6 }).toFile(`${base}.webp`);
    }
    manifest[`${slug}/${name}`] = { w: width, h: height, widths: sizes };
    console.log(`${slug}/${name}  ${width}×${height}  → ${sizes.join(", ")}`);
  }
}
fs.writeFileSync(manifestPath, JSON.stringify(Object.fromEntries(Object.entries(manifest).sort()), null, 2) + "\n");
