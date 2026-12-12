// Prepares Takori brand assets from the owner's originals in content/.
// Run once with `node scripts/prepare-takori-assets.mjs`; photos then go
// through the template pipeline (`npm run assets:img`).
import sharp from 'sharp';
import fs from 'node:fs';

const SRC = 'content';
const RAW = 'src/assets/raw/takori';
const OUT = 'public/assets/images/takori';
fs.mkdirSync(RAW, { recursive: true });
fs.mkdirSync(OUT, { recursive: true });

// Photos: copy into the raw folder used by optimize-images.ts.
fs.copyFileSync(`${SRC}/Takoyaki Original.png`, `${RAW}/takoyaki-original.png`);
fs.copyFileSync(`${SRC}/Takoyaki Hitam.png`, `${RAW}/takoyaki-hitam.png`);
fs.copyFileSync(`${SRC}/Logo Takori.png`, `${RAW}/takori-logo.png`);

// Logo with the cream background keyed out to alpha, so it sits on any surface.
async function keyed(region) {
  const { data, info } = await sharp(`${SRC}/Logo Takori.png`).extract(region).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const bg = [253, 249, 237];
  const out = Buffer.alloc(info.width * info.height * 4);
  for (let p = 0; p < info.width * info.height; p++) {
    const r = data[p * 3], g = data[p * 3 + 1], b = data[p * 3 + 2];
    const d = Math.hypot(r - bg[0], g - bg[1], b - bg[2]);
    const a = Math.min(1, Math.max(0, (d - 12) / 90));
    const un = (c, k) => (a > 0.01 ? Math.min(255, Math.max(0, (c - bg[k] * (1 - a)) / a)) : 0);
    out[p * 4] = un(r, 0); out[p * 4 + 1] = un(g, 1); out[p * 4 + 2] = un(b, 2); out[p * 4 + 3] = Math.round(a * 255);
  }
  return sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } });
}

// Navbar wordmark: brush lettering + stamp, without the tagline bar (too small to read).
const nav = await keyed({ left: 340, top: 160, width: 1094, height: 450 });
const navBuf = await nav.png().toBuffer();
await sharp(navBuf).resize({ height: 160 }).webp({ quality: 90 }).toFile(`${OUT}/takori-logo-nav.webp`);
await sharp(navBuf).resize({ height: 160 }).png({ compressionLevel: 9 }).toFile(`${OUT}/takori-logo-nav.png`);

// logo.svg: wordmark wrapper. generate-favicons.cjs skips regeneration while this file exists.
const navW = Math.round(1094 * 160 / 450);
const navPng = await sharp(navBuf).resize({ height: 160 }).png().toBuffer();
fs.writeFileSync('public/logo.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${navW} 160"><title>Takori Takoyaki</title><image width="${navW}" height="160" href="data:image/png;base64,${navPng.toString('base64')}"/></svg>\n`);

// Favicon: the red stamp from the logo.
const stamp = await (await keyed({ left: 1268, top: 228, width: 164, height: 164 })).png().toBuffer();
const icon = (s) => sharp(stamp).resize(s, s, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png();
await icon(32).toFile('public/favicon-32x32.png');
await sharp(stamp).resize(160, 160).extend({ top: 10, bottom: 10, left: 10, right: 10, background: '#fdf9ed' }).flatten({ background: '#fdf9ed' }).png().toFile('public/apple-touch-icon.png');
const png64 = await icon(64).toBuffer();
fs.writeFileSync('public/favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><image width="64" height="64" href="data:image/png;base64,${png64.toString('base64')}"/></svg>\n`);
// favicon.ico with a single embedded 32px PNG.
const png32 = await icon(32).toBuffer();
const head = Buffer.alloc(22);
head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4);
head.writeUInt8(32, 6); head.writeUInt8(32, 7); head.writeUInt8(0, 8); head.writeUInt8(0, 9);
head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12); head.writeUInt32LE(png32.length, 14); head.writeUInt32LE(22, 18);
fs.writeFileSync('public/favicon.ico', Buffer.concat([head, png32]));

// Closing CTA background: darker copy of the Takoyaki Hitam photo so white text stays readable.
await sharp(`${SRC}/Takoyaki Hitam.png`).modulate({ brightness: 0.5 }).webp({ quality: 72 }).toFile(`${OUT}/takoyaki-hitam-cta.webp`);

// Open Graph image 1200x630: the full logo on its own cream background.
await sharp(`${SRC}/Logo Takori.png`).resize(1200, 630, { fit: 'contain', background: '#fdf9ed' }).flatten({ background: '#fdf9ed' }).jpeg({ quality: 85, mozjpeg: true }).toFile('public/og-image.jpg');
console.log('Takori assets ready');
