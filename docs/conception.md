# Conception du site MYRHAL — décisions (2026-12-02)

## Objectif
Vitrine officielle d'un serveur Minecraft MMORPG **encore en développement** : impressionner dès l'ouverture,
diriger vers Discord, préparer le launcher, et s'enrichir facilement à mesure que l'équipe dévoile le contenu.

## Règles de contenu
- Aucune info inventée sur le jeu. Sources des textes : messages officiels du Discord (25/11/2026).
- Tout texte non validé porte l'étiquette « Texte provisoire » ; toute image manquante affiche « À remplacer : … ».
- Statistiques : uniquement réelles (API publique des invitations Discord). Pas de compteur de joueurs tant
  qu'aucune source n'existe ; le bouton « Copier l'adresse » reste masqué tant que l'adresse n'est pas fournie.

## Choix techniques
- **Astro 7.3.5** (épinglé : dernière version compatible avec Node 22.22 installé localement), site 100 % statique.
  Chaque page = un vrai fichier HTML → les routes marchent après actualisation sur GitHub Pages.
- Actualités en Markdown (collections de contenu), données éditables en TypeScript dans `src/data/` et `src/config/`.
- CSS maison avec variables (pas de framework), polices auto-hébergées (@fontsource) : Cinzel (titres) + Alegreya Sans (texte).
- Aucune dépendance côté navigateur ; scripts natifs (recherche, filtres, visionneuse, bandeau, stats Discord).

## Direction artistique
Palette issue du logo/bannière : nuit d'âtre `#15110e`, parchemin `#efe3c8`, or `#c9a15a`, accent froid givre `#8fb8c9`
(réservé au « direct » et au focus clavier). Élément signature : la bannière qui s'allume comme un néon au-dessus d'une
voûte de cubes isométriques (écho du fond de la bannière). Le reste reste sobre.

## Identité officielle
Fichiers originaux non modifiés dans `public/brand/original/`. Copies détourées générées par `scripts/detourer.py`
(autorisé par le propriétaire le 2026-12-02) dans `public/brand/`.
