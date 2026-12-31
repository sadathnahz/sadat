#!/usr/bin/env node
/**
 * Build the favicons from Sadath's profile photo.
 *
 *   node scripts/make-favicons.mjs [source.jpg]
 *
 * Writes app/favicon.ico (16, 32, 48; circle-cropped), app/icon.png (32px circle) and
 * app/apple-icon.png (180px square; iOS rounds the corners itself). Next.js picks these up
 * by file name and adds the <link> tags.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const src = process.argv[2] ?? path.join(root, "public/people/sadath-200.jpg");

const circle = (size) =>
  Buffer.from(`<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}"/></svg>`);
const round = (size) =>
  sharp(src)
    .resize(size, size, { fit: "cover", position: "centre" })
    .composite([{ input: circle(size), blend: "dest-in" }])
    .png()
    .toBuffer();

/** ICO container with embedded PNGs (supported by every current browser). */
function ico(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngs.length, 4);
  let offset = 6 + 16 * pngs.length;
  const entries = pngs.map(({ size, data }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0);
    e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(data.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += data.length;
    return e;
  });
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.data)]);
}

const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map(async (size) => ({ size, data: await round(size) })));
fs.writeFileSync(path.join(root, "app/favicon.ico"), ico(pngs));
fs.writeFileSync(path.join(root, "app/icon.png"), pngs[1].data);
await sharp(src).resize(180, 180, { fit: "cover", position: "centre" }).png().toFile(path.join(root, "app/apple-icon.png"));
console.log("favicon.ico (16/32/48), icon.png (32), apple-icon.png (180)");
