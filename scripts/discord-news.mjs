// Annonce automatique des nouvelles actus sur Discord (webhook), lancée par le déploiement.
// detect : compare le flux RSS en ligne (avant déploiement) avec celui qui vient d'être construit
//          et écrit la liste des actus nouvellement publiées dans $GITHUB_OUTPUT (clé "news").
// send   : poste ces actus dans #annonces avec le bot MYRHAL (secret DISCORD_BOT_TOKEN),
//          ou à défaut via un webhook (secret DISCORD_WEBHOOK_URL). Rien si aucun des deux.
import { readFileSync, existsSync, appendFileSync } from 'node:fs';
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
