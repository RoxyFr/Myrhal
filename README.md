<p align="center">
  <img src="public/brand/original/banniere.png" alt="MYRHAL" width="560" />
</p>

<p align="center">
  <strong>Site officiel de MYRHAL, serveur Minecraft MMORPG médiéval-fantastique.</strong><br />
  <a href="https://roxyfr.github.io/myrhal-site/">roxyfr.github.io/myrhal-site</a> ·
  <a href="https://discord.gg/7UWvUwyk9R">Discord</a>
</p>

---

## Présentation

MYRHAL est un futur serveur Minecraft orienté jeu de rôle, bâti sur un mod original en développement.
Ce dépôt contient son site officiel : une vitrine **100 % statique**, hébergée gratuitement sur GitHub Pages,
sans compte, sans base de données et sans serveur.

Le site est pensé pour évoluer avec le projet : chaque texte, image, lien ou membre du staff se modifie
dans un fichier dédié, sans toucher à la mise en page.

## Captures d'écran

| Accueil | Le serveur |
|---|---|
| ![Accueil](docs/screenshots/accueil.png) | ![Le serveur](docs/screenshots/serveur.png) |
| **Galerie** | **Téléchargement** |
| ![Galerie](docs/screenshots/galerie.png) | ![Téléchargement](docs/screenshots/telechargement.png) |

<p align="center"><img src="docs/screenshots/mobile.png" alt="Version mobile" width="260" /></p>

## Fonctionnalités

- **Accueil immersif** : bannière officielle qui s'allume comme un néon, voûte de cubes animée, présentation,
  systèmes de jeu, classes et races, bestiaire, donjons, feuille de route, galerie, actualités, communauté.
- **Statistiques réelles** : membres Discord et membres en ligne, lus en direct sur l'API publique de Discord
  (rien n'est affiché si la donnée n'est pas disponible).
- **Actualités** en Markdown : liste filtrable par catégorie, page dédiée par article, articles liés, flux **RSS**,
  pastille « nouveau » dans le menu depuis la dernière visite.
- **Galerie** par catégories avec visionneuse plein écran (clavier, flèches, glisser sur mobile).
- **Téléchargement** du launcher Windows (.exe) et Linux (.AppImage) : boutons prêts, détection du système,
  message « bientôt disponible » tant que les fichiers n'existent pas.
- **FAQ** interactive (catégories, questions dépliables, filtre instantané, données structurées Google).
- **Conditions d'utilisation** : propriété intellectuelle du mod et du launcher, usages interdits, sanctions.
- **Mentions légales** : éditeur, contact, hébergeur, données personnelles (`src/pages/mentions-legales.astro`).
- **Règlement** avec sommaire, ancres par article, échelle des sanctions, version imprimable.
- **Équipe** par rôle avec avatars (image perso ou tête Minecraft automatique) et bloc recrutement.
- **Centre d'aide**, **recherche sur tout le site** (`Ctrl+K` ou `/`), **bandeau d'annonce** refermable,
  **mode maintenance**, **page 404** personnalisée.
- **SEO** : titres et descriptions par page, Open Graph / cartes de partage, données structurées, sitemap, RSS.
- **Accessibilité** : navigation clavier, lien d'évitement, focus visible, textes alternatifs, respect de
  « réduire les animations ».
- **Responsive** : ordinateur, tablette et téléphone (testé en 375 px).
- **Emplacements d'images temporaires** partout, illustrés et étiquetés « À remplacer : … ».

## Technologies

| Outil | Rôle |
|---|---|
| [Astro](https://astro.build) 7 | Générateur de site statique (pages HTML réelles, aucune dépendance côté navigateur) |
| TypeScript | Données et configuration typées |
| CSS natif | Système visuel maison (variables, aucune bibliothèque) |
| @fontsource | Polices Cinzel et Alegreya Sans hébergées avec le site |
| @astrojs/sitemap, @astrojs/rss | Plan du site et flux RSS |
| GitHub Actions + GitHub Pages | Construction, vérification et mise en ligne automatiques |

## Installation

Prérequis : [Node.js](https://nodejs.org) **22.22 ou plus récent** et Git.

```bash
git clone https://github.com/RoxyFr/myrhal-site.git
cd myrhal-site
npm install
```

## Lancer en local

```bash
npm run dev
```

Puis ouvre <http://localhost:4321/myrhal-site/>. Les modifications s'affichent instantanément.

| Commande | Action |
|---|---|
| `npm run dev` | Serveur de développement |
| `npm run build` | Construit le site dans `dist/` |
| `npm run preview` | Affiche la version construite |
| `npm test` | Construit le site **et** vérifie tous les liens et images internes |

## Configuration : où modifier quoi

| Je veux… | Fichier |
|---|---|
| Changer le lien Discord, YouTube, TikTok, l'adresse du serveur, le statut | `src/config/site.ts` |
| Afficher / modifier le bandeau d'annonce | `src/config/site.ts` → `announcement` |
| Mettre tout le site en maintenance | `src/config/site.ts` → `maintenance.enabled = true` |
| Remplacer une image temporaire | `src/config/images.ts` (+ fichier dans `public/images/`) |
| Ajouter le launcher | `src/config/launcher.ts` |
| Ajouter une actualité | `src/content/news/` (voir ci-dessous) |
| Modifier la présentation, les systèmes, la feuille de route | `src/data/project.ts` |
| Modifier le contenu du jeu (armes, sorts, armures, boss, donjons, métiers, lieux) | `src/data/game.ts` |
| Modifier le règlement | `src/data/rules.ts` |
| Modifier les conditions d'utilisation | `src/data/legal.ts` |
| Modifier la FAQ | `src/data/faq.ts` |
| Ajouter des membres du staff | `src/data/staff.ts` |
| Ajouter des images à la galerie | `src/data/gallery.ts` |
| Modifier le centre d'aide | `src/data/help.ts` |
| Changer les couleurs ou les polices | `src/styles/global.css` (variables en haut du fichier) |

### Remplacer une image temporaire

1. Dépose l'image dans `public/images/` (format conseillé : `.webp` ou `.jpg`).
2. Dans `src/config/images.ts`, remplace `src: null` par `src: 'images/mon-image.webp'` sur la bonne ligne.
   Chaque entrée indique l'image attendue et ses proportions conseillées.

### Ajouter une actualité

Copie `src/content/news/_MODELE.md.txt` en `src/content/news/mon-article.md`, puis remplis l'en-tête :

```markdown
---
title: Titre de l'actualité
date: 2026-12-31
category: annonce   # annonce | developpement | evenement | communaute | mise-a-jour | recrutement
excerpt: Résumé affiché dans la liste.
image: images/news/mon-image.webp   # optionnel
pinned: false
---

Texte en **Markdown**.
```

L'article apparaît automatiquement sur l'accueil, dans la liste, dans la recherche et dans le flux RSS.

### Ajouter le launcher

1. Sur GitHub : onglet **Releases** › **Draft a new release**, glisse le `.exe` et le `.AppImage`, publie.
2. Copie le lien de chaque fichier dans `src/config/launcher.ts` (`url`), avec `version` et `size`.
   Les boutons deviennent de vrais téléchargements, sans autre modification.

### Logo et bannière

Les fichiers officiels sont dans `public/brand/original/` et ne sont jamais modifiés.
Les versions à fond transparent (`public/brand/`) sont générées par :

```bash
python3 scripts/detourer.py
```

Pour une nouvelle version du logo ou de la bannière : remplace le fichier dans `public/brand/original/`
(même nom), relance le script, puis mets à jour les dimensions dans `src/config/images.ts` si elles changent.

## Déploiement

Le site se publie **automatiquement** : chaque envoi sur la branche `main` lance le workflow
`.github/workflows/deploy.yml`, qui installe les dépendances, construit le site, vérifie les liens,
puis le met en ligne sur GitHub Pages.

Première mise en place (déjà faite pour ce dépôt) : **Settings › Pages › Source : GitHub Actions**.

### Nom de domaine personnalisé

1. Ajoute le domaine dans **Settings › Pages › Custom domain**.
2. Dans `astro.config.mjs`, mets `SITE` sur ton domaine et `BASE` sur `'/'`
   (ou définis les variables `SITE_URL` et `BASE_PATH` dans le workflow).

## Structure du projet

```
├── .github/workflows/deploy.yml   Déploiement automatique
├── docs/                          Captures et notes de conception
├── public/
│   ├── brand/original/            Logo et bannière officiels (intouchés)
│   ├── brand/                     Versions détourées
│   └── images/                    Images du site (news, galerie, staff…)
├── scripts/                       Détourage, vérification des liens
└── src/
    ├── config/                    Réglages : site, images, launcher
    ├── data/                      Contenus : projet, règlement, FAQ, staff, galerie, aide
    ├── content/news/              Actualités en Markdown
    ├── components/                Éléments réutilisables (en-tête, pied de page, recherche…)
    ├── layouts/                   Gabarit commun (SEO, en-tête, pied de page)
    ├── pages/                     Une page = un fichier
    └── styles/                    Système visuel
```

---

<sub>MYRHAL n'est pas affilié à Mojang Studios ni à Microsoft. Minecraft est une marque de Mojang Studios.</sub>
