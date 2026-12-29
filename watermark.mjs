// Stamps your name into every gallery picture. Run: node watermark.mjs
import sharp from 'sharp';
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';

const TEXT = '© Nupur Desai';
const FOLDERS = ['photos', 'postcards', 'treks', 'designs', 'events', 'others'];
const record = 'originals/record.json';
mkdirSync('originals', { recursive: true });
const done = existsSync(record) ? JSON.parse(readFileSync(record, 'utf8')) : {};
const hash = b => createHash('sha1').update(b).digest('hex');

for (const folder of FOLDERS) {
  const dir = join('src', folder);
  if (!existsSync(dir)) continue;
  mkdirSync(join('originals', folder), { recursive: true });
  for (const file of readdirSync(dir)) {
    if (!/\.(jpe?g|png|webp)$/i.test(file) || /^me\./i.test(file)) continue;
    const path = join(dir, file), safe = join('originals', folder, file);
    const current = readFileSync(path);
    // A new or replaced picture becomes the clean original
    if (done[path] !== hash(current)) writeFileSync(safe, current);

    const { data, info } = await sharp(readFileSync(safe)).rotate()
      .resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true })
      .toBuffer({ resolveWithObject: true });
    const w = info.width, h = info.height, size = Math.max(14, Math.round(Math.min(w, h) * 0.045));
    const style = `font-family="Arial, sans-serif" font-weight="bold" fill="white" stroke="black" stroke-width="${size / 18}"`;
    let marks = `<text x="${w - size}" y="${h - size}" text-anchor="end" font-size="${size}" ${style} opacity="0.75">${TEXT}</text>`;
    // Designs are products, so they also get a faint repeated mark
    if (folder === 'designs') for (let y = size * 3; y < h; y += size * 7)
      for (let x = 0; x < w; x += size * 11)
        marks += `<text x="${x}" y="${y}" transform="rotate(-25 ${x} ${y})" font-size="${size}" ${style} opacity="0.22">${TEXT}</text>`;

    const out = sharp(data).composite([{ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${marks}</svg>`) }]);
    const type = extname(file).slice(1).toLowerCase().replace('jpg', 'jpeg');
    const result = await out.toFormat(type, { quality: 85 }).toBuffer();
    writeFileSync(path, result);
    done[path] = hash(result);
    console.log('Watermarked', path);
  }
}
writeFileSync(record, JSON.stringify(done, null, 2));
