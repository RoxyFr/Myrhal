// Allège les images envoyées (Pages CMS ou autre) : redimensionne à 1920 px de large au maximum et
// recompresse dans le même format (même nom de fichier, donc aucun lien à changer).
// Usage : node scripts/optimize-images.mjs [fichiers…]   (sans argument : tout public/images)
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import sharp from 'sharp';

const MAX_W = 1920;
const MIN_BYTES = 200 * 1024; // en dessous, on ne touche pas
const EXT = new Set(['.png', '.jpg', '.jpeg', '.webp']);

const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
const files = (process.argv.length > 2 ? process.argv.slice(2) : walk('public/images')).filter((f) => EXT.has(extname(f).toLowerCase()));

let saved = 0;
for (const f of files) {
  let size;
  try { size = statSync(f).size; } catch { continue; }
  if (size < MIN_BYTES) continue;
  const input = readFileSync(f);
  const img = sharp(input, { animated: true });
  const meta = await img.metadata();
  if ((meta.pages ?? 1) > 1) continue; // images animées : on laisse
  let p = img.rotate().resize({ width: MAX_W, withoutEnlargement: true });
  const ext = extname(f).toLowerCase();
  if (ext === '.png') p = p.png({ compressionLevel: 9, effort: 10, adaptiveFiltering: true });
  else if (ext === '.webp') p = p.webp({ quality: 80, effort: 6, alphaQuality: 90 });
  else p = p.jpeg({ quality: 82, mozjpeg: true });
  const out = await p.toBuffer();
  if (out.length < size * 0.9) {
    writeFileSync(f, out);
    saved += size - out.length;
    console.log(`🗜️  ${f} : ${(size / 1024).toFixed(0)} Ko → ${(out.length / 1024).toFixed(0)} Ko`);
  }
}
console.log(saved ? `Gain total : ${(saved / 1024).toFixed(0)} Ko` : 'Aucune image à alléger.');
