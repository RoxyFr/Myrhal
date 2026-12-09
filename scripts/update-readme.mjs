// Met à jour le haut du README (page GitHub) depuis src/data/cms/github.json (formulaire « Page GitHub » de Pages CMS).
// N'affecte pas le site. Lancé par .github/workflows/readme.yml.
import { readFileSync, writeFileSync } from 'node:fs';

const cfg = JSON.parse(readFileSync('src/data/cms/github.json', 'utf8'));
const statuses = {
  development: { badge: 'En_développement', color: '7a7a7a', phrase: 'en développement' },
  beta: { badge: 'Bêta_fermée', color: 'c9a45c', phrase: 'en bêta fermée' },
  open: { badge: 'Ouvert', color: '3f9b4f', phrase: 'ouvert' },
  maintenance: { badge: 'Maintenance', color: 'b5523f', phrase: 'en maintenance' },
};
const s = statuses[cfg.status] ?? statuses.beta;
const esc = (t) => String(t ?? '').trim().replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const blocks = {
  intro: [
    '<p align="center">',
    '  <b>Le site officiel de MYRHAL, serveur Minecraft MMORPG médiéval-fantastique.</b><br>',
    `  ${esc(cfg.tagline) || 'Un monde à explorer, des donjons à vaincre, bâti sur un mod original.'}<br>`,
    `  Serveur <b>${s.phrase}</b> · Minecraft <b>26.3</b> avec <b>Fabric</b>.`,
    '</p>',
    ...(esc(cfg.message) ? ['', `<p align="center"><b>${esc(cfg.message)}</b></p>`] : []),
  ].join('\n'),
  statut: `  <img src="https://img.shields.io/badge/Statut-${encodeURIComponent(s.badge)}-${s.color}?style=for-the-badge" alt="Statut : ${s.phrase}">`,
};

let readme = readFileSync('README.md', 'utf8');
for (const [name, content] of Object.entries(blocks)) {
  const re = new RegExp(`(<!-- github:${name} -->\\n)[\\s\\S]*?(\\n<!-- /github:${name} -->)`);
  if (!re.test(readme)) throw new Error(`Repère github:${name} introuvable dans README.md`);
  readme = readme.replace(re, `$1${content}$2`);
}
writeFileSync('README.md', readme);
console.log(`README à jour (statut : ${s.phrase}).`);
