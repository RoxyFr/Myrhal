// Résumé hebdomadaire des visites (GoatCounter), posté en privé sur Discord.
// Besoin : code GoatCounter dans Pages CMS (Réglages › Statistiques) + secret GOATCOUNTER_TOKEN (clé API).
import { readFileSync } from 'node:fs';
import { notify } from './discord-notify.mjs';

const code = String(JSON.parse(readFileSync('src/data/cms/site.json', 'utf8')).stats?.goatcounter ?? '').trim().toLowerCase();
const token = process.env.GOATCOUNTER_TOKEN;
if (!/^[a-z0-9-]+$/.test(code) || !token) {
  console.log('Statistiques non configurées (code GoatCounter ou secret GOATCOUNTER_TOKEN manquant) : rien à envoyer.');
  process.exit(0);
}

const day = (d) => d.toISOString().slice(0, 10);
const end = new Date();
const start = new Date(end.getTime() - 7 * 864e5);
const prevStart = new Date(start.getTime() - 7 * 864e5);
const api = async (path, params) => {
  const r = await fetch(`https://${code}.goatcounter.com/api/v0/${path}?${new URLSearchParams(params)}`, {
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
  });
  if (!r.ok) throw new Error(`GoatCounter ${r.status} sur ${path} : ${(await r.text()).slice(0, 200)}`);
  return r.json();
};
const total = (d) => Number(d?.total ?? d?.total_utc ?? 0);

const [now, before, hits] = await Promise.all([
  api('stats/total', { start: day(start), end: day(end) }),
  api('stats/total', { start: day(prevStart), end: day(start) }),
  api('stats/hits', { start: day(start), end: day(end), limit: '5' }),
]);
const n = total(now);
const p = total(before);
const trend = p ? ` (${n >= p ? '+' : ''}${Math.round(((n - p) / p) * 100)} % par rapport à la semaine d'avant)` : '';
const top = (hits?.hits ?? []).slice(0, 5).map((h, i) => `${i + 1}. ${h.title || h.path} — ${h.count ?? h.count_unique ?? 0}`).join('\n');

await notify(
  '📊 Visites du site cette semaine',
  `**${n}** pages vues du ${start.toLocaleDateString('fr-FR')} au ${end.toLocaleDateString('fr-FR')}${trend}.\n\n**Pages les plus vues**\n${top || 'Aucune visite enregistrée.'}\n\n-# Détails : https://${code}.goatcounter.com`,
);
