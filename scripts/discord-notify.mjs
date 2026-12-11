// Message privé de l'équipe dans #💻┊développement-privé (alertes, liens cassés, stats).
// Usage : node scripts/discord-notify.mjs "Titre" "Texte (Markdown Discord)"   ou   import { notify }.
// Secret : DISCORD_BOT_TOKEN. Salon : DISCORD_ALERT_CHANNEL_ID (défaut : développement-privé).
import { pathToFileURL } from 'node:url';

const CHANNEL = process.env.DISCORD_ALERT_CHANNEL_ID || '1575269117383147613';

export async function notify(title, text, { color = 0xe9d8b4 } = {}) {
  const token = process.env.DISCORD_BOT_TOKEN;
  console.log(`\n${title}\n${text}\n`);
  if (!token) {
    console.log('Secret DISCORD_BOT_TOKEN absent : message non envoyé sur Discord.');
    return false;
  }
  const res = await fetch(`https://discord.com/api/v10/channels/${CHANNEL}/messages`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bot ${token}` },
    body: JSON.stringify({
      flags: 1 << 15,
      allowed_mentions: { parse: [] },
      components: [{ type: 17, accent_color: color, components: [{ type: 10, content: `## ${title}` }, { type: 14 }, { type: 10, content: text.slice(0, 3800) }] }],
    }),
  });
  if (!res.ok) console.error(`Discord ${res.status} : ${(await res.text()).slice(0, 300)}`);
  return res.ok;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [title = 'MYRHAL', text = ''] = process.argv.slice(2);
  await notify(title, text, { color: title.startsWith('❌') ? 0xd9534f : 0xe9d8b4 });
}
