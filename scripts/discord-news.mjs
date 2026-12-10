// Annonce automatique des nouvelles actus sur Discord (webhook), lancée par le déploiement.
// detect : compare le flux RSS en ligne (avant déploiement) avec celui qui vient d'être construit
//          et écrit la liste des actus nouvellement publiées dans $GITHUB_OUTPUT (clé "news").
// send   : poste ces actus sur Discord via le secret DISCORD_WEBHOOK_URL (rien si absent).
import { readFileSync, existsSync, appendFileSync } from 'node:fs';
import YAML from 'yaml';

const SITE = 'https://roxyfr.github.io/Myrhal';
const links = (xml) => [...xml.matchAll(/<link>([^<]+)<\/link>/g)].map((m) => m[1]).filter((l) => l.includes('/actualites/'));

if (process.argv[2] === 'detect') {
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
      const d = YAML.parse(raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]);
      return { title: d.title, excerpt: d.excerpt, url: `${SITE}/actualites/${slug}/`, image: d.image ? `${SITE}${d.image}` : null };
    });
  }
  console.log(`Nouvelles actus publiées : ${news.length}`);
  for (const n of news) console.log(`- ${n.title}`);
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `news=${JSON.stringify(news)}\n`);
} else if (process.argv[2] === 'send') {
  const hook = process.env.DISCORD_WEBHOOK_URL;
  const news = JSON.parse(process.env.NEWS || '[]');
  if (!hook) console.log('Secret DISCORD_WEBHOOK_URL absent : annonce Discord désactivée.');
  else
    for (const n of news) {
      const res = await fetch(hook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: 'MYRHAL',
          avatar_url: `${SITE}/brand/logo-transparent.png`,
          embeds: [{ title: n.title.slice(0, 256), description: `${n.excerpt}\n\n**[Lire l'actualité](${n.url})**`.slice(0, 4000), url: n.url, color: 0xc9a45c, ...(n.image ? { image: { url: n.image } } : {}) }],
        }),
      });
      console.log(`${res.ok ? '✅' : '❌'} Discord (${res.status}) : ${n.title}`);
      if (!res.ok) process.exitCode = 1;
    }
}
