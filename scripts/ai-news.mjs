// IA gratuite (Groq ou Google Gemini) lancée depuis les boutons de Pages CMS.
// Actus : nouvelle (brouillon), modifier, corriger l'orthographe, textes pour les réseaux.
// FAQ et Règlement : ajouter une question / une règle à partir d'une idée.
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
  if (process.env.ERROR_FILE) writeFileSync(process.env.ERROR_FILE, msg);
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
const actionName = String(find(payload, 'action')?.name ?? '');
const providerId = String(find(payload, 'provider') ?? 'groq').toLowerCase();
const idea = String(find(payload, 'idee') ?? '').trim();
const changes = String(find(payload, 'modifs') ?? '').trim();
const theme = String(find(payload, 'theme') ?? '').trim();
const entryPath = find(payload, 'path');
const MODES = {
  'ia-nouvelle': 'new', 'ia-modifier': 'edit', 'ia-orthographe': 'spell', 'ia-reseaux': 'social',
  'ia-faq': 'faq', 'ia-reglement': 'rule', 'ia-idees': 'ideas',
  'ia-titres': 'titles', 'ia-resume': 'summary',
};
const mode = MODES[actionName] ?? (changes ? 'edit' : 'new');
console.log(`Action : ${actionName || '?'} · mode : ${mode} · IA : ${providerId}`);

const provider = PROVIDERS[providerId];
if (!provider) fail(`IA inconnue : ${providerId}. Choisis Groq ou Gemini.`);
const apiKey = process.env[provider.key];
if (!apiKey) fail(`La clé ${provider.key} n'est pas enregistrée dans les secrets GitHub du dépôt.`);
if (['new', 'faq', 'rule'].includes(mode) && !idea) fail('Écris ton idée dans le champ prévu.');
if (mode === 'edit' && !changes) fail('Écris les modifications à faire.');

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
if (['edit', 'spell', 'social', 'titles', 'summary'].includes(mode)) {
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

const RULES = `Règles strictes :
- Écris en français.
- N'invente AUCUNE information sur le jeu, le serveur, les dates ou l'équipe. Utilise uniquement ce que la demande et les infos fournies disent. Si une info manque, reste général ou ne l'évoque pas.
- Le serveur est en bêta fermée et se rejoint uniquement via le launcher. N'écris jamais d'adresse ou d'IP de serveur.
- Ne parle d'aucun secret, easter egg ou message caché.`;
const INTRO = 'Tu travailles pour le site officiel de MYRHAL, un serveur Minecraft MMORPG médiéval-fantastique bâti sur un mod original.';
const examples = recent.length ? `Dernières actus publiées (inspire-toi de leur style) :\n\n${recent.map(show).join('\n\n---\n\n')}` : '';
const NEWS_JSON = `Réponds UNIQUEMENT avec un objet JSON : {"title": "...", "excerpt": "1 à 2 phrases", "category": "une des catégories", "body": "texte Markdown"}`;
const NEWS_STYLE = `- Même ton, même longueur et même mise en forme Markdown que les actus d'exemple (titres ##, listes, **gras**).
- Pas de titre # dans le texte (le titre est à part). Pas de date dans le texte sauf si la demande en donne une.
- Catégories possibles : ${CATEGORIES.join(', ')}.`;

const readJson = (p) => JSON.parse(readFileSync(p, 'utf8'));
const writeJson = (p, d) => writeFileSync(p, `${JSON.stringify(d, null, 2)}\n`);
const FAQ = 'src/data/cms/faq.json';
const RULES_FILE = 'src/data/cms/reglement.json';
const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Paris' });

let system;
let user;
let temperature = 0.6;
if (mode === 'new' || mode === 'edit') {
  system = `${INTRO} Tu rédiges les actualités.\n${RULES}\n${NEWS_STYLE}\n${NEWS_JSON}`;
  user =
    mode === 'new'
      ? `${examples}\n\n${facts}\n\nÉcris une nouvelle actu à partir de cette idée :\n${idea}`
      : `${examples}\n\n${facts}\n\nVoici l'actu à modifier :\n\n${show(target)}\n\nApplique ces modifications (garde le reste tel quel) :\n${changes}`;
} else if (mode === 'spell') {
  temperature = 0.1;
  system = `Tu es correcteur. Corrige UNIQUEMENT l'orthographe, la grammaire, la conjugaison et la ponctuation (français). Ne change ni le sens, ni le style, ni la structure, ni la mise en forme Markdown, ni les liens. Ne rajoute et ne retire aucune phrase.
Réponds UNIQUEMENT avec un objet JSON : {"title": "...", "excerpt": "...", "body": "..."}`;
  user = `Titre : ${target.data.title}\n\nRésumé : ${target.data.excerpt}\n\nTexte :\n${target.body}`;
} else if (mode === 'social') {
  system = `${INTRO} Tu écris les messages qui annoncent une actualité sur les réseaux.\n${RULES}
- discord : message d'annonce de 2 à 5 lignes, ton chaleureux, quelques emojis, Markdown Discord (**gras**), termine par le lien de l'actu.
- tiktok : légende courte (1 à 2 phrases) + 3 à 6 hashtags.
- youtube : titre accrocheur (moins de 70 caractères) + description de 2 à 4 phrases avec le lien.
Réponds UNIQUEMENT avec un objet JSON : {"discord": "...", "tiktok": "...", "youtube": "..."}`;
  const link = `https://roxyfr.github.io/Myrhal/actualites/${target.file.replace(/\.md$/, '')}/`;
  user = `${facts}\n\nActu à annoncer (lien : ${link}) :\n\n${show(target)}`;
} else if (mode === 'titles') {
  temperature = 0.8;
  system = `${INTRO} Tu proposes des titres d'actualité.\n${RULES}
- Propose 3 titres différents, plus accrocheurs que le titre actuel, fidèles au contenu (rien d'inventé), moins de 70 caractères chacun, sans emoji.
Réponds UNIQUEMENT avec un objet JSON : {"titles": ["...", "...", "..."]}`;
  user = `Actu :\n\n${show(target)}`;
} else if (mode === 'summary') {
  temperature = 0.4;
  system = `${INTRO} Tu écris le résumé court d'une actualité : il s'affiche sous le titre dans la liste des actus, sur Google et dans les aperçus de lien.\n${RULES}
- 1 à 2 phrases, 110 à 160 caractères, qui donnent envie de lire, fidèles au contenu (rien d'inventé), sans emoji ni Markdown.
Réponds UNIQUEMENT avec un objet JSON : {"excerpt": "..."}`;
  user = `Actu :\n\n${show(target)}`;
} else if (mode === 'faq') {
  const faq = readJson(FAQ);
  system = `${INTRO} Tu rédiges une question de la FAQ.\n${RULES}
- Même ton et même longueur que les questions existantes. La réponse peut contenir du HTML simple (<strong>, <a href>), comme les autres.
- Choisis la catégorie la plus adaptée parmi : ${faq.categories.map((c) => `${c.id} (${c.title})`).join(', ')}.
Réponds UNIQUEMENT avec un objet JSON : {"category": "id de la catégorie", "q": "la question", "a": "la réponse"}`;
  user = `FAQ actuelle :\n${JSON.stringify(faq)}\n\n${facts}\n\nAjoute une question à partir de cette idée :\n${idea}`;
} else if (mode === 'ideas') {
  system = `${INTRO} Tu proposes des sujets d'actualités pour le site.\n${RULES}
- Propose 5 sujets variés, réalistes et intéressants pour les joueurs, basés UNIQUEMENT sur les infos fournies (pas de nouveauté inventée).
- Évite de répéter les sujets des actus récentes.
- Pour chaque sujet : un titre accrocheur et 1 à 2 phrases qui disent ce que l'actu raconterait (à recopier dans « Nouvelle actu avec l'IA »).
Réponds UNIQUEMENT avec un objet JSON : {"ideas": [{"title": "...", "pitch": "..."}]}`;
  user = `${examples}\n\n${facts}\n\n${theme ? `Thème souhaité : ${theme}` : 'Aucun thème imposé.'}`;
} else if (mode === 'rule') {
  const reg = readJson(RULES_FILE);
  system = `${INTRO} Tu rédiges une règle du règlement.\n${RULES}
- Même ton et même longueur que les règles existantes : un titre court et un texte de 1 à 3 phrases.
- Choisis la section la plus adaptée parmi : ${reg.sections.map((s) => `${s.id} (${s.title})`).join(', ')}.
Réponds UNIQUEMENT avec un objet JSON : {"section": "id de la section", "title": "...", "text": "..."}`;
  user = `Règlement actuel :\n${JSON.stringify(reg)}\n\nAjoute une règle à partir de cette idée :\n${idea}`;
}

// --- Appel à l'IA ------------------------------------------------------------------------------
const call = async (model, jsonMode) => {
  const res = await fetch(provider.url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      model,
      temperature,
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
if (!result) fail(`${provider.name} n'a pas pu répondre. Dernière erreur : ${lastError}`);

// --- Écriture ----------------------------------------------------------------------------------
const clean = (v) => (typeof v === 'string' ? v.trim() : '');
const need = (...vals) => {
  if (vals.some((v) => !v)) fail("L'IA a renvoyé une réponse vide. Relance ou change d'IA.");
};

if (mode === 'new' || mode === 'edit') {
  const title = clean(result.title);
  const body = clean(result.body).replace(/^#\s.*\n+/, '');
  need(title, body);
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
    writeNews(file, { title, date: today, category, excerpt, pinned: false, draft: true }, body);
    console.log(`✅ Brouillon créé : ${file}`);
  }
} else if (mode === 'spell') {
  const title = clean(result.title) || target.data.title;
  const excerpt = clean(result.excerpt) || target.data.excerpt;
  const body = clean(result.body);
  need(body);
  writeNews(target.file, { ...target.data, title, excerpt }, body);
  console.log(`✅ Orthographe corrigée : ${target.file}`);
} else if (mode === 'social') {
  const discord = clean(result.discord);
  const tiktok = clean(result.tiktok);
  const youtube = clean(result.youtube);
  need(discord || tiktok || youtube);
  const social = [`DISCORD :\n${discord}`, `TIKTOK :\n${tiktok}`, `YOUTUBE :\n${youtube}`].join('\n\n');
  writeNews(target.file, { ...target.data, social }, target.body);
  console.log(`✅ Textes pour les réseaux ajoutés : ${target.file}`);
} else if (mode === 'titles') {
  const titles = (Array.isArray(result.titles) ? result.titles : []).map(clean).filter(Boolean).slice(0, 3);
  need(titles.length);
  writeNews(target.file, { ...target.data, titres: titles.map((t, i) => `${i + 1}. ${t}`).join('\n') }, target.body);
  console.log(`✅ Titres proposés pour ${target.file} :`);
  for (const t of titles) console.log(`- ${t}`);
} else if (mode === 'summary') {
  const excerpt = clean(result.excerpt).replace(/\s+/g, ' ');
  need(excerpt);
  writeNews(target.file, { ...target.data, excerpt }, target.body);
  console.log(`✅ Résumé court mis à jour : ${target.file}\n${excerpt}`);
} else if (mode === 'faq') {
  const faq = readJson(FAQ);
  const q = clean(result.q);
  const a = clean(result.a);
  need(q, a);
  const cat = faq.categories.find((c) => c.id === result.category) ?? faq.categories[0];
  cat.items.push({ q, a });
  writeJson(FAQ, faq);
  console.log(`✅ Question ajoutée à la FAQ (${cat.title}) : ${q}`);
} else if (mode === 'ideas') {
  const ideas = (Array.isArray(result.ideas) ? result.ideas : [])
    .map((i) => ({ title: clean(i?.title), pitch: clean(i?.pitch) }))
    .filter((i) => i.title)
    .slice(0, 5);
  need(ideas.length);
  writeJson('src/data/cms/idees.json', { generated: today, ideas });
  console.log(`✅ ${ideas.length} idées d'actus :`);
  for (const i of ideas) console.log(`- ${i.title}`);
} else if (mode === 'rule') {
  const reg = readJson(RULES_FILE);
  const title = clean(result.title);
  const text = clean(result.text);
  need(title, text);
  const sec = reg.sections.find((s) => s.id === result.section) ?? reg.sections[0];
  sec.rules.push({ title, text });
  reg.updated = today;
  writeJson(RULES_FILE, reg);
  console.log(`✅ Règle ajoutée (${sec.title}) : ${title}`);
}
