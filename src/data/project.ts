/**
 * Informations OFFICIELLES sur le projet MYRHAL.
 * Source : messages publiés par l'équipe sur le Discord officiel (25/11/2026).
 * Modifie ce fichier quand de nouvelles infos sont officialisées.
 *
 * `provisoire: true` affiche une étiquette « Texte provisoire » sur le site :
 * à utiliser pour tout texte qui n'a pas été validé par l'équipe.
 */

import cms from './cms/projet.json';
import hist from './cms/histoire.json';
import { img } from './cms/clean';

export const pitch = {
  short: 'Un serveur Minecraft MMORPG médiéval-fantastique, bâti sur un mod original.',
  long:
    "MYRHAL est un futur serveur Minecraft orienté jeu de rôle, dans un univers médiéval-fantastique inspiré des RPG et des MMORPG. Il reposera sur un mod personnalisé, développé spécialement pour le projet, avec un objectif : proposer une expérience de jeu de rôle complète et cohérente.",
  disclaimer:
    "Ces systèmes sont en bêta fermée : seuls les bêta-testeurs sélectionnés peuvent y jouer et leur contenu final peut évoluer. Seules les informations publiées officiellement par l'équipe font foi.",
};

/**
 * Systèmes de jeu (repris du mod MMORPG Core, voir aussi src/data/game.ts).
 * `status` : 'conception' | 'developpement' | 'beta' | 'disponible'
 */
export const systems = cms.systems;

export const statusLabels: Record<string, string> = {
  conception: 'En conception',
  developpement: 'En développement',
  beta: 'Bêta fermée',
  disponible: 'Disponible',
};

/** Feuille de route officielle (étapes dans l'ordre). */
export const roadmap = cms.roadmap as { step: string; state: keyof typeof roadmapStateLabels; text: string }[];

export const roadmapStateLabels = { 'en-cours': 'En cours', 'a-venir': 'À venir', termine: 'Terminé' } as const;

/** Histoire / lore : pas encore dévoilé officiellement. */
export const lore = {
  revealed: hist.revealed,
  teaser: hist.teaser,
  chapters: hist.chapters as { title: string; text: string }[],
};

/**
 * Classes et races : vides tant qu'elles ne sont pas officialisées.
 * Format d'une entrée : { name, role, text, image: 'images/…' | null }
 */
export const classes = (hist.classes as { name: string; role: string; text: string; image: string | null }[]).map((c) => ({ ...c, image: img(c.image) }));
export const races = (hist.races as { name: string; text: string; image: string | null }[]).map((c) => ({ ...c, image: img(c.image) }));

/** Bestiaire : emplacements prêts, contenus à révéler. */
export const bestiary = {
  bosses: [
    { name: 'Boss à révéler', text: 'Illustration et description à venir.', imageKey: 'boss' },
  ],
  monsters: [
    { name: 'Créature à révéler', imageKey: 'monster1' },
    { name: 'Créature à révéler', imageKey: 'monster2' },
    { name: 'Créature à révéler', imageKey: 'monster3' },
  ],
  dungeons: [
    { name: 'Donjon à révéler', text: 'Capture et description à venir.', imageKey: 'dungeon' },
  ],
} as const;
