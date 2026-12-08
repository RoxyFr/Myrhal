/**
 * ============================================================
 *  REGISTRE CENTRAL DES IMAGES
 * ------------------------------------------------------------
 *  Pour remplacer une image temporaire :
 *   1. Dépose ton fichier dans  public/images/  (ex. public/images/ville.webp)
 *   2. Dans l'entrée correspondante ci-dessous, remplace  src: null
 *      par  src: 'images/ville.webp'  (chemin SANS slash au début).
 *  Tant que `src` vaut `null`, une illustration de remplacement est
 *  dessinée, avec le texte « À remplacer : … ».
 *
 *  `ratio` = proportions conseillées de la future image (largeur/hauteur).
 *  `scene` = style de l'illustration temporaire.
 * ============================================================
 */

import cms from '../data/cms/images.json';
import { img } from '../data/cms/clean';

export type Scene =
  | 'world' | 'landscape' | 'city' | 'dungeon' | 'boss' | 'monster'
  | 'equipment' | 'class' | 'npc' | 'event' | 'avatar' | 'guild' | 'quest';

export interface ImageSlot {
  src: string | null;
  alt: string;
  /** Description de l'image attendue (affichée tant qu'elle manque). */
  label: string;
  ratio: string;
  scene: Scene;
}

/** Identité officielle — NE PAS remplacer par des images temporaires. */
export const brand = {
  /** Fichiers officiels non modifiés. */
  logo: 'brand/original/logo.png',
  banner: 'brand/original/banniere.png',
  /** Copies détourées (fond transparent) générées par scripts/detourer.py. */
  logoTransparent: 'brand/logo-transparent.png',
  bannerTransparent: 'brand/banniere-transparente.png',
  logoSize: { width: 400, height: 400 },
  bannerSize: { width: 769, height: 245 },
  /** Image de partage (Discord, réseaux). Idéal : 1200×630. */
  ogImage: 'brand/partage.jpg',
};

const slot = (scene: Scene, label: string, ratio = '16 / 9', alt = label): ImageSlot => ({
  src: null, alt, label, ratio, scene,
});

const defs = {
  // ---------- Accueil ----------
  heroWorld: { ...slot('world', 'Image de présentation du monde MYRHAL', '21 / 9'), src: 'images/site/monde.webp' },
  universe: { ...slot('landscape', "Image d'un paysage de MYRHAL", '4 / 5'), src: 'images/site/univers.webp' },
  city: { ...slot('city', "Capture d'écran d'une ville", '16 / 10'), src: 'images/site/ville.webp' },
  boss: { ...slot('boss', 'Illustration du Capitaine des bandits', '4 / 5'), src: 'images/site/capitaine.webp' },
  boss2: { ...slot('boss', 'Illustration du Sorcier de braise', '4 / 5'), src: 'images/site/sorcier.webp' },
  boss3: { ...slot('boss', 'Illustration du Doyen des géants', '4 / 5'), src: 'images/site/doyen.webp' },
  boss4: { ...slot('boss', 'Illustration du Roi déchu', '4 / 5'), src: null },
  boss5: { ...slot('boss', 'Illustration de la Liche', '4 / 5'), src: null },
  monster1: { ...slot('monster', 'Image des bandits', '1 / 1'), src: 'images/site/bandits.webp' },
  monster2: { ...slot('monster', 'Image des géants des cavernes', '1 / 1'), src: 'images/site/geants.webp' },
  monster3: { ...slot('monster', 'Image de la faune sauvage', '1 / 1'), src: 'images/site/faune.webp' },
  dungeon: { ...slot('dungeon', 'Capture de la Forteresse ensevelie', '16 / 9'), src: 'images/site/forteresse.webp' },
  dungeon2: { ...slot('dungeon', 'Capture des Cavernes des géants', '16 / 9'), src: 'images/site/cavernes.webp' },
  legendaryGear: slot('equipment', "Image d'un équipement légendaire", '1 / 1'),
  classArt: slot('class', "Illustration d'une classe", '3 / 4'),
  npc: slot('npc', "Illustration d'un PNJ", '3 / 4'),
  event: slot('event', "Capture d'écran d'un événement", '16 / 9'),
  guild: slot('guild', "Capture d'écran d'une guilde ou d'une faction", '16 / 9'),
  quest: slot('quest', "Capture d'écran d'une quête", '16 / 9'),

  // ---------- Page « Le serveur » ----------
  dungeon3: { ...slot('dungeon', 'Capture du Château des Ossements', '16 / 9'), src: null },
  lore: { ...slot('landscape', "Illustration de l'histoire de MYRHAL", '16 / 9'), src: 'images/site/histoire.webp' },
  progression: { ...slot('equipment', 'Le Panneau du Destin', '1245 / 719'), src: 'images/site/panneau-destin.webp' },
  exploration: slot('landscape', "Capture d'écran d'exploration", '16 / 9'),

  // ---------- Téléchargement ----------
  launcherPreview: { ...slot('world', "Capture d'écran du launcher MYRHAL", '1920 / 1040'), src: 'images/site/launcher.webp' },
} satisfies Record<string, ImageSlot>;

/** Les chemins d'image viennent de src/data/cms/images.json (modifiable via Pages CMS). */
export const images = Object.fromEntries(
  Object.entries(defs).map(([k, v]) => [k, { ...v, src: img((cms as Record<string, unknown>)[k]) }]),
) as { [K in keyof typeof defs]: ImageSlot };
