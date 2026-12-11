// Vérifie les liens externes du site (Discord, réseaux, liens des actus et des réglages) et prévient
// l'équipe en privé sur Discord si l'un d'eux est cassé. Lancé chaque semaine par GitHub Actions.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { notify } from './discord-notify.mjs';

const SKIP = [/roxyfr\.github\.io/, /\/releases\/(download|latest)/, /localhost/, /example\./, /goatcounter\.com\/count/, /gc\.zgo\.at/];
const files = [
  ...readdirSync('src/data/cms').filter((f) => f.endsWith('.json')).map((f) => join('src/data/cms', f)),
  ...readdirSync('src/content/news').filter((f) => f.endsWith('.md')).map((f) => join('src/content/news', f)),
  'src/config/site.ts',
];
const urls = new Map();
for (const f of files) {
  for (const u of readFileSync(f, 'utf8').match(/https?:\/\/[^\s"'<>)\]`\\]+/g) ?? []) {
    const url = u.replace(/[.,;:!?]+$/, '');
    if (!SKIP.some((r) => r.test(url)) && !urls.has(url)) urls.set(url, f);
  }
}

const UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36';
async function check(url) {
  const invite = url.match(/discord(?:\.gg|(?:app)?\.com\/invite)\/([\w-]+)/i);
  if (invite) {
    const r = await fetch(`https://discord.com/api/v10/invites/${invite[1]}`);
    return r.status === 404 ? 'invitation Discord expirée ou supprimée' : null;
  }
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const r = await fetch(url, { redirect: 'follow', headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(15000) });
      if (r.status === 404 || r.status === 410) return `page introuvable (${r.status})`;
      return null; // 2xx/3xx, et 401/403/429 (sites qui bloquent les robots) ne sont pas considérés comme cassés
    } catch (e) {
      if (attempt) return `inaccessible (${e.cause?.code ?? e.name})`;
      await new Promise((r) => setTimeout(r, 3000));
    }
  }
}

const broken = [];
for (const [url, file] of urls) {
  const why = await check(url);
  console.log(`${why ? '❌' : '✅'} ${url}${why ? ` : ${why}` : ''}`);
  if (why) broken.push(`- ${url}\n  → ${why} (dans \`${file}\`)`);
}
console.log(`\n${urls.size} liens externes vérifiés, ${broken.length} cassé(s).`);
if (broken.length) await notify('❌ Liens cassés sur le site', `${broken.join('\n')}\n\nÀ corriger dans Pages CMS.`, { color: 0xd9534f });
