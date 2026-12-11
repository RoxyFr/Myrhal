// Bloque / débloque le téléchargement du launcher sur GitHub selon Pages CMS (Réglages › Téléchargement du launcher).
// Bloqué  : chaque version publiée de RoxyFr/myrhal-launcher repasse en brouillon (invisible, fichiers inaccessibles),
//           avec un repère dans sa description pour savoir lesquelles republier.
// Débloqué : seules les versions marquées par ce script sont republiées (les vrais brouillons restent brouillons).
// Variable : LAUNCHER_TOKEN (jeton GitHub avec accès « Contents : lecture et écriture » au dépôt du launcher).
import { readFileSync } from 'node:fs';

const REPO = 'RoxyFr/myrhal-launcher';
const MARK = '<!-- masqué par le site MYRHAL : ne pas retirer -->';
const token = process.env.LAUNCHER_TOKEN;
// Seul « Bloqué pour tout le monde » masque les versions GitHub. En mode « Bêta-testeurs », elles restent
// publiées (installation par le lien donné aux bêta-testeurs, mises à jour) : le launcher demande le mot de passe.
const cfg = JSON.parse(readFileSync('src/data/cms/site.json', 'utf8')).launcher ?? {};
const mode = ['open', 'beta', 'closed'].includes(cfg.mode) ? cfg.mode : cfg.enabled === false ? 'closed' : 'open';
const enabled = mode !== 'closed';
console.log(`Accès au launcher : ${{ open: 'ouvert à tous', beta: 'bêta-testeurs uniquement', closed: 'BLOQUÉ' }[mode]}`);
if (!token) {
  console.log('Secret LAUNCHER_TOKEN absent : les versions GitHub du launcher ne sont pas modifiées.');
  process.exit(enabled ? 0 : 1);
}

const api = async (path, opts = {}) => {
  const res = await fetch(`https://api.github.com/repos/${REPO}${path}`, {
    ...opts,
    headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'Content-Type': 'application/json' },
  });
  if (!res.ok) throw new Error(`GitHub ${res.status} sur ${path} : ${(await res.text()).slice(0, 200)}`);
  return res.status === 204 ? null : res.json();
};

// Jamais touchées : « modpack » (fichiers du jeu, mod MYRHAL chiffré) doit rester en ligne pour que les
// launchers installés et les compilations du launcher fonctionnent ; « mmorpg-core-depot » reste un brouillon.
const KEEP = ['modpack', 'mmorpg-core-depot'];
const releases = (await api('/releases?per_page=100')).filter((r) => !KEEP.includes(r.tag_name));
const semver = (t) => (t.match(/\d+/g) ?? []).map(Number);
const cmp = (a, b) => { const x = semver(a.tag_name), y = semver(b.tag_name); for (let i = 0; i < 4; i++) if ((x[i] ?? 0) !== (y[i] ?? 0)) return (x[i] ?? 0) - (y[i] ?? 0); return 0; };

if (!enabled) {
  const pub = releases.filter((r) => !r.draft);
  for (const r of pub) {
    await api(`/releases/${r.id}`, { method: 'PATCH', body: JSON.stringify({ draft: true, body: `${r.body ?? ''}\n\n${MARK}` }) });
    console.log(`🔒 Masquée : ${r.tag_name}`);
  }
  if (!pub.length) console.log('Aucune version publiée : rien à masquer.');
} else {
  const hidden = releases.filter((r) => r.draft && (r.body ?? '').includes(MARK)).sort(cmp);
  // « Dernière version » seulement si la plus récente des versions masquées dépasse celles déjà publiées
  // (ex. ne jamais repasser v0.1.0 ou « modpack » devant une v0.8.2 publiée entre-temps).
  const newestPublished = releases.filter((r) => !r.draft).sort(cmp).at(-1);
  const isVersion = (r) => /^v?\d+\.\d+/.test(r.tag_name);
  for (const [i, r] of hidden.entries()) {
    const last = i === hidden.length - 1 && isVersion(r) && (!newestPublished || cmp(r, newestPublished) > 0);
    await api(`/releases/${r.id}`, {
      method: 'PATCH',
      body: JSON.stringify({ draft: false, body: (r.body ?? '').replace(`\n\n${MARK}`, '').replace(MARK, ''), make_latest: last ? 'true' : 'false' }),
    });
    console.log(`🔓 Republiée : ${r.tag_name}${last ? ' (dernière version)' : ''}`);
  }
  if (!hidden.length) console.log('Aucune version masquée par le site : rien à republier.');
}
