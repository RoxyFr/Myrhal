// Annonce automatique des nouvelles actus sur Discord (webhook), lancée par le déploiement.
// detect : compare le flux RSS en ligne (avant déploiement) avec celui qui vient d'être construit
//          et écrit la liste des actus nouvellement publiées dans $GITHUB_OUTPUT (clé "news").
// send   : poste ces actus dans #annonces avec le bot MYRHAL (secret DISCORD_BOT_TOKEN),
//          ou à défaut via un webhook (secret DISCORD_WEBHOOK_URL). Rien si aucun des deux.
import { readFileSync, existsSync, appendFileSync, writeFileSync } from 'node:fs';
import YAML from 'yaml';

const SITE = 'https://roxyfr.github.io/Myrhal';
const links = (xml) => [...xml.matchAll(/<link>([^<]+)<\/link>/g)].map((m) => m[1]).filter((l) => l.includes('/actualites/'));

/** Markdown du site → Markdown Discord (titres en gras, images retirées). */
const toDiscord = (md) =>
  md
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/^#{1,6}\s+(.+)$/gm, '**$1**')
    .replace(/(\]\()\/(?:Myrhal\/)?(?!\/)/g, `$1${SITE}/`) // liens internes → adresse complète
    .replace(/\n{3,}/g, '\n\n')
    .trim();

/** Annonce au format des messages du bot MYRHAL (Components V2 : conteneur, logo, séparateurs). */
const announcement = (n, logo, role) => {
  const sep = { type: 14, divider: true, spacing: 1 };
  let body = toDiscord(n.body || n.excerpt);
  if (body.length > 3300) body = `${body.slice(0, 3300).replace(/\s+\S*$/, '')}…`;
  return {
    flags: 1 << 15,
    allowed_mentions: { roles: role ? [role] : [] },
    components: [
      {
        type: 17,
        accent_color: 0xe9d8b4,
        components: [
          { type: 9, components: [{ type: 10, content: `-# 📢 Actualité\n## ${n.title.slice(0, 200)}` }], accessory: { type: 11, media: { url: logo } } },
          sep,
          { type: 10, content: `${role ? `<@&${role}>\n` : ''}${body}` },
          ...(n.image ? [{ type: 12, items: [{ media: { url: n.image } }] }] : []),
          sep,
          { type: 1, components: [{ type: 2, style: 5, label: "Lire sur le site", url: n.url }] },
        ],
      },
    ],
  };
};

if (process.argv[2] === 'latest') {
  // Test : prépare la dernière actu publiée (pour l'envoyer dans un salon de test).
  const xml = readFileSync('dist/rss.xml', 'utf8');
  const slug = links(xml)[0].replace(/\/$/, '').split('/').pop();
  const m = readFileSync(`src/content/news/${slug}.md`, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  const d = YAML.parse(m[1]);
  const news = [{ title: d.title, excerpt: d.excerpt, body: m[2].trim(), url: `${SITE}/actualites/${slug}/`, image: d.image ? `${SITE}${d.image}` : null }];
  console.log(`Dernière actu : ${d.title}`);
  appendFileSync(process.env.GITHUB_OUTPUT, `news=${JSON.stringify(news)}\n`);
} else if (process.argv[2] === 'detect') {
  let news = [];
  const oldXml = existsSync(process.env.OLD_RSS ?? '') ? readFileSync(process.env.OLD_RSS, 'utf8') : '';
  if (!oldXml.includes('<rss')) {
    console.log('Ancien flux RSS introuvable : aucune annonce (évite les doublons).');
  } else {
    const before = new Set(links(oldXml));
    const fresh = links(readFileSync('dist/rss.xml', 'utf8')).filter((l) => !before.has(l)).slice(0, 5);
    news = fresh.map((link) => {
      const slug = link.replace(/\/$/, '').split('/').pop();
      const raw = readFileSync(`src/content/news/${slug}.md`, 'utf8');
      const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
      const d = YAML.parse(m[1]);
      return { title: d.title, excerpt: d.excerpt, body: m[2].trim(), url: `${SITE}/actualites/${slug}/`, image: d.image ? `${SITE}${d.image}` : null };
    });
  }
  console.log(`Nouvelles actus publiées : ${news.length}`);
  for (const n of news) console.log(`- ${n.title}`);
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `news=${JSON.stringify(news)}\n`);
} else if (process.argv[2] === 'resend') {
  // Bouton Pages CMS « Renvoyer sur Discord » : met à jour l'annonce déjà postée (sans re-mentionner)
  // ou en poste une nouvelle. PAYLOAD = données de Pages CMS (chemin de l'actu + choix).
  const fail = (msg) => {
    console.error(`❌ ${msg}`);
    if (process.env.ERROR_FILE) writeFileSync(process.env.ERROR_FILE, msg);
    process.exit(1);
  };
  const find = (obj, key) => {
    if (!obj || typeof obj !== 'object') return undefined;
    if (key in obj && obj[key] !== null && obj[key] !== '') return obj[key];
    for (const v of Object.values(obj)) {
      const r = find(v, key);
      if (r !== undefined) return r;
    }
    return undefined;
  };
  let payload = {};
  try { payload = JSON.parse(process.env.PAYLOAD || '{}'); } catch { fail('Données de Pages CMS illisibles.'); }
  const path = String(find(payload, 'path') ?? '');
  const slug = path.match(/src\/content\/news\/(.+)\.md$/)?.[1];
  if (!slug || !existsSync(path)) fail("Actu introuvable : lance le bouton depuis une actu enregistrée.");
  const m = readFileSync(path, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  const d = YAML.parse(m[1]);
  if (d.draft) fail("Cette actu est en brouillon : décoche « Brouillon » avant de l'envoyer sur Discord.");
  const pub = new Date(`${String(d.date instanceof Date ? d.date.toISOString() : d.date).slice(0, 10)}T00:00:00Z`);
  if (pub > new Date()) fail("Cette actu est programmée pour plus tard : elle partira toute seule sur Discord le jour venu.");
  const token = process.env.DISCORD_BOT_TOKEN;
  if (!token) fail('Secret DISCORD_BOT_TOKEN manquant.');
  const test = String(find(payload, 'salon') ?? 'annonces') === 'test';
  const update = String(find(payload, 'mode') ?? 'modifier') === 'modifier';
  const channel = test ? '1575269117383147613' : '1575269789524557896'; // #développement-privé / #annonces
  const role = test ? '' : '1575268097156186192';
  const n = { title: d.title, excerpt: d.excerpt, body: m[2].trim(), url: `${SITE}/actualites/${slug}/`, image: d.image ? `${SITE}${d.image}` : null };
  const api = (p, opts = {}) => fetch(`https://discord.com/api/v10${p}`, { ...opts, headers: { 'Content-Type': 'application/json', Authorization: `Bot ${token}` } });
  const me = await api('/users/@me').then((r) => (r.ok ? r.json() : null)).catch(() => null);
  const logo = me?.avatar ? `https://cdn.discordapp.com/avatars/${me.id}/${me.avatar}.png?size=256` : `${SITE}/brand/logo-transparent.png`;
  const msg = announcement(n, logo, role);
  let old = null;
  if (update) {
    // Cherche l'ancienne annonce du bot (bouton « Lire sur le site » vers cette actu) parmi les 100 derniers messages.
    const list = await api(`/channels/${channel}/messages?limit=100`).then((r) => (r.ok ? r.json() : []));
    old = list.find((x) => x.author?.id === me?.id && JSON.stringify(x.components ?? []).includes(n.url));
  }
  const res = old
    ? await api(`/channels/${channel}/messages/${old.id}`, { method: 'PATCH', body: JSON.stringify({ ...msg, allowed_mentions: { parse: [] } }) })
    : await api(`/channels/${channel}/messages`, { method: 'POST', body: JSON.stringify(msg) });
  if (!res.ok) fail(`Discord a refusé l'envoi (${res.status}) : ${(await res.text()).slice(0, 200)}`);
  console.log(`✅ ${old ? 'Annonce mise à jour' : update ? 'Ancienne annonce introuvable : nouvelle annonce postée' : 'Nouvelle annonce postée'} dans ${test ? '#développement-privé' : '#annonces'} : ${d.title}`);
} else if (process.argv[2] === 'send') {
  // Priorité au bot MYRHAL (token du bot) ; sinon webhook ; sinon rien.
  const token = process.env.DISCORD_BOT_TOKEN;
  const hook = process.env.DISCORD_WEBHOOK_URL;
  const channel = process.env.DISCORD_CHANNEL_ID || '1575269789524557896'; // #📢┊annonces
  const role = process.env.DISCORD_ROLE_ID ?? '1575268097156186192'; // @Notif Annonces (vide = pas de mention)
  const news = JSON.parse(process.env.NEWS || '[]');
  if (!token && !hook) console.log('Ni DISCORD_BOT_TOKEN ni DISCORD_WEBHOOK_URL : annonce Discord désactivée.');
  else
    {
      // Logo en haut à droite : l'avatar du bot (comme ses autres annonces), sinon le logo du site.
      let logo = `${SITE}/brand/logo-transparent.png`;
      if (token) {
        const me = await fetch('https://discord.com/api/v10/users/@me', { headers: { Authorization: `Bot ${token}` } }).then((r) => (r.ok ? r.json() : null)).catch(() => null);
        if (me?.avatar) logo = `https://cdn.discordapp.com/avatars/${me.id}/${me.avatar}.png?size=256`;
      }
      for (const n of news) {
        const res = await fetch(token ? `https://discord.com/api/v10/channels/${channel}/messages` : `${hook}${hook.includes('?') ? '&' : '?'}with_components=true`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bot ${token}` } : {}) },
          body: JSON.stringify({ ...(token ? {} : { username: 'MYRHAL', avatar_url: logo }), ...announcement(n, logo, role) }),
        });
        console.log(`${res.ok ? '✅' : '❌'} Discord (${res.status}) : ${n.title}`);
        if (!res.ok) {
          console.log((await res.text()).slice(0, 300));
          process.exitCode = 1;
        }
      }
    }
}
