// Rédaction d'actualités avec une IA gratuite (Groq ou Google Gemini), lancée depuis Pages CMS.
// - « Nouvelle actu avec l'IA » : crée un brouillon à partir d'une idée.
// - « Modifier avec l'IA » : réécrit l'actu ouverte selon les modifications demandées.
// L'IA s'inspire des dernières actus et des vraies infos du jeu. Elle ne publie jamais seule :
// une nouvelle actu est toujours créée en brouillon.
// Variables : PAYLOAD (envoyé par Pages CMS), GROQ_API_KEY, GEMINI_API_KEY.
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import YAML from 'yaml';

const NEWS_DIR = 'src/content/news';
const CATEGORIES = ['annonce', 'mise-a-jour', 'evenement', 'communaute', 'recrutement', 'developpement'];

const PROVIDERS = {
  groq: {
    name: 'Groq',
    url: 'https://api.groq.com/openai/v1/chat/completions',
    key: 'GROQ_API_KEY',
    models: ['openai/gpt-oss-120b', 'llama-3.3-70b-versatile', 'moonshotai/kimi-k2-instruct'],
  },
  gemini: {
    name: 'Google Gemini',
    url: 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions',
    key: 'GEMINI_API_KEY',
    models: ['gemini-flash-latest', 'gemini-2.5-flash', 'gemini-2.0-flash'],
  },
};

const fail = (msg) => {
  console.error(`\n❌ ${msg}\n`);
  process.exit(1);
};

// --- Lecture de la demande envoyée par Pages CMS --------------------------------------------
let payload;
try {
  payload = JSON.parse(process.env.PAYLOAD || '{}');
} catch {
  fail('Données de Pages CMS illisibles.');
}
// Cherche une clé n'importe où dans la demande (le format exact peut varier selon la version de Pages CMS).
const find = (obj, key) => {
  if (!obj || typeof obj !== 'object') return undefined;
  if (key in obj && obj[key] !== null && obj[key] !== '') return obj[key];
  for (const v of Object.values(obj)) {
    const r = find(v, key);
    if (r !== undefined) return r;
  }
  return undefined;
};
const actionName = find(payload, 'action')?.name ?? find(payload, 'name');
const providerId = String(find(payload, 'provider') ?? 'groq').toLowerCase();
const idea = String(find(payload, 'idee') ?? '').trim();
const changes = String(find(payload, 'modifs') ?? '').trim();
const entryPath = find(payload, 'path');
const mode = changes ? 'edit' : 'new';
console.log(`Action : ${actionName ?? '?'} · mode : ${mode} · IA : ${providerId}`);

const provider = PROVIDERS[providerId];
if (!provider) fail(`IA inconnue : ${providerId}. Choisis Groq ou Gemini.`);
const apiKey = process.env[provider.key];
if (!apiKey) fail(`La clé ${provider.key} n'est pas enregistrée dans les secrets GitHub du dépôt.`);
if (mode === 'new' && !idea) fail('Écris ton idée dans le champ « Idée ».');

// --- Fichiers ----------------------------------------------------------------------------
const readNews = (file) => {
  const raw = readFileSync(join(NEWS_DIR, file), 'utf8');
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return null;
  return { file, data: YAML.parse(m[1]) ?? {}, body: m[2].trim() };
};
const writeNews = (file, data, body) => {
  const fm = YAML.stringify(data, { lineWidth: 0 }).trim();
  writeFileSync(join(NEWS_DIR, file), `---\n${fm}\n---\n\n${body.trim()}\n`);
};

const all = readdirSync(NEWS_DIR)
  .filter((f) => f.endsWith('.md'))
  .map(readNews)
  .filter(Boolean);
const recent = all
  .filter((n) => !n.data.draft)
  .sort((a, b) => new Date(b.data.date) - new Date(a.data.date))
  .slice(0, 5);

let target = null;
if (mode === 'edit') {
  const file = String(entryPath ?? '').split('/').pop();
  if (!file || !existsSync(join(NEWS_DIR, file))) fail("Actu introuvable : ouvre l'actu à modifier puis relance.");
  target = readNews(file);
}

// --- Infos du jeu (pour que l'IA n'invente rien) ------------------------------------------------
const facts = (() => {
  const out = [];
  try {
    const jeu = JSON.parse(readFileSync('src/data/cms/jeu.json', 'utf8'));
    out.push(`Infos du jeu (données officielles du site) :\n${JSON.stringify(jeu).slice(0, 9000)}`);
  } catch {}
  try {
    const projet = JSON.parse(readFileSync('src/data/cms/projet.json', 'utf8'));
    out.push(`Systèmes et feuille de route :\n${JSON.stringify(projet).slice(0, 3000)}`);
  } catch {}
  return out.join('\n\n');
})();

const show = (n) =>
  `### ${n.data.title}\nDate : ${new Date(n.data.date).toISOString().slice(0, 10)} · Catégorie : ${n.data.category}\nRésumé : ${n.data.excerpt}\n\n${n.body}`;

const system = `Tu es le rédacteur des actualités du site officiel de MYRHAL, un serveur Minecraft MMORPG médiéval-fantastique bâti sur un mod original.
Règles strictes :
- Écris en français, avec le même ton, la même longueur et la même mise en forme Markdown que les actus d'exemple (titres ##, listes, **gras**).
- N'invente AUCUNE information sur le jeu, le serveur, les dates ou l'équipe. Utilise uniquement ce que la demande et les infos fournies disent. Si une info manque, reste général ou ne l'évoque pas.
- Le serveur est en bêta fermée et se rejoint uniquement via le launcher. N'écris jamais d'adresse ou d'IP de serveur.
- Ne parle d'aucun secret, easter egg ou message caché.
- Pas de titre # dans le texte (le titre est à part). Pas de date dans le texte sauf si la demande en donne une.
- Catégories possibles : ${CATEGORIES.join(', ')}.
Réponds UNIQUEMENT avec un objet JSON : {"title": "...", "excerpt": "1 à 2 phrases", "category": "une des catégories", "body": "texte Markdown"}`;

const examples = recent.length ? `Dernières actus publiées (inspire-toi de leur style) :\n\n${recent.map(show).join('\n\n---\n\n')}` : '';
const user =
  mode === 'new'
    ? `${examples}\n\n${facts}\n\nÉcris une nouvelle actu à partir de cette idée :\n${idea}`
    : `${examples}\n\n${facts}\n\nVoici l'actu à modifier :\n\n${show(target)}\n\nApplique ces modifications (garde le reste tel quel) :\n${changes}`;

// --- Appel à l'IA ------------------------------------------------------------------------------
const call = async (model, jsonMode) => {
  const res = await fetch(provider.url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      model,
      temperature: 0.6,
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: user },
      ],
      ...(jsonMode ? { response_format: { type: 'json_object' } } : {}),
    }),
  });
  const text = await res.text();
  return { ok: res.ok, status: res.status, text };
};

const parseAnswer = (text) => {
  const content = JSON.parse(text)?.choices?.[0]?.message?.content ?? '';
  const json = content.match(/\{[\s\S]*\}/)?.[0];
  if (!json) throw new Error('réponse sans JSON');
  return JSON.parse(json);
};

let result = null;
let lastError = '';
for (const model of provider.models) {
  for (const jsonMode of [true, false]) {
    const r = await call(model, jsonMode);
    if (r.ok) {
      try {
        result = parseAnswer(r.text);
        console.log(`Rédigé par ${provider.name} (${model}).`);
        break;
      } catch (e) {
        lastError = `${model} : ${e.message}`;
        continue;
      }
    }
    lastError = `${model} : erreur ${r.status} ${r.text.slice(0, 300)}`;
    if (r.status === 401 || r.status === 403) fail(`Clé ${provider.key} refusée par ${provider.name} (vérifie-la).`);
    if (r.status === 429) fail(`Limite gratuite de ${provider.name} atteinte pour le moment : réessaie plus tard ou choisis l'autre IA.`);
    if (r.status !== 400) break; // modèle indisponible → modèle suivant
  }
  if (result) break;
}
if (!result) fail(`${provider.name} n'a pas pu rédiger l'actu. Dernière erreur : ${lastError}`);

// --- Écriture ----------------------------------------------------------------------------------
const clean = (v) => (typeof v === 'string' ? v.trim() : '');
const title = clean(result.title);
const body = clean(result.body).replace(/^#\s.*\n+/, '');
if (!title || !body) fail("L'IA a renvoyé une actu vide. Relance ou change d'IA.");
const category = CATEGORIES.includes(result.category) ? result.category : target?.data.category ?? 'annonce';
const excerpt = clean(result.excerpt) || body.replace(/[#*_>`[\]()-]/g, '').slice(0, 180);

if (mode === 'edit') {
  writeNews(target.file, { ...target.data, title, excerpt, category }, body);
  console.log(`✅ Actu modifiée : ${target.file}${target.data.draft ? ' (toujours en brouillon)' : ' (déjà publiée : les changements partent en ligne)'}`);
} else {
  const slug =
    title
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 60) || 'actu';
  let file = `${slug}.md`;
  for (let i = 2; existsSync(join(NEWS_DIR, file)); i++) file = `${slug}-${i}.md`;
  const date = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Paris' });
  writeNews(file, { title, date, category, excerpt, pinned: false, draft: true }, body);
  console.log(`✅ Brouillon créé : ${file}`);
}
