#!/usr/bin/env node
/**
 * Vérifie que tous les liens internes et images du site construit (dist/)
 * pointent vers un fichier existant, avec le sous-dossier GitHub Pages.
 * Usage : npm run build && npm run check:links
 */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
const BASE = (process.env.BASE_PATH ?? '/myrhal-site').replace(/\/$/, '');
const files = [];
const walk = (d) => readdirSync(d).forEach((f) => { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : files.push(p); });
walk(DIST);

let errors = 0, checked = 0;
const resolve = (u) => {
  let p = decodeURIComponent(u.split(/[?#]/)[0]);
  if (!p.startsWith(BASE + '/') && p !== BASE) return `hors du dossier ${BASE}`;
  p = p.slice(BASE.length) || '/';
  const target = join(DIST, p);
  if (p.endsWith('/')) return existsSync(join(target, 'index.html')) ? null : 'page manquante';
  if (existsSync(target) && statSync(target).isFile()) return null;
  if (!extname(p) && existsSync(join(target, 'index.html'))) return null;
  return 'fichier manquant';
};
for (const f of files.filter((f) => f.endsWith('.html'))) {
  const html = readFileSync(f, 'utf8');
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const u = m[1];
    if (/^(https?:|mailto:|data:|#|javascript:)/.test(u) || u.includes("${")) continue;
    checked++;
    const err = u.startsWith('/') ? resolve(u) : 'lien relatif inattendu';
    if (err) { errors++; console.log(`✗ ${f.replace(DIST, '')} → ${u} (${err})`); }
  }
}
console.log(`${checked} liens vérifiés, ${errors} erreur(s).`);
process.exit(errors ? 1 : 0);
