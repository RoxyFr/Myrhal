// Génère README.md (page GitHub du projet) depuis src/data/cms/github.json,
// modifiable dans Pages CMS (formulaire « Page GitHub »). N'affecte pas le site.
// Usage : node scripts/build-readme.mjs          → écrit README.md
//         node scripts/build-readme.mjs --check  → échoue si README.md n'est pas à jour
import { readFileSync, writeFileSync } from 'node:fs';

const d = JSON.parse(readFileSync('src/data/cms/github.json', 'utf8'));
// Téléchargement du launcher bloqué dans Pages CMS (Réglages) → aucun lien de téléchargement.
const siteCfg = JSON.parse(readFileSync('src/data/cms/site.json', 'utf8'));
const mode = ['open', 'beta', 'closed'].includes(siteCfg.launcher?.mode) ? siteCfg.launcher.mode : siteCfg.launcher?.enabled === false ? 'closed' : 'open';
const launcherOn = mode === 'open';
const msg = (k) => (typeof siteCfg.launcher?.[k] === 'string' && siteCfg.launcher[k].trim()) || '';
const OFF = mode === 'beta'
  ? msg('betaMessage') || 'Le launcher est réservé aux bêta-testeurs pendant la bêta fermée.'
  : msg('offMessage') || 'Le téléchargement du launcher est momentanément indisponible.';
const isDownload = (t) => /releases\/download|releases\/latest/.test(String(t ?? ''));
const list = (v) => (Array.isArray(v) ? v : []);
const str = (v) => (typeof v === 'string' ? v.trim() : '');
const attr = (t) => str(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Chemin d'image Pages CMS (/images/x.webp) → chemin dans le dépôt (public/images/x.webp).
const img = (p) => {
  const v = str(p);
  if (!v || /^https?:\/\//.test(v)) return v;
  return v.startsWith('/') ? `public${v}` : v;
};

// Mise en forme simple dans les blocs HTML : **gras**, [texte](lien), `code`.
const inline = (t) =>
  str(t)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>');

// Ancre GitHub d'un titre (même règle que GitHub).
const anchor = (title) =>
  '#' + str(title).toLowerCase().replace(/[^\p{L}\p{M}\p{N}\p{Pc} -]/gu, '').replace(/ /g, '-');

// Badge shields.io.
const part = (t) => encodeURIComponent(str(t).replace(/-/g, '--').replace(/_/g, '__').replace(/ /g, '_'));
const badge = (b) => {
  const color = str(b.color).replace(/^#/, '') || '555555';
  const icon = str(b.icon) === 'aucune' ? '' : str(b.icon);
  const left = str(b.left);
  const path = left ? `${part(left)}-${part(b.right)}-${color}` : `${part(b.right)}-${color}`;
  const url = `https://img.shields.io/badge/${path}?style=for-the-badge${icon ? `&logo=${icon}&logoColor=white` : ''}`;
  const alt = [left, str(b.right)].filter(Boolean).join(' ');
  const tag = `<img src="${url}" alt="${attr(alt)}">`;
  return str(b.link) ? `<a href="${attr(b.link)}">${tag}</a>` : tag;
};
const badgeRow = (items) =>
  list(items).filter((b) => str(b.right)).length
    ? ['<p align="center">', ...list(items).filter((b) => str(b.right)).map((b) => `  ${badge(b)}`), '</p>']
    : [];

// Grille d'images en tableau HTML.
const grid = (items, cols, link) => {
  const cells = list(items).filter((i) => str(i.image));
  if (!cells.length) return [];
  const w = Math.floor(100 / cols);
  const out = ['<table>'];
  for (let r = 0; r * cols < cells.length; r++) {
    out.push('  <tr>');
    cells.slice(r * cols, r * cols + cols).forEach((c, i) => {
      const width = r === 0 ? ` width="${w}%"` : '';
      const pic = `<img src="${attr(img(c.image))}" alt="${attr(c.caption)}">`;
      const linked = str(link) ? `<a href="${attr(link)}">${pic}</a>` : pic;
      out.push(`    <td align="center"${width}>${linked}${str(c.caption) ? `<br><sub>${inline(c.caption)}</sub>` : ''}</td>`);
    });
    out.push('  </tr>');
  }
  out.push('</table>');
  return out;
};

const callout = (kind, text) => {
  const lines = str(text).split('\n');
  return lines.length && lines[0] ? [`> [!${kind}]`, ...lines.map((l) => (l.trim() ? `> ${l}` : '>'))] : [];
};
const cell = (t) => str(t).replace(/\|/g, '\\|').replace(/\n/g, ' ');

const blocks = [];
const add = (...lines) => blocks.push(lines.flat().join('\n'));

// En-tête
const h = d.header ?? {};
if (str(h.logo)) add('<p align="center">', `  <a href="${attr(d.footer?.link)}"><img src="${attr(img(h.logo))}" width="96" alt="Logo MYRHAL"></a>`, '</p>');
if (str(h.title)) add(`<h1 align="center">${inline(h.title)}</h1>`);
const intro = [h.headline && `<b>${inline(h.headline)}</b>`, h.tagline && inline(h.tagline), h.info && inline(h.info)].filter(Boolean);
if (intro.length) add('<p align="center">', intro.map((l, i) => `  ${l}${i < intro.length - 1 ? '<br>' : ''}`), '</p>');
const downloads = launcherOn ? d.downloads : list(d.downloads).length ? [{ left: 'Launcher', right: mode === 'beta' ? 'Bêta-testeurs uniquement' : 'Indisponible', color: mode === 'beta' ? 'c9a45c' : '555555', icon: 'aucune', link: '' }] : [];
for (const row of [d.badges, downloads, d.socials]) {
  const r = badgeRow(row);
  if (r.length) add(r);
}

// Aperçu du site
const p = d.preview ?? {};
if (str(p.image)) {
  const link = attr(p.link);
  add('<p align="center">',
    `  <a href="${link}"><img src="${attr(img(p.image))}" width="760" alt="Le site de MYRHAL : clique pour l'ouvrir"></a>`,
    ...(str(p.button) ? ['  <br>', `  <a href="${link}"><b>${inline(p.button)}</b></a>`] : []),
    '</p>');
}

// Menu des sections
const sections = [d.game, d.gallery, d.play, d.site].filter((s) => s && str(s.title) && str(s.menu));
if (sections.length) {
  add('<p align="center">',
    sections.map((s, i) => `  <a href="${anchor(s.title)}"><b>${inline(s.menu)}</b></a>${i < sections.length - 1 ? ' &nbsp;·&nbsp;' : ''}`),
    '</p>');
}
add('---');

// Pourquoi MYRHAL
const f = d.features ?? {};
const cards = list(f.cards).filter((c) => str(c.title) || str(c.text));
if (cards.length) {
  const w = Math.floor(100 / cards.length);
  add(...(str(f.title) ? [`## ${str(f.title)}\n`] : []),
    '<table>', '  <tr>',
    cards.map((c) => `    <td align="center" width="${w}%">${str(c.title) ? `<h3>${inline(c.title)}</h3>` : ''}${inline(c.text)}</td>`),
    '  </tr>', '</table>');
}

// Le jeu
const g = d.game ?? {};
const rows = list(g.rows).filter((r) => str(r.name));
if (str(g.title)) {
  add(`## ${str(g.title)}`);
  if (str(g.intro)) add(str(g.intro));
  if (rows.length) add('| Système | Description | |', '|---|---|:---:|', rows.map((r) => `| ${cell(r.name)} | ${cell(r.text)} | ${r.done ? '✅' : '🚧'} |`));
}

// Galerie
const ga = d.gallery ?? {};
if (str(ga.title)) {
  add(`## ${str(ga.title)}`);
  if (str(ga.intro)) add(str(ga.intro));
  const big = grid(ga.big, 2, ga.link);
  if (big.length) add(big);
  const small = grid(ga.small, 3, ga.link);
  if (small.length) add(small);
}
if (d.secret?.enabled) {
  const c = callout('TIP', d.secret.text);
  if (c.length) add(c);
}

// Jouer
const pl = d.play ?? {};
if (str(pl.title)) {
  add(`## ${str(pl.title)}`);
  const steps = list(pl.steps).map(str).filter(Boolean).map((t) => (!launcherOn && isDownload(t) ? OFF : t));
  if (steps.length) add(steps.map((s, i) => `${i + 1}. ${s}`));
  const c = callout('NOTE', pl.note);
  if (c.length) add(c);
}

// Le site
const si = d.site ?? {};
if (str(si.title)) {
  add(`## ${str(si.title)}`);
  const r = list(si.rows).filter((x) => str(x.page));
  if (r.length) add('| Page | Contenu |', '|---|---|', r.map((x) => `| ${cell(x.page)} | ${cell(x.text)} |`));
}

// Droits
const rights = callout('IMPORTANT', d.rights);
if (rights.length) add(rights);

// Pied de page
const ft = d.footer ?? {};
add('---');
add('<p align="center">',
  ...(str(ft.disclaimer) ? [`  <sub>${inline(ft.disclaimer)}</sub>${str(ft.linkText) ? '<br>' : ''}`] : []),
  ...(str(ft.linkText) ? [`  <a href="${attr(ft.link)}"><b>${inline(ft.linkText)}</b></a> ⚔️`] : []),
  '</p>');

const out = blocks.join('\n\n') + '\n';
if (process.argv.includes('--check')) {
  if (readFileSync('README.md', 'utf8') !== out) {
    console.error('README.md n’est pas à jour : lance « node scripts/build-readme.mjs ».');
    process.exit(1);
  }
  console.log('README.md à jour.');
} else {
  writeFileSync('README.md', out);
  console.log('README.md généré depuis src/data/cms/github.json.');
}
